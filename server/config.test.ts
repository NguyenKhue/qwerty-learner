// @vitest-environment node
import { ConfigError, parseConfig } from './config'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const cwd = '/work/qwerty-learner'
const parse = (argv: string[], env: Record<string, string | undefined> = {}) => parseConfig(argv, env, { cwd })

describe('parseConfig for the dev role', () => {
  it('defaults to the dev folder inside the working folder, port 5180 and no static files', () => {
    expect(parse([])).toEqual({
      role: 'dev',
      dir: join(cwd, '.dev-data'),
      port: 5180,
      staticDir: undefined,
      host: '127.0.0.1',
      allowedOrigins: [],
      publicHosts: [],
    })
    expect(parse(['--role', 'dev'])).toMatchObject({ role: 'dev' })
  })

  it('takes the folder, port and static folder from the flags and resolves relative folders against the working folder', () => {
    expect(parse(['--data', 'some/dir', '--port', '6000', '--static', 'build'])).toEqual({
      role: 'dev',
      dir: join(cwd, 'some/dir'),
      port: 6000,
      staticDir: join(cwd, 'build'),
      host: '127.0.0.1',
      allowedOrigins: [],
      publicHosts: [],
    })
    expect(parse(['--data', '/abs/dir']).dir).toBe('/abs/dir')
  })

  it('lets the flag win over the environment, and uses the environment when there is no flag', () => {
    expect(parse(['--data', '/flag'], { QWERTY_DATA_DIR: '/env' }).dir).toBe('/flag')
    expect(parse([], { QWERTY_DATA_DIR: '/env' }).dir).toBe('/env')
  })

  it('accepts port 0 (any free port) and refuses ports that are not a number between 0 and 65535', () => {
    expect(parse(['--port', '0']).port).toBe(0)
    for (const bad of ['abc', '70000', '-1', '1.5', '']) expect(() => parse(['--port', bad])).toThrow(ConfigError)
  })
})

describe('parseConfig for the stable role', () => {
  it('refuses to start without an explicit data folder, so it can never fall back to a default', () => {
    expect(() => parse(['--role', 'stable'])).toThrow(ConfigError)
    expect(() => parse(['--role', 'stable'])).toThrow(/data folder/i)
  })

  it('takes the data folder from the flag or from QWERTY_DATA_DIR and defaults to port 4173', () => {
    expect(parse(['--role', 'stable', '--data', '/home/me/qwerty-data'])).toEqual({
      role: 'stable',
      dir: '/home/me/qwerty-data',
      port: 4173,
      staticDir: undefined,
      host: '127.0.0.1',
      allowedOrigins: [],
      publicHosts: [],
    })
    expect(parse(['--role', 'stable'], { QWERTY_DATA_DIR: '/home/me/qwerty-data' }).dir).toBe('/home/me/qwerty-data')
  })

  it('refuses a data folder inside the project working folder, where it could be committed or wiped with it', () => {
    expect(() => parse(['--role', 'stable', '--data', join(cwd, '.dev-data')])).toThrow(ConfigError)
    expect(() => parse(['--role', 'stable', '--data', 'data'])).toThrow(ConfigError)
    expect(() => parse(['--role', 'stable', '--data', cwd])).toThrow(ConfigError)
    expect(() => parse(['--role', 'stable', '--data', resolve(cwd, '..', 'qwerty-data')])).not.toThrow()
  })
})

describe('parseConfig errors', () => {
  it('refuses an unknown flag, a flag without a value and a role that does not exist', () => {
    expect(() => parse(['--nope'])).toThrow(ConfigError)
    expect(() => parse(['--port'])).toThrow(ConfigError)
    expect(() => parse(['--data'])).toThrow(ConfigError)
    expect(() => parse(['--role', 'prod'])).toThrow(ConfigError)
    expect(() => parse(['stray'])).toThrow(ConfigError)
  })
})

describe('parseConfig for the dictation tools', () => {
  it('leaves the tool paths unset by default, so the server looks them up on the PATH', () => {
    expect(parse([]).ytDlp).toBeUndefined()
    expect(parse([]).claude).toBeUndefined()
  })

  it('takes the tool paths from the flags or the environment, the flag winning', () => {
    expect(parse(['--yt-dlp', '/opt/homebrew/bin/yt-dlp', '--claude', '/Users/me/.local/bin/claude'])).toMatchObject({
      ytDlp: '/opt/homebrew/bin/yt-dlp',
      claude: '/Users/me/.local/bin/claude',
    })
    expect(parse([], { QWERTY_YT_DLP: '/env/yt-dlp', QWERTY_CLAUDE: '/env/claude' })).toMatchObject({
      ytDlp: '/env/yt-dlp',
      claude: '/env/claude',
    })
    expect(parse(['--yt-dlp', '/flag/yt-dlp'], { QWERTY_YT_DLP: '/env/yt-dlp' }).ytDlp).toBe('/flag/yt-dlp')
  })
})

describe('parseConfig for reaching the server from another origin', () => {
  const token = 'a'.repeat(32)

  it('listens on loopback by default and takes the host from --host or QWERTY_HOST', () => {
    expect(parse([]).host).toBe('127.0.0.1')
    expect(parse(['--host', '::1']).host).toBe('::1')
    expect(parse([], { QWERTY_HOST: '::1' }).host).toBe('::1')
    expect(parse(['--host', '0.0.0.0'], { QWERTY_API_TOKEN: token }).host).toBe('0.0.0.0')
  })

  it('refuses an address other than loopback without a token, since that would serve the data to the network', () => {
    for (const host of ['0.0.0.0', '192.168.1.10']) {
      expect(() => parse(['--host', host])).toThrow(ConfigError)
      expect(() => parse(['--host', host])).toThrow(/QWERTY_API_TOKEN/)
    }
    expect(parse(['--host', '0.0.0.0'], { QWERTY_API_TOKEN: token }).host).toBe('0.0.0.0')
  })

  it('parses the allowed origins, dropping the empty entries', () => {
    expect(
      parse([], { QWERTY_ALLOWED_ORIGINS: ' https://app.example.com , http://localhost:5173 ,, ', QWERTY_API_TOKEN: token }).allowedOrigins,
    ).toEqual(['https://app.example.com', 'http://localhost:5173'])
    expect(parse(['--allow-origin', 'https://app.example.com'], { QWERTY_API_TOKEN: token }).allowedOrigins).toEqual([
      'https://app.example.com',
    ])
  })

  it('refuses an allowed origin with a path, a trailing slash or another protocol, naming the bad entry', () => {
    for (const bad of ['https://app.example.com/', 'https://app.example.com/app', 'ftp://app.example.com', 'app.example.com']) {
      expect(() => parse(['--allow-origin', bad], { QWERTY_API_TOKEN: token })).toThrow(ConfigError)
    }
    expect(() => parse(['--allow-origin', 'ftp://app.example.com'], { QWERTY_API_TOKEN: token })).toThrow(/ftp:\/\/app\.example\.com/)
  })

  it('parses the public hosts in lower case', () => {
    expect(parse(['--public-host', 'API.example.com, api2.example.com'], { QWERTY_API_TOKEN: token }).publicHosts).toEqual([
      'api.example.com',
      'api2.example.com',
    ])
    expect(parse([], { QWERTY_PUBLIC_HOSTS: 'api.example.com', QWERTY_API_TOKEN: token }).publicHosts).toEqual(['api.example.com'])
  })

  it('refuses a public host with a scheme, a port, a path or a character a hostname cannot hold', () => {
    for (const bad of ['https://api.example.com', 'api.example.com:443', 'api.example.com/v1', 'api_example.com', 'api example.com']) {
      expect(() => parse(['--public-host', bad], { QWERTY_API_TOKEN: token })).toThrow(ConfigError)
    }
  })

  it('takes the token from the environment only, and refuses one shorter than 32 characters', () => {
    expect(parse([]).token).toBeUndefined()
    expect(parse([], { QWERTY_API_TOKEN: token }).token).toBe(token)
    expect(() => parse([], { QWERTY_API_TOKEN: 'short' })).toThrow(ConfigError)
    expect(() => parse([], { QWERTY_API_TOKEN: 'short' })).toThrow(/32 characters/)
    // A flag would put the token in the process list, so there is none
    expect(() => parse(['--token', token])).toThrow(ConfigError)
  })

  it('needs a token as soon as an origin or a public host is given', () => {
    expect(() => parse(['--allow-origin', 'https://app.example.com'])).toThrow(/QWERTY_API_TOKEN/)
    expect(() => parse(['--public-host', 'api.example.com'])).toThrow(/QWERTY_API_TOKEN/)
    expect(() => parse([], { QWERTY_ALLOWED_ORIGINS: 'https://app.example.com' })).toThrow(ConfigError)
    expect(() => parse([], { QWERTY_PUBLIC_HOSTS: 'api.example.com' })).toThrow(ConfigError)
  })

  it('keeps the defaults of a server used on one computer: loopback, no origins, no public hosts and no token', () => {
    const config = parse([])
    expect(config.host).toBe('127.0.0.1')
    expect(config.allowedOrigins).toEqual([])
    expect(config.publicHosts).toEqual([])
    expect(config.token).toBeUndefined()
  })
})
