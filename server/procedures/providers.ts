import { parseProviders } from '../providers/config'
import { PROVIDERS_KEY } from '../providers/resolve'
import type { Providers } from '../providers/resolve'
import { TEST_CLIP_OGG_BASE64 } from '../providers/testClip'
import * as meta from '../repo/meta'
import type { Ctx, Handler } from './support'
import { ProcedureError, argString } from './support'
import type { ProcedureName } from '@/data/contract'
import { randomBytes } from 'node:crypto'
import { rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/** What the "Test" button of the settings page sends the agent: a reply of one known word is easy to check. */
const AGENT_PROMPT = 'Reply with the single word OK.'
const AGENT_TIMEOUT_MS = 60_000
const TRANSCRIBER_TIMEOUT_MS = 120_000

/** The providers this server was built with; a server started without them cannot answer these three procedures. */
function providersOf(ctx: Ctx): Providers {
  if (!ctx.providers) throw new ProcedureError('INTERNAL', 'Providers are not available on this server')
  return ctx.providers
}

/** Transcribes the embedded test clip from a temporary file, removed afterwards. */
async function transcribeTestClip(providers: Providers): Promise<string> {
  const file = join(tmpdir(), `qwerty-test-clip-${randomBytes(6).toString('hex')}.ogg`)
  writeFileSync(file, Buffer.from(TEST_CLIP_OGG_BASE64, 'base64'))
  try {
    return (await providers.transcriber().transcribe(file, { language: 'en', timeoutMs: TRANSCRIBER_TIMEOUT_MS })).text
  } finally {
    rmSync(file, { force: true })
  }
}

export const handlers: Partial<Record<ProcedureName, Handler>> = {
  'providers.get': (ctx) => providersOf(ctx).config(),

  'providers.set': (ctx, args) => {
    // The settings are only useful to a server that can build the providers from them
    providersOf(ctx)
    const config = parseProviders(args[0])
    meta.set(ctx.db, PROVIDERS_KEY, JSON.stringify(config))
    return config
  },

  'providers.test': async (ctx, args) => {
    const which = argString(args, 0, 'provider')
    if (which !== 'agent' && which !== 'transcriber') {
      throw new ProcedureError('BAD_REQUEST', 'Argument 0 (provider) must be "agent" or "transcriber"')
    }
    const providers = providersOf(ctx)
    const started = ctx.now()
    try {
      const output =
        which === 'agent'
          ? await providers.agent().complete(AGENT_PROMPT, { timeoutMs: AGENT_TIMEOUT_MS })
          : await transcribeTestClip(providers)
      return { ok: true, output, ms: ctx.now() - started }
    } catch (error) {
      return { ok: false, output: error instanceof Error ? error.message : String(error), ms: ctx.now() - started }
    }
  },
}
