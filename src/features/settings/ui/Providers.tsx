import { getProviders, saveProviders, testProvider } from '../api'
import ReadAloudPanel from './ReadAloud'
import { Panel } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { Field, Input } from '@/components/ui/input'
import { Page } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import type { AgentConfig, ProvidersConfig, TranscriberConfig } from '@/core/contract/providers'
import { cn } from '@/utils/ui'
import { useEffect, useState } from 'react'

type TestResult = { ok: boolean; output: string; ms: number }
type Which = 'agent' | 'transcriber'

const lines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error))

function AgentFields({ value, onChange }: { value: AgentConfig; onChange: (next: AgentConfig) => void }) {
  return (
    <>
      <Field label="Kind" htmlFor="agent-kind">
        <Select
          id="agent-kind"
          value={value.kind}
          onChange={(event) =>
            onChange(
              event.target.value === 'claude-cli'
                ? { kind: 'claude-cli', command: value.command || 'claude' }
                : { kind: 'command', command: value.command, args: value.kind === 'command' ? value.args : [] },
            )
          }
        >
          <option value="claude-cli">Claude CLI</option>
          <option value="command">Command</option>
        </Select>
      </Field>
      <Field
        label="Command"
        htmlFor="agent-command"
        hint={value.kind === 'command' ? 'The prompt is sent on stdin; the reply is read from stdout.' : undefined}
      >
        <Input
          id="agent-command"
          value={value.command}
          spellCheck={false}
          autoComplete="off"
          onChange={(event) => onChange({ ...value, command: event.target.value })}
        />
      </Field>
      {value.kind === 'command' ? (
        <Field label="Arguments, one per line" htmlFor="agent-args">
          <Textarea
            id="agent-args"
            rows={4}
            spellCheck={false}
            value={value.args.join('\n')}
            onChange={(event) => onChange({ ...value, args: event.target.value.split('\n') })}
          />
        </Field>
      ) : null}
    </>
  )
}

function TranscriberFields({ value, onChange }: { value: TranscriberConfig; onChange: (next: TranscriberConfig) => void }) {
  return (
    <>
      <Field label="Kind" htmlFor="transcriber-kind">
        <Select
          id="transcriber-kind"
          value={value.kind}
          onChange={(event) =>
            onChange(
              event.target.value === 'whisper-cpp'
                ? {
                    kind: 'whisper-cpp',
                    command: 'whisper-cli',
                    model: '~/.cache/whisper/ggml-large-v3-turbo.bin',
                    ffmpeg: 'ffmpeg',
                  }
                : { kind: 'command', command: '', args: ['{file}'] },
            )
          }
        >
          <option value="whisper-cpp">Whisper (whisper.cpp)</option>
          <option value="command">Command</option>
        </Select>
      </Field>
      <Field label="Command" htmlFor="transcriber-command">
        <Input
          id="transcriber-command"
          value={value.command}
          spellCheck={false}
          autoComplete="off"
          onChange={(event) => onChange({ ...value, command: event.target.value })}
        />
      </Field>
      {value.kind === 'whisper-cpp' ? (
        <>
          <Field label="Model file" htmlFor="transcriber-model" hint="A ggml model, e.g. ggml-large-v3-turbo.bin; ~ is your home folder.">
            <Input
              id="transcriber-model"
              value={value.model}
              spellCheck={false}
              autoComplete="off"
              onChange={(event) => onChange({ ...value, model: event.target.value })}
            />
          </Field>
          <Field label="ffmpeg command" htmlFor="transcriber-ffmpeg">
            <Input
              id="transcriber-ffmpeg"
              value={value.ffmpeg}
              spellCheck={false}
              autoComplete="off"
              onChange={(event) => onChange({ ...value, ffmpeg: event.target.value })}
            />
          </Field>
        </>
      ) : (
        <Field
          label="Arguments, one per line"
          htmlFor="transcriber-args"
          hint="Use {file} where the audio file path goes. The text is read from stdout."
        >
          <Textarea
            id="transcriber-args"
            rows={4}
            spellCheck={false}
            value={value.args.join('\n')}
            onChange={(event) => onChange({ ...value, args: event.target.value.split('\n') })}
          />
        </Field>
      )}
    </>
  )
}

/** Trims the free-text fields before saving: empty argument lines are dropped. */
function cleaned(config: ProvidersConfig): ProvidersConfig {
  const agent: AgentConfig = config.agent.kind === 'command' ? { ...config.agent, args: lines(config.agent.args.join('\n')) } : config.agent
  const transcriber: TranscriberConfig =
    config.transcriber.kind === 'command' ? { ...config.transcriber, args: lines(config.transcriber.args.join('\n')) } : config.transcriber
  return { agent, transcriber }
}

function ProviderPanel({
  title,
  description,
  which,
  children,
  onSave,
  saving,
}: {
  title: string
  description: string
  which: Which
  children: React.ReactNode
  onSave: () => Promise<string | null>
  saving: boolean
}) {
  const [result, setResult] = useState<TestResult | null>(null)
  const [testing, setTesting] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ ok: boolean; text: string } | null>(null)

  const test = async () => {
    setTesting(true)
    setResult(null)
    try {
      setResult(await testProvider(which))
    } catch (error) {
      setResult({ ok: false, output: messageOf(error), ms: 0 })
    } finally {
      setTesting(false)
    }
  }

  const save = async () => {
    setSaveMessage(null)
    const refused = await onSave()
    setSaveMessage(refused ? { ok: false, text: refused } : { ok: true, text: 'Saved. The next request uses it.' })
  }

  return (
    <Panel className="flex flex-col gap-4">
      <div>
        <h2 className="text-heading text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => void save()} disabled={saving}>
          Save
        </Button>
        <Button variant="outline" onClick={() => void test()} disabled={testing}>
          {testing ? 'Testing…' : 'Test'}
        </Button>
        {saveMessage ? (
          <span role="status" className={cn('text-sm', saveMessage.ok ? 'text-accent' : 'text-destructive')}>
            {saveMessage.text}
          </span>
        ) : null}
      </div>
      {result ? (
        <div
          role="status"
          className={cn(
            'rounded-lg border p-3 text-sm',
            result.ok ? 'border-accent/40 bg-accent/5' : 'border-destructive/40 bg-destructive/5',
          )}
        >
          <p className={cn('font-medium', result.ok ? 'text-accent' : 'text-destructive')}>
            {result.ok ? 'Works' : 'Failed'}
            {result.ms > 0 ? ` · ${(result.ms / 1000).toFixed(1)} s` : ''}
          </p>
          <p className="mt-1 whitespace-pre-wrap break-words text-foreground">{result.output || '(no output)'}</p>
        </div>
      ) : null}
    </Panel>
  )
}

/** Which AI grades speaking and translates dictation, and which engine turns a recording into text. */
export default function ProvidersPage() {
  const [config, setConfig] = useState<ProvidersConfig | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getProviders().then(setConfig, (error) => setLoadError(messageOf(error)))
  }, [])

  /** Saves the whole configuration; returns the server's refusal, or null when saved. */
  const save = async (): Promise<string | null> => {
    if (!config) return null
    setSaving(true)
    try {
      setConfig(await saveProviders(cleaned(config)))
      return null
    } catch (error) {
      return messageOf(error)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Page width="narrow">
      <PageHeader
        title="AI & speech"
        subtitle="Which AI grades your speaking and translates dictation, which engine turns your voice into text, and how fast sentences are read aloud."
      />
      {loadError ? (
        <p role="alert" className="text-destructive">
          Couldn&apos;t load the settings: {loadError}
        </p>
      ) : null}
      {!config && !loadError ? <p className="text-muted-foreground">Loading…</p> : null}
      {config ? (
        <>
          <ProviderPanel
            title="AI agent"
            description="Grades spoken answers and translates dictation sentences. Test sends one short prompt."
            which="agent"
            onSave={save}
            saving={saving}
          >
            <AgentFields value={config.agent} onChange={(agent) => setConfig({ ...config, agent })} />
          </ProviderPanel>
          <ProviderPanel
            title="Speech to text"
            description="Turns your recordings into text on this computer. Test transcribes a two-second clip."
            which="transcriber"
            onSave={save}
            saving={saving}
          >
            <TranscriberFields value={config.transcriber} onChange={(transcriber) => setConfig({ ...config, transcriber })} />
          </ProviderPanel>
        </>
      ) : null}
      <ReadAloudPanel />
    </Page>
  )
}
