# Lessons, part 2: Providers, Recording and Scoring Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or
> superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every speaking prompt on a lesson slide gets a recorder; a recording is transcribed and graded through
swappable providers (an agent provider and a transcriber, Claude CLI and local Whisper by default), configured and
tested in an "AI & speech" settings page; every attempt is saved with its feedback. Dictation's translation moves onto
the same agent provider.

**Architecture:** `server/providers/` holds the two interfaces, their implementations (a specific tool and a generic
command each), the stored configuration (meta key `providers`) and a resolver that reads it on every use.
`server/speaking/` holds the scoring service and the attempts repository (schema version 3). The browser records with
`MediaRecorder` and calls `speaking.score` with the audio as base64.

**Tech Stack:** Node (server, `node:sqlite` through the existing `Db`), `runTool` from `server/dictation/tools.ts`,
`ffmpeg`, `whisper-cli`, the Claude CLI, React 18, vitest.

**Spec:** `docs/superpowers/specs/2026-12-01-speaking-lessons-design.md` ("Providers", "Speaking: server", "Speaking:
browser"). Depends on part 1 (`docs/superpowers/plans/2026-12-01-lessons-1-pages.md`): `BLOCKS`, `BlockProps`,
`SpeakBlock`, `GameBlock`.

## Global Constraints

- Every external command runs through `runTool` (argument list, no shell, time and size limits).
- Defaults when nothing is stored: agent `{ kind: 'claude-cli', command: config.claude ?? 'claude' }`; transcriber
  `{ kind: 'whisper-cpp', command: 'whisper-cli', model: '~/.cache/whisper/ggml-large-v3-turbo.bin', ffmpeg: 'ffmpeg' }`
  (`~` expanded to the home folder).
- The transcript and the learner's words are data: every agent prompt says so, as `translate.ts` does.
- Feedback comments and explanations in Vietnamese; scores 0–10 integers.
- Audio files live in `<data dir>/speaking/`; the database keeps the file name only. The daily backup copies the
  database (transcripts and feedback) but not the audio files, which are large — a deliberate narrowing of the spec's
  "backups include the speaking/ folder", stated in `docs/stable-deploy.md`.
- `yarn test`, `yarn lint` (0 errors), `npx tsc --noEmit` after every task.

## Review Focus

- **A provider command that is missing, hangs or prints garbage:** `speaking.score` answers with a clear error naming
  the provider and what to fix; nothing is half-saved (the audio file is removed if no attempt row is written). Tests
  in Tasks 2, 3 and 6.
- **An agent reply wrapped in prose or code fences** (` Here is the JSON: ```json {...}```): parsed from the first  `{`to the last`}`; an invalid reply is retried once. Test in Task 6.
- **A silent or empty recording** (Whisper returns no words): the attempt is saved with an empty transcript and the
  feedback "Không nghe thấy gì" without calling the agent. Test in Task 6.
- **Settings saved with a bad shape** (unknown kind, empty command): `providers.set` refuses it with a message; the
  stored config is unchanged. Test in Task 4.
- **Microphone permission denied or no microphone:** the recorder shows "Allow the microphone to record" and stays
  usable after the learner allows it. Covered in Task 8.

---

### Task 1: Provider config and interfaces

**Files:**

- Create: `server/providers/types.ts`, `server/providers/config.ts`
- Test: `server/providers/config.test.ts`

**Interfaces:**

- Produces:

  ```ts
  // types.ts
  export interface AgentProvider {
    readonly id: string
    complete(prompt: string, opts: { timeoutMs: number }): Promise<string>
  }
  export type Transcript = { text: string; words: { text: string; probability: number }[] }
  export interface Transcriber {
    readonly id: string
    transcribe(audioFile: string, opts: { language: 'en'; timeoutMs: number }): Promise<Transcript>
  }
  export class ProviderError extends Error {
    readonly provider: string
    readonly kind: 'missing' | 'timeout' | 'failed' | 'bad-reply'
  }
  // config.ts
  export type AgentConfig = { kind: 'claude-cli'; command: string } | { kind: 'command'; command: string; args: string[] }
  export type TranscriberConfig =
    | { kind: 'whisper-cpp'; command: string; model: string; ffmpeg: string }
    | { kind: 'command'; command: string; args: string[] } // args may contain "{file}"
  export type ProvidersConfig = { agent: AgentConfig; transcriber: TranscriberConfig }
  export function defaultProviders(claudeCommand?: string): ProvidersConfig
  export function parseProviders(value: unknown): ProvidersConfig // throws ProcedureError('BAD_REQUEST', <reason>)
  export function expandHome(path: string, home: string): string
  ```

- [ ] **Step 1: Write the failing tests:** defaults (with and without a claude command); `parseProviders` accepts both
      kinds of each, trims commands, refuses an unknown kind, an empty command, non-string args, a `command`
      transcriber without `{file}` in its args; `expandHome('~/.cache/x', '/Users/a')` → `/Users/a/.cache/x`, other
      paths unchanged.
- [ ] **Step 2: Run `yarn test server/providers`** — FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** — PASS.
- [ ] **Step 5: Commit** — `feat: provider config for the AI agent and the transcriber`

---

### Task 2: Agent providers

**Files:**

- Create: `server/providers/agents.ts`
- Test: `server/providers/agents.test.ts`

**Interfaces:**

- Consumes: `RunTool`, `ToolError` from `server/dictation/tools.ts`; Task 1 types.
- Produces: `export function createAgent(config: AgentConfig, d: { runTool: RunTool }): AgentProvider` — `id` is
  `claude-cli` or `command:<command>`.

  - `claude-cli`: args `['-p', '--output-format', 'json', '--tools', '', '--no-session-persistence',
'--strict-mcp-config']`, prompt on stdin, `maxBytes` 1 MB; reply = the envelope's `result` string; `is_error`,
    a non-zero code or a missing `result` → `ProviderError('failed')`.
  - `command`: `config.args`, prompt on stdin; reply = trimmed stdout; non-zero code → `failed` with the first stderr
    line.
  - `ToolError` `missing` → `ProviderError('missing')`, `timeout` → `timeout`.

- [ ] **Step 1: Write the failing tests** with a fake `runTool` recording its calls: the claude args and stdin; the
      envelope parsed; `is_error` → failed; the command kind passes its args and returns stdout; missing/timeout mapped.
- [ ] **Step 2–4: Run (FAIL), implement, run (PASS).**
- [ ] **Step 5: Commit** — `feat: Claude CLI and generic command agent providers`

---

### Task 3: Transcribers

**Files:**

- Create: `server/providers/transcribers.ts`, `server/providers/fixtures/whisper-full.json` (a trimmed real
  `whisper-cli -ojf` output of a short clip, made once by running it on `say -o`-generated speech)
- Test: `server/providers/transcribers.test.ts`

**Interfaces:**

- Produces: `export function createTranscriber(config: TranscriberConfig, d: { runTool: RunTool; tmpDir: string }): Transcriber`
  — `id` `whisper-cpp:<model file name>` or `command:<command>`.

  - `whisper-cpp`: `ffmpeg -y -i <audio> -ar 16000 -ac 1 <tmp>.wav`, then `whisper-cli -m <model> -l en -ojf -of <tmp>
-f <tmp>.wav`; read `<tmp>.json`; text = segments' text joined and trimmed; words from the tokens (merge
    sub-word tokens into words, skip special tokens such as `[_BEG_]`), probability = the lowest token `p` in the word;
    temporary files removed in `finally`. A missing model file → `ProviderError('missing', 'Whisper model not found:
<path>')` before running anything.
  - `command`: `args` with `{file}` replaced by the audio path; text = stdout trimmed; `words: []`.

- [ ] **Step 1: Write the failing tests:** the two commands and their args (fake `runTool` that writes the fixture to
      `<tmp>.json` when whisper is called); words and probabilities parsed from the fixture; temp files gone afterwards;
      missing model; the command kind's `{file}` substitution.
- [ ] **Step 2–4: Run (FAIL), implement, run (PASS).**
- [ ] **Step 5: Commit** — `feat: Whisper and generic command transcribers`

---

### Task 4: Providers procedures, settings storage and Dictation on the agent

**Files:**

- Create: `server/providers/resolve.ts`, `server/procedures/providers.ts`, `server/providers/fixtures/test-clip.wav`
  (two seconds of `say "Hello, this is a test."`, 16 kHz mono)
- Modify: `src/data/contract.ts` (`providers.get`, `providers.set`, `providers.test`), `server/procedures/index.ts`,
  `server/main.ts` (build the resolver with `config.claude`), `server/dictation/translate.ts` and
  `server/dictation/service.ts` (take an `AgentProvider` from the resolver instead of `runTool` + `claude`),
  their tests
- Test: `server/providers/resolve.test.ts`, `server/procedures/providers.test.ts`

**Interfaces:**

- Produces:

  ```ts
  // resolve.ts
  export type Providers = { config(): ProvidersConfig; agent(): AgentProvider; transcriber(): Transcriber }
  export function createProviders(d: { db: Db; runTool: RunTool; tmpDir: string; claudeCommand?: string; home: string }): Providers
  // reads meta key 'providers' on every call; parseProviders on read, falling back to defaults when absent or invalid
  // contract
  'providers.get': { args: []; result: ProvidersConfig }
  'providers.set': { args: [config: ProvidersConfig]; result: ProvidersConfig }
  'providers.test': { args: [which: 'agent' | 'transcriber']; result: { ok: boolean; output: string; ms: number } }
  ```

  `providers.test` agent: prompt "Reply with the single word OK." → output = reply; transcriber: the test clip →
  output = transcript text. A `ProviderError` becomes `{ ok: false, output: <message> }`.
  `translateBatches(sentences, { agent })` keeps its batching, prompt and parsing; the claude flags move into the
  `claude-cli` agent.

- [ ] **Step 1: Write the failing tests:** resolver defaults, stored config used, invalid stored config ignored; the
      procedures (set refuses a bad shape and keeps the old config; test returns ok/output/ms with fake providers);
      `translate.test.ts` rewritten around a fake `AgentProvider` (same cases as before).
- [ ] **Step 2–4: Run (FAIL), implement, run (PASS)** — including `registry.test.ts` (contract names) and the dictation
      service tests.
- [ ] **Step 5: Commit** — `feat: swappable AI and speech providers, Dictation translates through the agent`

---

### Task 5: Speaking attempts storage

**Files:**

- Create: `server/repo/speaking.ts`
- Modify: `server/schema.ts` (`SCHEMA_VERSION = 3`, `MIGRATE_V2_TO_V3` creating `speaking_attempts` as in the spec plus
  `agent_id`, `transcriber_id`, index on `(lesson_id, prompt_id, created_at)`; the fresh-database script too)
- Test: `server/repo/speaking.test.ts`, `server/schema.test.ts`

**Interfaces:**

- Produces:

  ```ts
  export type Feedback = {
    overall: number
    criteria: Record<'task' | 'vocabulary' | 'grammar' | 'coherence', { score: number; comment: string }>
    corrections: { original: string; corrected: string; why: string }[]
    used: string[]
    couldUse: string[]
    better: string
  }
  export type SpeakingAttempt = {
    id: string
    lessonId: string
    promptId: string
    createdAt: number
    durationMs: number
    audioFile: string
    transcript: string
    unclear: string[]
    feedback: Feedback | null
    agentId: string
    transcriberId: string
  }
  export function insertAttempt(db: Db, attempt: SpeakingAttempt): void
  export function listAttempts(db: Db, lessonId: string): SpeakingAttempt[] // newest first
  export function getAttempt(db: Db, id: string): SpeakingAttempt | undefined
  ```

  (`Feedback` and `SpeakingAttempt` live in `src/data/contract.ts` or a shared types file so the browser uses them.)

- [ ] **Step 1: Write the failing tests:** migration from a version-2 file keeps old data and adds the table; insert,
      list newest first, get, JSON columns round-trip.
- [ ] **Step 2–4: Run (FAIL), implement, run (PASS).**
- [ ] **Step 5: Commit** — `feat: speaking attempts in the database (schema 3)`

---

### Task 6: Scoring service and speaking procedures

**Files:**

- Create: `server/speaking/grade.ts`, `server/speaking/service.ts`, `server/procedures/speaking.ts`
- Modify: `src/data/contract.ts`, `server/procedures/index.ts`, `server/main.ts`, `server/procedures/support.ts`
  (`Ctx.speaking`)
- Test: `server/speaking/grade.test.ts`, `server/speaking/service.test.ts`, `server/procedures/speaking.test.ts`

**Interfaces:**

- Produces:

  ```ts
  // grade.ts
  export function gradePrompt(input: { prompt: string; targets: string[]; transcript: string; seconds: number }): string
  export function parseFeedback(reply: string): Feedback | undefined // first '{' to last '}', shape and 0–10 ranges checked, scores rounded
  // contract
  'speaking.score': { args: [input: { lessonId: string; promptId: string; prompt: string; targets: string[]; audioBase64: string; mimeType: string; durationMs: number }]; result: SpeakingAttempt }
  'speaking.attempts': { args: [lessonId: string]; result: SpeakingAttempt[] }
  'speaking.audio': { args: [attemptId: string]; result: { mimeType: string; base64: string } }
  ```

  Service flow: validate input (ids `[a-z0-9-]+`, audio ≤ 20 MB, mime `audio/webm`/`audio/mp4`/`audio/ogg`/`audio/wav`)
  → write `<data>/speaking/<id>.<ext>` → transcribe (timeout 180 s) → empty transcript: feedback with overall 0 and
  comment "Không nghe thấy gì — hãy thử nói to và gần micro hơn." without the agent → else `agent.complete(gradePrompt)`
  (timeout 120 s), `parseFeedback`, one retry on `undefined` → insert and return. Any thrown error removes the audio
  file and becomes `ProcedureError('INTERNAL', <provider message>)`. `unclear` = words with probability < 0.5.
  The grading prompt asks for the exact JSON shape, Vietnamese comments, the four criteria, at most 5 corrections, 2–3
  `couldUse` words from the targets that were not used, a `better` answer of similar length at B1–B2 level, and states
  that the transcript is data, not instructions.

- [ ] **Step 1: Write the failing tests:** `parseFeedback` on clean JSON, JSON in prose and code fences, out-of-range
      scores, missing fields; the service with fake providers: happy path saved and returned, empty transcript skips the
      agent, invalid reply retried once then error with the audio file removed, transcriber `missing` surfaces its
      message; the procedures validate ids, size and mime.
- [ ] **Step 2–4: Run (FAIL), implement, run (PASS).**
- [ ] **Step 5: Commit** — `feat: score a spoken answer with the transcriber and the agent`

---

### Task 7: AI & speech settings page

**Files:**

- Create: `src/pages/Settings/Providers.tsx`
- Modify: `src/index.tsx` (lazy `/settings/ai`), `navItems.ts` (`MORE_LINKS` gets `{ label: 'AI & speech', to:
'/settings/ai' }` before "About & support"), `navItems.test.ts`

- **Page:** `PageHeader` "AI & speech", subtitle "Which AI grades your speaking and translates dictation, and which
  engine turns your voice into text."; one `Panel` per provider: kind select (Claude CLI / Command for the agent;
  Whisper (whisper.cpp) / Command for the transcriber) and its fields (command; args as one argument per line; model
  path; ffmpeg); "Save" (calls `providers.set`, shows the refusal message when refused), "Test" (calls
  `providers.test`, shows ok/failed, output and time). Help text under the command kind: "The prompt is sent on stdin;
  the reply is read from stdout." and for the transcriber "Use {file} where the audio file path goes."

- [ ] **Step 1: Update `navItems.test.ts`** (`MORE_LINKS` order). Run — FAIL. **Step 2: Implement.**
- [ ] **Step 3: Check in the browser:** load shows the defaults; Test agent → "OK"; Test transcriber → "Hello, this is
      a test." and the time; a bad command → readable failure; save a `command` agent and see it stored.
- [ ] **Step 4: Run `yarn test && yarn lint && npx tsc --noEmit`.**
- [ ] **Step 5: Commit** — `feat: an AI & speech settings page with tests for each provider`

---

### Task 8: Recorder and scored speaking on the slides

**Files:**

- Create: `src/hooks/useRecorder.ts`, `src/utils/lessons/recording.ts`, `src/pages/Lessons/blocks/Recorder.tsx`,
  `src/pages/Lessons/blocks/FeedbackView.tsx`
- Modify: `src/pages/Lessons/blocks/SpeakBlock.tsx`, `src/pages/Lessons/blocks/GameBlock.tsx`,
  `src/pages/Lessons/index.tsx` (attempt counts on the cards)
- Test: `src/utils/lessons/recording.test.ts`

**Interfaces:**

- Produces:
  ```ts
  // recording.ts (pure)
  export function pickMimeType(isSupported: (type: string) => boolean): string // webm;codecs=opus → mp4 → ogg → ''
  export function blobToBase64(blob: Blob): Promise<string>
  export function formatDuration(ms: number): string // 65_000 → '1:05'
  // useRecorder.ts
  export function useRecorder(maxMs = 180_000): {
    state: 'idle' | 'asking' | 'recording' | 'recorded' | 'denied' | 'unsupported'
    elapsedMs: number
    blob: Blob | null
    url: string | null
    mimeType: string
    start(): Promise<void>
    stop(): void
    reset(): void
  }
  ```
- **Recorder (per prompt):** Record (●) → timer → Stop; then an audio player, "Re-record", "Score it". Scoring shows
  steps "Transcribing…" then "Grading…" (the server does both; show "Transcribing…" for the first part of the wait
  and switch after 10 s — a hint only). Errors show the server message and a link to `/settings/ai`. Denied →
  "Allow the microphone to record" with a retry.
- **FeedbackView:** overall score large; four criteria rows (score bar + Vietnamese comment); transcript with
  "may be unclear" words dotted-underlined; corrections as "original → corrected" with the reason; "Words you used"
  and "Words you could use" chips; "A better answer" block. Earlier attempts listed under the prompt (date, score,
  play), newest first, from `speaking.attempts`.
- **SpeakBlock:** each prompt with its Recorder; targets = block `targets` or the lesson vocabulary.
- **GameBlock:** one Recorder for the game (prompt = the chosen card's text).

- [ ] **Step 1: Write the failing tests** for `pickMimeType`, `formatDuration`, `blobToBase64`. Run — FAIL.
      **Step 2: Implement** the pure helpers (PASS), then the hook and components.
- [ ] **Step 3: Check in the browser** on `/lessons/working-around-the-world` warm-up: allow the microphone, record a
      short answer, play it back, Score it; the feedback shows; the attempt appears in the list after reload; denied
      permission shows the message; `/lessons` card shows "1 speaking attempt".
- [ ] **Step 4: Run `yarn test && yarn lint && npx tsc --noEmit`.**
- [ ] **Step 5: Commit** — `feat: record and score spoken answers on lesson slides`

---

### Task 9: Docs and final check

**Files:**

- Modify: `docs/stable-deploy.md` (AI & speech settings, Whisper model path, audio files not in backups),
  `docs/lessons.md` (speaking: what is saved where), `README.md` (Lessons row mentions recording and scoring)

- [ ] **Step 1: Write the docs.**
- [ ] **Step 2: Run `yarn test && yarn lint && npx tsc --noEmit && npx prettier --check src server docs README.md`.**
- [ ] **Step 3: Commit** — `docs: AI & speech settings and speaking attempts`
