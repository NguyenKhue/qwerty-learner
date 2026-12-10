import type { Db } from '../adapter'
import type { RunTool } from '../dictation/tools'
import * as meta from '../repo/meta'
import { createAgent } from './agents'
import { claudeProfiles, defaultProviders, expandHome, parseProviders } from './config'
import type { ProvidersConfig } from './config'
import { createTranscriber } from './transcribers'
import type { AgentProvider, Transcriber } from './types'
import { existsSync, readdirSync } from 'node:fs'

/** The meta key that holds the settings, as JSON. */
export const PROVIDERS_KEY = 'providers'

export type Providers = {
  /** The settings in use, read from the database. */
  config(): ProvidersConfig
  agent(): AgentProvider
  transcriber(): Transcriber
}

/** The stored settings, or the defaults when nothing usable is stored (a bad value is ignored, not fatal). */
function readConfig(db: Db, claudeCommand?: string): ProvidersConfig {
  const stored: string | undefined = meta.getAll(db)[PROVIDERS_KEY]
  const fallback = defaultProviders(claudeCommand)
  if (stored === undefined) return fallback
  try {
    return parseProviders(JSON.parse(stored) as unknown)
  } catch {
    return fallback
  }
}

/**
 * Builds the providers the rest of the server uses. The settings are read from the meta table on every call, so a change made
 * on the settings page applies to the next job without restarting the server.
 */
export function createProviders(d: { db: Db; runTool: RunTool; tmpDir: string; claudeCommand?: string; home: string }): Providers {
  return {
    config: () => readConfig(d.db, d.claudeCommand),
    // The Claude logins are looked up on every job, so a new ~/.claude-<name> login is used without a restart
    agent: () =>
      createAgent(readConfig(d.db, d.claudeCommand).agent, {
        runTool: d.runTool,
        claudeProfiles: claudeProfiles(d.home, { readdir: (path) => readdirSync(path), exists: existsSync }),
      }),
    transcriber: () => {
      const config = readConfig(d.db, d.claudeCommand).transcriber
      // The stored model path may start with `~`: expand it here, with the home folder this server was built with, so a server
      // started as a service finds the same model its tests do.
      const resolved =
        config.kind === 'whisper-cpp'
          ? { kind: 'whisper-cpp' as const, command: config.command, model: expandHome(config.model, d.home), ffmpeg: config.ffmpeg }
          : config
      return createTranscriber(resolved, { runTool: d.runTool, tmpDir: d.tmpDir })
    },
  }
}
