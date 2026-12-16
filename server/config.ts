import type { Role } from './folder'
import { isAbsolute, relative, resolve, sep } from 'node:path'

export type Config = {
  role: Role
  dir: string
  port: number
  staticDir: string | undefined
  /** The interface to listen on: loopback unless the server is deliberately made reachable from elsewhere. */
  host: string
  /** The exact origins (scheme and host, no path) a browser may send `/api` requests from. */
  allowedOrigins: string[]
  /** The hostnames a request's Host header may name, for a server reached through a tunnel or a proxy. */
  publicHosts: string[]
  /** The token every `/api` request must carry; required as soon as the server is reachable from elsewhere. */
  token?: string
  /** The yt-dlp and claude commands for dictation; unset means they are looked up on the PATH. */
  ytDlp?: string
  claude?: string
}

/** A problem with the start arguments, worded for the person who started the server. */
export class ConfigError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ConfigError'
  }
}

const DEFAULT_PORT: Record<Role, number> = { dev: 5180, stable: 4173 }
const FLAGS = ['--role', '--data', '--port', '--static', '--host', '--allow-origin', '--public-host', '--yt-dlp', '--claude']

const DEFAULT_HOST = '127.0.0.1'
const LOOPBACK_HOSTS = ['127.0.0.1', '::1', 'localhost']
const MIN_TOKEN_LENGTH = 32
const PUBLIC_HOST = /^[a-z0-9.-]+$/

function isInside(child: string, parent: string): boolean {
  const path = relative(parent, child)
  return path === '' || (!path.startsWith('..') && !isAbsolute(path) && path.split(sep)[0] !== '..')
}

function listOf(raw: string | undefined): string[] {
  if (raw === undefined) return []
  return raw
    .split(',')
    .map((entry) => entry.trim())
    .filter((entry) => entry !== '')
}

/** Every entry must be exactly an origin: no trailing slash, no path, and http or https. */
function parseOrigins(raw: string | undefined): string[] {
  return listOf(raw).map((entry) => {
    let url: URL
    try {
      url = new URL(entry)
    } catch {
      throw new ConfigError(`--allow-origin needs an exact origin such as https://app.example.com, not "${entry}"`)
    }
    if ((url.protocol !== 'http:' && url.protocol !== 'https:') || url.origin !== entry) {
      throw new ConfigError(`--allow-origin needs an exact origin such as https://app.example.com, not "${entry}"`)
    }
    return entry
  })
}

/** Every entry must be a bare hostname: no scheme, port or path, and only letters, digits, dots and dashes. */
function parsePublicHosts(raw: string | undefined): string[] {
  return listOf(raw).map((entry) => {
    const hostname = entry.toLowerCase()
    if (!PUBLIC_HOST.test(hostname)) {
      throw new ConfigError(`--public-host needs a bare hostname such as api.example.com, not "${entry}"`)
    }
    return hostname
  })
}

/**
 * Reads the start arguments (`--role dev|stable`, `--data <folder>`, `--port <n>`, `--static <folder>`, `--host <address>`,
 * `--allow-origin <origin>`, `--public-host <hostname>`) and `QWERTY_DATA_DIR`, `QWERTY_HOST`, `QWERTY_ALLOWED_ORIGINS`,
 * `QWERTY_PUBLIC_HOSTS` and `QWERTY_API_TOKEN`.
 * The stable role must be given its data folder explicitly and refuses a folder inside the project working folder; the dev role
 * defaults to `.dev-data` in the working folder. Relative folders are resolved against `opts.cwd`.
 * The server listens on loopback only and needs no token unless a host other than loopback, an allowed origin or a public host is
 * given; then `QWERTY_API_TOKEN` (at least 32 characters) is required. The token has no flag on purpose: a flag would show in the
 * process list.
 */
export function parseConfig(argv: string[], env: Record<string, string | undefined>, opts: { cwd: string }): Config {
  const values: Record<string, string> = {}
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i]
    if (FLAGS.indexOf(flag) === -1) throw new ConfigError(`Unknown argument "${flag}". Known: ${FLAGS.join(', ')}`)
    const value = argv[i + 1]
    if (value === undefined || value.startsWith('--')) throw new ConfigError(`${flag} needs a value`)
    values[flag] = value
    i++
  }

  const role = (values['--role'] ?? 'dev') as string
  if (role !== 'dev' && role !== 'stable') throw new ConfigError(`--role must be "dev" or "stable", not "${role}"`)

  const rawPort = values['--port']
  let port = DEFAULT_PORT[role]
  if (rawPort !== undefined) {
    const parsed = Number(rawPort)
    if (rawPort.trim() === '' || !Number.isInteger(parsed) || parsed < 0 || parsed > 65535) {
      throw new ConfigError(`--port must be a whole number from 0 to 65535, not "${rawPort}"`)
    }
    port = parsed
  }

  const rawDir = values['--data'] ?? env.QWERTY_DATA_DIR
  if (role === 'stable' && !rawDir) {
    throw new ConfigError('The stable server needs an explicit data folder: pass --data <folder> or set QWERTY_DATA_DIR')
  }
  const dir = resolve(opts.cwd, rawDir ?? '.dev-data')
  if (role === 'stable' && isInside(dir, resolve(opts.cwd))) {
    throw new ConfigError(`The stable data folder must be outside the project folder (${opts.cwd}); "${dir}" is inside it`)
  }

  const host = values['--host'] ?? env.QWERTY_HOST ?? DEFAULT_HOST
  const allowedOrigins = parseOrigins(values['--allow-origin'] ?? env.QWERTY_ALLOWED_ORIGINS)
  const publicHosts = parsePublicHosts(values['--public-host'] ?? env.QWERTY_PUBLIC_HOSTS)

  const rawToken = env.QWERTY_API_TOKEN?.trim()
  const token = rawToken ? rawToken : undefined
  if (token !== undefined && token.length < MIN_TOKEN_LENGTH) {
    throw new ConfigError(`QWERTY_API_TOKEN must be at least ${MIN_TOKEN_LENGTH} characters, e.g. openssl rand -hex 32`)
  }
  const reachableElsewhere = LOOPBACK_HOSTS.indexOf(host.toLowerCase()) === -1 || allowedOrigins.length > 0 || publicHosts.length > 0
  if (token === undefined && reachableElsewhere) {
    throw new ConfigError(
      'Serving the data server beyond this machine needs an access token: set QWERTY_API_TOKEN (at least 32 characters, e.g. openssl rand -hex 32)',
    )
  }

  const staticDir = values['--static'] === undefined ? undefined : resolve(opts.cwd, values['--static'])
  const ytDlp = values['--yt-dlp'] ?? env.QWERTY_YT_DLP
  const claude = values['--claude'] ?? env.QWERTY_CLAUDE
  return {
    role,
    dir,
    port,
    staticDir,
    host,
    allowedOrigins,
    publicHosts,
    ...(token === undefined ? {} : { token }),
    ...(ytDlp ? { ytDlp } : {}),
    ...(claude ? { claude } : {}),
  }
}
