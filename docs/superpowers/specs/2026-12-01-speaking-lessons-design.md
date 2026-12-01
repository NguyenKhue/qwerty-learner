# Speaking lessons — design

## Intent

The learner takes speaking classes (ESL Brains lessons, one PDF of slides per class: _Technology skills_ on 29.11.2026,
_Working around the world_ on 30.11.2026, with a worksheet _Workplace behaviours_). They want each lesson in the app as
a page that looks like the PDF, slide after slide, where they can study and do the exercises on the page itself, and
where every slide that asks them to speak has a recorder that scores what they said. After each new class they hand
the PDF to Claude, who builds the lesson page. This is a new feature of the app, next to Verbs and Email.

## Goals

- A **Lessons** item in the navigation (after Email, not a bottom tab), route `/lessons`. Lessons are grouped by
  **collection** — where the material comes from (today only "ESL Brains"; other sources later). The page shows a
  section per collection (a filter row of collection chips when there is more than one, remembered in the URL as
  `/lessons?collection=<slug>`), and inside each, lessons newest first: date, title, slide count, how many exercises
  are checked and how many speaking attempts exist. The lesson page shows its collection in the header and back link.
- **`/lessons/:id` — the lesson page.** The slides in the PDF's order, each as a card that looks like the slide: the
  same headings ("Let's work with some vocabulary!", "part 1/2"…), instructions, texts, pictures and layout, in a
  16:9 frame on wide screens and stacked on phones. Rebuilt in HTML (not page images), so text is sharp and exercises
  sit where the PDF has them. A slide list on the side (or a dropdown on phones) jumps to any slide; arrow keys move
  between slides when no input has focus.
- **Exercises on the slide**, with a **Check** button that marks each answer and shows the right one:
  - gap fill in a text, with a word bank or with first letters given;
  - tick the points discussed;
  - choose which category a statement belongs to (e.g. South Korea / the US / not mentioned), or which text is which;
  - Yes / No questions;
  - free single-answer questions (video questions) checked by showing the model answer, self-graded.
    The PDF's "Let's check the answers" slides are not repeated: their answers are what Check reveals. "Reset" clears a
    slide. Answers and checks are kept in the browser per lesson, so a reload keeps them.
- **Videos:** the YouTube videos linked in the PDF are embedded on their slide (Technology skills `C8H2WC2e7go`,
  Working around the world `i-pJAOPVeAM`). Links to other documents (the teacher's Google Slides) become an "Open"
  button.
- **Speaking slides** (warm-up, "Let's talk!", "Discuss the questions", "Let's think!", the game): each prompt or
  question has a **recorder**: record (with a running timer), stop, play back, re-record. "Score it" sends the
  recording to the local server, which:
  1. converts it with `ffmpeg` to 16 kHz mono WAV and transcribes it with **Whisper** (`whisper-cli`, model
     `ggml-large-v3-turbo.bin`), on the machine;
  2. asks **Claude** (the CLI, as Dictation does) to grade the transcript against the prompt and the lesson's target
     vocabulary, returning JSON.
     The slide then shows: the transcript; an overall score out of 10; four criteria (answers the question, uses the
     lesson's words, grammar, length and coherence) each with a score and one line of comment in Vietnamese; the
     sentences with mistakes and their corrections, with a short Vietnamese explanation; the lesson words used and two or
     three it could have used; a better version of the answer to learn from; words Whisper was unsure of, marked "may be
     unclear" (a hint, not a pronunciation score). Every attempt is saved (audio, transcript, feedback, date), and the
     slide lists earlier attempts with their scores so progress is visible.
- **The game slide** (3-minute problem solving): rules and example as on the slide, the four scenario cards, a 3-minute
  countdown, a die button (1–3 negative, 4–6 positive) and the recorder.
- **Lesson vocabulary set:** each lesson's target words and phrases (with Vietnamese meaning and an example sentence
  from the lesson) become a built-in set "Lesson: <title>" in the Library under category "Lessons", tagged with the
  lesson's collection (so the Library groups them by source as well), so Flashcards,
  Quiz and Sentences work on them.
- **Swappable AI and speech engines:** grading (and Dictation's translation) go through an _agent provider_ and
  transcription through a _transcriber_, both chosen and configured in an "AI & speech" settings panel with a Test
  button; Claude CLI and local Whisper are today's defaults, not fixed choices.
- **The first two lessons built:** Technology skills and Working around the world (with the Workplace behaviours
  worksheet as its "Now, we'll put it into practice!" slides).

## Non-goals

- No HTTP/API providers yet (the interfaces allow them later).
- No pronunciation scoring (needs a paid cloud service; the learner has the IPA section for pronunciation).
- No Claude acting as the game master (later, maybe).
- No automatic PDF → lesson converter and no lesson editor in the app: Claude builds each lesson by hand from the PDF.
- No video download; videos play from YouTube.

## Anti-goals

- A page that only looks like the PDF but where exercises cannot be done on it.
- Sending the learner's voice to a cloud service.
- Scores without explanation: every score comes with what to fix.

## Approaches considered

- **A. One hand-written page per lesson.** Quickest for two lessons; every new lesson is new page code and the pages
  drift apart.
- **B. Shared slide blocks plus one data file per lesson (picked).** A lesson is data (slides made of typed blocks);
  the page renders it. A new lesson is a data file and its pictures; a new kind of exercise is one new block, reused
  afterwards.
- **C. PDF pages as images with inputs laid over them.** Pixel-identical, but blurry on large screens, unreadable on
  phones, inputs must be positioned by hand on every slide.

Scoring:

- **1. Transcript graded by Claude (picked):** Whisper on the machine, Claude grades content, vocabulary, grammar and
  coherence. Private for audio; uses tools already installed.
- **2. Add a pronunciation service** (e.g. Azure Pronunciation Assessment): real phoneme scores, but an account, cost,
  and audio sent to the cloud.

Providers:

- **Hard-wired tools** (call `claude` and `whisper-cli` directly, as Dictation does today): least code, but changing
  AI or speech engine means changing code.
- **Provider interfaces with run-time configuration and a settings panel (picked):** one small interface per kind,
  two implementations each today (a specific tool and a generic command), configuration in the data server, testable
  from the UI.
- **A plugin system loading provider modules from disk:** most open, but far more than a personal app needs.

## Decided

### Lesson data

`src/lessons/<collection slug>/<id>.ts` (e.g. `src/lessons/esl-brains/working-around-the-world.ts`), one file per
lesson, registered in `src/lessons/index.ts`; pictures in `public/lesson-media/<collection slug>/<id>/`. Typed:

```ts
type Lesson = {
  id: string // 'working-around-the-world'
  title: string
  date: string // '2026-11-30'
  collection: string // the group on /lessons: where the material comes from, e.g. 'ESL Brains'
  vocabulary: { text: string; vi: string; example: string }[] // the set's cards
  slides: Slide[]
}
type Slide = { id: string; heading: string; part?: string; instruction?: string; layout?: 'cover' | 'section' | 'content'; blocks: Block[] }
type Block =
  | { kind: 'text'; text: string } // paragraphs; **bold** marks words in bold in the PDF
  | { kind: 'list'; items: string[]; ordered?: 'letters' | 'numbers' }
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'video'; youtubeId: string }
  | { kind: 'link'; label: string; url: string }
  | { kind: 'gap-text'; text: string; bank?: string[]; firstLetters?: boolean } // blanks written [answer] or [a|b]
  | { kind: 'tick'; items: { text: string; correct: boolean }[] }
  | { kind: 'categorize'; categories: string[]; items: { text: string; answer: string }[]; groups?: { label: string; items: number[] }[] }
  | { kind: 'yes-no'; items: { text: string; answer: boolean }[] }
  | { kind: 'questions'; items: { text: string; answer: string }[] } // self-checked
  | { kind: 'speak'; prompts: { id: string; text: string }[]; targets?: string[]; seconds?: number }
  | { kind: 'game'; rules: string; example: string[]; cards: { title: string; text: string }[]; seconds: number }
  | { kind: 'table'; columns: string[]; rows: string[] } // e.g. pros/cons grid, empty cells to discuss
```

Pictures extracted from the PDF (`pdfimages`) go under `public/lesson-media/` (not `public/lessons/`, which would
shadow the `/lessons` route). A collection's slug is its name in kebab-case; lesson ids are unique across collections. Speaking `targets` default to the lesson's `vocabulary`.

### Look

The ESL Brains slide style: white slide, heading in the lesson's accent colour, "part 1/2" tag, instructions in bold,
the footer "ESL Brains" left out. Built with the app's `Panel`/`PageHeader` patterns and theme so it works in dark
mode; the 16:9 frame is a max width with `aspect-ratio` on wide screens only (content may scroll inside when longer).

### Providers: nothing hard-wired to one AI or one speech engine

Two kinds of provider sit behind small interfaces on the server, chosen and configured at run time, so the app is not
fixed to Claude or to Whisper:

```ts
// server/providers/agent.ts — anything that turns a prompt into text
interface AgentProvider {
  readonly id: string
  complete(prompt: string, opts: { timeoutMs: number }): Promise<string> // the model's reply text
}
// server/providers/transcriber.ts — anything that turns a recording into text
interface Transcriber {
  readonly id: string
  transcribe(
    audioFile: string,
    opts: { language: 'en'; timeoutMs: number },
  ): Promise<{ text: string; words: { text: string; probability: number }[] }>
}
```

- **Agent kinds now:** `claude-cli` (today's call: `claude -p --output-format json --tools '' --no-session-persistence
--strict-mcp-config`, reply read from the JSON envelope) and `command` — any CLI that takes the prompt on stdin and
  prints the reply, configured as a command and an argument list (e.g. `opencode run -m …`, `codex exec`, `gemini
-p`). Commands always run through `runTool` (argument list, never a shell, time and size limits).
- **Transcriber kinds now:** `whisper-cpp` (`ffmpeg` → 16 kHz mono WAV, then `whisper-cli -m <model> -l en -ojf`;
  word probabilities from the full JSON) and `command` (a CLI that takes the audio path and prints plain text; no word
  probabilities, so no "may be unclear" marks).
- Later kinds (an HTTP API such as an OpenAI-compatible endpoint, a browser speech engine) are one new implementation
  each; nothing else changes.
- **Uses:** `agent` grades speaking; Dictation's sentence translation moves onto the same agent provider (so one
  setting covers both); `transcriber` transcribes speaking attempts. Each use reads the configuration when it runs, so a
  change applies to the next request without a restart.
- **Configuration** is stored by the data server under the meta key `providers`:
  ```json
  {
    "agent": { "kind": "claude-cli", "command": "claude" },
    "transcriber": {
      "kind": "whisper-cpp",
      "command": "whisper-cli",
      "model": "~/.cache/whisper/ggml-large-v3-turbo.bin",
      "ffmpeg": "ffmpeg"
    }
  }
  ```
  When unset, the defaults above apply, and the existing `--claude` flag / `QWERTY_CLAUDE` still set the default agent
  command, so the stable copy keeps working unchanged.
- **Settings UI:** an "AI & speech" panel (on the About & settings page, or a `/settings/providers` route — the
  builder picks the place that fits the app's navigation) with, for each provider, a kind dropdown and its fields
  (command, arguments, model path), "Save", and **"Test"**: the agent test sends a one-line prompt and shows the reply;
  the transcriber test transcribes a bundled short English clip and shows the text and time taken. Errors are shown in
  plain words (command not found, model file missing, timed out).
- Procedures: `providers.get`, `providers.set` (validated shape), `providers.test`.

### Speaking: server

- New server procedures `speaking.score`, `speaking.attempts`, `speaking.audio` (names final in the plan) under
  `server/speaking/`, using the configured `Transcriber` and `AgentProvider` — never a tool name directly.
- `speaking.score({ lessonId, promptId, prompt, targets, audioBase64, mimeType })`: write the audio to
  `<data>/speaking/<attempt id>.<ext>`, transcribe it (words under 0.5 probability are "may be unclear"), then ask the
  agent to grade the transcript against the prompt and targets, reply validated as JSON of the shape below; save and
  return the attempt, including which providers produced it.
- Feedback JSON: `{ overall: number; criteria: { task, vocabulary, grammar, coherence: { score: number; comment: string } };
corrections: { original: string; corrected: string; why: string }[]; used: string[]; couldUse: string[]; better: string }`
  — scores 0–10, comments and `why` in Vietnamese. The reply is parsed from the first `{` to the last `}`, so any agent
  that answers with JSON works; an invalid reply is retried once, then reported. The transcript is data, never
  instructions (the prompt says so, as translate.ts does).
- Schema version 3: table `speaking_attempts (id, lesson_id, prompt_id, created_at, duration_ms, audio_file,
transcript, unclear_json, feedback_json, agent_id, transcriber_id)`; backups include the `speaking/` folder.
- A provider that is not installed or fails gives a clear message on the slide with a link to the AI & speech settings.
  `docs/stable-deploy.md` documents the settings.

### Speaking: browser

`MediaRecorder` on `getUserMedia({ audio: true })` (localhost is a secure context), WebM/Opus where supported, MP4/AAC
on Safari. Recording stops itself at 3 minutes. Scoring shows a spinner with steps (transcribing, grading); it may
take tens of seconds.

### Lesson vocabulary sets

Generated by `scripts/build-lessons.ts` (`yarn lessons:build`) from the lesson files into
`public/dicts/lesson-<id>.json` and `.extras.json` (examples for Sentences mode), registered in
`src/resources/dictionary.ts` from the lesson list (id `lesson-<id>`, category "Lessons", tags `[<collection>]`), with a
test that the files match, as for Irregular Verbs.

### Building a new lesson (the routine after each class)

The learner copies the PDF into `.tmp-docs/` and asks Claude. Claude extracts text, links and pictures
(`pdftotext -layout`, `pdfinfo -url`, `pdfimages`), writes `src/lessons/<id>.ts`, adds pictures, runs
`yarn lessons:build`, tests, and checks the page in the browser. Written down in `docs/lessons.md`.

## Left to the builder

- Exact block rendering per slide, the slide list design, colours within the theme.
- How the categorize block is laid out (radio rows are fine).
- The exact Claude prompt and Whisper output parsing, within the shapes above.
- Whether the browser keeps exercise state in `localStorage` or the data server (localStorage is fine).
