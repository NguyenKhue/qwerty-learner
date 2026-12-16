import type { Config } from './config'
import { createDictationService } from './dictation/service'
import { runTool } from './dictation/tools'
import { openFolder, runBackups } from './folder'
import type { Role } from './folder'
import { startServer } from './http'
import { createProviders } from './providers/resolve'
import { createRolePlayService } from './roleplay/service'
import { ensureSchema } from './schema'
import { createSpeakingService } from './speaking/service'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'

export type RunningServer = { port: number; url: string; dir: string; role: Role; stop(): Promise<void> }

const HOUR_MS = 60 * 60 * 1000

/** The address to print: a wildcard bind is reached on this machine through loopback, and an IPv6 address needs its brackets. */
function displayHost(host: string): string {
  if (host === '0.0.0.0' || host === '::') return '127.0.0.1'
  if (host.startsWith('[') || !host.includes(':')) return host
  return `[${host}]`
}

/**
 * Opens the data folder (taking its lock, checking the database, bringing the schema up to date), makes the backup of the day, and
 * starts serving. A backup is tried again every hour while the server stays up. The folder is released again if anything fails.
 */
export async function start(
  config: Config,
  opts: { now?: () => number; backupEveryMs?: number; log?: (line: string) => void } = {},
): Promise<RunningServer> {
  const now = opts.now ?? Date.now
  const log = opts.log ?? ((line: string) => console.log(line))
  const folder = openFolder({ dir: config.dir, role: config.role, ensureSchema, now })

  const backup = () => {
    try {
      const result = runBackups(folder, now())
      if (result.created) log(`Backup written: backups/${result.created}`)
    } catch (error) {
      // The server keeps serving: a failed backup is reported loudly, it is not a reason to stop the learner's work
      log(`WARNING: the backup failed: ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  try {
    backup()
    // Read on every use: a change on the settings page applies to the next job without restarting the server
    const providers = createProviders({ db: folder.db, runTool, tmpDir: tmpdir(), claudeCommand: config.claude, home: homedir() })
    // Recordings live beside the database, not in it; the folder is made when the first attempt is saved
    const speaking = createSpeakingService({ db: folder.db, speakingDir: join(folder.dir, 'speaking'), providers, now })
    const rolePlay = createRolePlayService({ db: folder.db, speakingDir: join(folder.dir, 'speaking'), providers, now })
    const server = await startServer({
      db: folder.db,
      role: config.role,
      dir: folder.dir,
      staticDir: config.staticDir,
      now,
      port: config.port,
      host: config.host,
      access: { token: config.token, allowedOrigins: config.allowedOrigins, publicHosts: config.publicHosts },
      providers,
      speaking,
      rolePlay,
      createDictation: (publish) =>
        createDictationService({
          db: folder.db,
          runTool,
          tools: { ytDlp: config.ytDlp ?? 'yt-dlp' },
          agent: () => providers.agent(),
          transcriber: () => providers.transcriber(),
          publish,
          now,
        }),
    })
    const timer = setInterval(backup, opts.backupEveryMs ?? HOUR_MS)
    timer.unref()
    return {
      port: server.port,
      url: `http://${displayHost(config.host)}:${server.port}`,
      dir: folder.dir,
      role: config.role,
      async stop() {
        clearInterval(timer)
        try {
          await server.close()
        } finally {
          folder.close()
        }
      },
    }
  } catch (error) {
    folder.close()
    throw error
  }
}
