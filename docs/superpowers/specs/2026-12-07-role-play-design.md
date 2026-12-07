# Role-play with the AI as the partner

## Why

The learner studies alone. ESL Brains role-plays are pair work: two cards, one student asks, the other says no. Today a
role-play slide only has `speak` prompts ("Say no and give a reason"): one answer, graded alone, with no partner to
react to it. The learner wants the AI to take the other card so the conversation goes back and forth, and to get the
feedback only at the end, so the flow is never broken.

## Goals

- On a role-play slide, the learner picks a card (Student A or Student B); the AI plays the other card.
- Spoken turns: the AI's lines are shown and read aloud with the lesson voice (Ava); the learner answers by recording.
- The AI stays in character, follows its card's rules, reacts to what the learner said, and ends the conversation when
  the cards are played out.
- At the end, one feedback on the whole conversation: scores, corrections of the learner's sentences, phrase-box phrases
  used and missed, and a model conversation to listen to.
- Each conversation is saved (lines, the learner's recordings, the feedback) and listed under the block, like Past
  attempts.

## Non-goals

- Corrections or hints during the conversation (decided: feedback only at the end).
- Real-time voice (streaming, interrupting). A turn waits for the transcript and the reply: a few seconds up to about
  10 s.
- Chrome's own speech recognition (sends audio to Google and tidies the learner's mistakes away). The local whisper
  transcriber stays.
- Resuming an unfinished conversation, pronunciation scoring, corrections into flashcards.

## Anti-goals

- The AI correcting, teaching or leaving its role mid-conversation.
- The AI's lines going above B1–B2 or growing into paragraphs: a turn is one or two short spoken sentences.
- A failed turn (silent recording, transcriber or agent error) losing the conversation so far.

## Approaches

1. **A new `role-play` block (chosen).** The lesson data carries the cards in a structured form; the server keeps the
   conversation; new `roleplay.*` procedures. Most work (a schema migration, a new block, the lesson rewritten), but it
   uses everything the material gives (rules, who starts, the phrase box) and every later ESL Brains lesson reuses it.
2. **Reuse the `speak` block.** Each prompt becomes the opening and the AI continues. Less work, but the AI does not
   know the rules or the phrase box, the learner can only play the side that says no, and nothing says when it ends.
3. **Chrome speech recognition for faster turns.** Rejected: audio leaves the machine and the learner's errors are
   corrected away.

## Design

### Lesson data

A new block kind in `src/lessons/types.ts`:

```ts
| {
    kind: 'role-play'
    id: string            // stable once used: keys saved conversations
    title: string         // 'Role-play 1'
    scene: string         // one short line for the header: 'Boss asks you to work this weekend'
    phrases: string[]     // the phrase box
    roles: [RolePlayRole, RolePlayRole] // Student A, Student B
  }

type RolePlayRole = {
  label: string   // 'Student A'
  name: string    // who they are in the scene: 'Employee', 'Boss'
  goal: string    // the card's job in one line: 'Say no each time, with a new reason'
  card: string    // the card text, copied from the material
  rules: string[] // the card's rules, copied from the material
  starts: boolean // 'You will start the conversation.' (exactly one role starts)
}
```

The card text blocks stay on the slide as they are (they are the material, with IPA). The role-play blocks replace the
`speak` block on slides 2/3 and 3/3 of the-right-to-disconnect (four blocks, ids `role-play-1` … `role-play-4`). No
attempts were saved on those speak prompts, so nothing is lost. `blockLines` returns `[]` for the block: everything
it shows besides the generated lines is already on the slide.

### Conversation (server)

A conversation is a row kept by the server; the browser sends only the session id and the next recording, so the
history the agent sees is never taken from the browser.

- `roleplay.start({ lessonId, rolePlayId, learnerRole: 'a' | 'b', scenario })`: `scenario` is the block's data, saved
  with the row. If the AI's role starts, the agent writes the opening line now. Returns the session.
- `roleplay.turn({ sessionId, audioBase64, mimeType, durationMs })`: saves the audio, transcribes it (the existing
  transcriber, with `unclear` words and the fluency measure), asks the agent for the reply, appends both turns. A
  silent recording appends nothing and returns an error message saying so. Returns the session.
- `roleplay.undo(sessionId)`: removes the last learner turn and the AI reply after it, with its audio (for a wrong
  transcript).
- `roleplay.finish(sessionId)`: grades the whole conversation and saves the feedback. Allowed with at least one learner
  turn.
- `roleplay.sessions(lessonId)`, `roleplay.audio(sessionId, turnIndex)`: the list (newest first) and a turn's recording.

The reply prompt gives the agent its card, its rules, the learner's card, the phrase box and the conversation so far,
all marked as data. It must stay in character, answer in one or two short spoken sentences at B1–B2, react to what the
learner said (ask them to repeat if it makes no sense), never correct or teach, and reply with
`{"reply": "...", "done": true|false}`. `done` is true when both cards are played out (the asker has made the request
the number of times its rules say and heard the answers); then the reply is a closing line. After 10 learner turns the
conversation is done whatever the agent says. A reply that is not that JSON is asked again once, as grading does.

The feedback prompt grades the learner's lines only, against the learner's card and rules, and replies with the
existing `Feedback` shape: `task` = did they do their card's job; `vocabulary` = phrase-box phrases; `grammar`;
`coherence` = how they responded to the partner, plus fluency from the turns' measures (total words over total speech
time; long pauses summed). `used`/`couldUse` are phrases from the box. `better` is a model conversation: the same
scene, both roles, one line each, written as `Name: line` lines.

### Storage

Schema version 6 adds:

```sql
CREATE TABLE role_play_sessions (
  id TEXT PRIMARY KEY,
  lesson_id TEXT NOT NULL,
  role_play_id TEXT NOT NULL,
  learner_role TEXT NOT NULL,     -- 'a' | 'b'
  created_at INTEGER NOT NULL,
  scenario_json TEXT NOT NULL,
  turns_json TEXT NOT NULL,       -- [{ speaker: 'ai' | 'learner', text, audioFile?, durationMs?, unclear?, fluency? }]
  done INTEGER NOT NULL,
  feedback_json TEXT,             -- null until finished
  agent_id TEXT NOT NULL,
  transcriber_id TEXT NOT NULL
);
CREATE INDEX idx_role_play_sessions_lesson ON role_play_sessions (lesson_id, created_at);
```

Learner recordings go to the data folder's `speaking/` folder, as attempts' do. A session is written at start and
updated on every turn, so an abandoned one is kept, listed as not finished, and its audio is never orphaned.

### Screen

The block is one card inside the slide, in the lesson's existing look (shadcn tokens, `bg-muted`, `border-border`,
accent for the learner, tabler icons). It has three states; the mockup shown in the conversation of 2026-12-07 is the
reference.

**1. Pick a card.** A header row: a messages icon, the title (`Role-play 1`), a one-line scene (`Boss asks you to work
this weekend`, from the AI card's situation, shortened by the lesson author into a `scene` field), and a small
`Practise with AI` chip. Below, two large choice cards side by side (stacked under ~480 px):

- the label (`Student A`), `I'm the employee` in medium weight, the card's job in one line (`Say no each time, with a
new reason`, a `goal` field per role), and who starts (`AI starts` / `You start`) with an icon;
- the whole card is the button; hover tints it; one click starts the conversation (no extra confirm).

Under them, the Past conversations row, in the same style as Past attempts (history icon, count chip, best score,
chevron).

**2. Conversation.** A card with three bands:

- A top bar: `You Employee · AI Boss` on the left; on the right `Turn 2` and a `Your card` link that opens a popover with
  the learner's card text and rules (so they can check their job without scrolling up).
- The phrase box as chips under the bar. A chip turns green with a check when a learner line contains the phrase (match
  the text before `…`, case and apostrophe-insensitive, client-side). This nudges the learner to use the phrases while
  they speak, without the AI correcting anything.
- The chat: AI lines on the left with a round initial avatar (violet tint) on a muted bubble, a speaker button at the
  end of the bubble (accent while it plays); learner lines on the right on an accent-tint bubble with the transcript
  (unclear words with a dotted underline, as in feedback), and under it a small play button, the duration and words per
  minute. While waiting, a dashed placeholder bubble says `Transcribing…` on the learner side, then a placeholder on
  the AI side says `Boss is answering…`. A new line scrolls into view. Each AI line is read aloud as it arrives.
- A dock at the bottom: one round record button (mic; red stop while recording) with a timer and a one-line hint;
  after Stop the recording can be played and the learner presses `Send` (primary) or `Record again`. Space starts and
  stops recording when focus is not in a field. On the right, `Undo turn` and `Finish` (secondary). When the AI ends the
  conversation, the dock is replaced by a line `Conversation over` and one primary `Get feedback` button.
- Errors (silent recording, transcriber or agent failure) show as a small inline line in the chat at the point of
  failure, with `Try again`; the conversation so far stays.

**3. Feedback.** The same card, replacing the chat (the chat stays reachable with `Show conversation`):

- Big overall score (`7/10`) with the number of turns; four labelled bars for the criteria, renamed for a role-play:
  `Did your card`, `Phrases`, `Grammar`, `Flow`; each criterion's Vietnamese comment under its bar on hover/expand.
- The pace line (`Pace 104 words/min · 38 s of speech · 1 pause over 1 s`).
- `Fix these`: each correction as the original struck through, the corrected sentence in green with a speaker, and the
  Vietnamese reason in small text.
- `Phrases`: used ones as green chips with a check, missed ones as `Try: …` chips.
- `Model conversation`: one line per row with the speaker's name in muted text and a speaker button; `Play all` reads
  the lines in turn, in the lesson voice.
- Actions: `Try again` (primary, same card) and `Switch roles`.

**Past conversations** open a row into the same feedback view, with the learner's recordings playable per line; a not
finished one shows its lines and `Not finished` instead of a score.

**Lesson data additions for the screen:** `scene` on the block and `goal` on each role (short, written by the lesson
author from the card text).

### Docs

`docs/lessons.md` gains the block; the add-lesson skill's block table and `sources/esl-brains.md` say a role-play slide
gets one `role-play` block per role-play, with the cards copied from the material.

### Rules the builder might otherwise miss

- Starting a recording stops any line being read aloud, so the microphone never records Ava; an AI line arriving while
  the learner records is not read until they stop.
- Space as the record key only while a conversation is open in that block, and never inside a field.
- `Undo turn` after the AI ended the conversation reopens it (`done` back to false). `Finish` appears only after the
  first learner turn.
- One open conversation per block; starting another (Try again, Switch roles) leaves the old one in Past conversations.
- The reply call uses its own timeout (60 s); transcription keeps `TRANSCRIBE_TIMEOUT_MS`, the feedback `GRADE_TIMEOUT_MS`.

### Calls made without asking (check these)

- The AI's lines are shown as text as well as read aloud (not hidden for listening practice).
- The phrase chips tick themselves as the learner uses them: a nudge, not a correction, so it keeps "feedback only at
  the end".
- 10 learner turns at most; a 60 s reply timeout.
- The `speak` blocks on the role-play slides are replaced, not kept beside the new blocks.

## Left to the builder

Component split, the exact prompt wording within the rules above, how the chat and status look within the existing
lesson styles, and the error messages' wording.
