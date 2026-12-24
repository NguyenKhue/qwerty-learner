# Qwerty Learner (personal fork)

A personal version of [Qwerty Learner](https://github.com/RealKai42/qwerty-learner) for learning English: type words to train
spelling, review them with spaced-repetition flashcards, test yourself with quizzes and games, type whole example sentences,
practise listening by typing what is said in YouTube videos, learn the sounds of English with IPA, study grammar, and turn your
class materials into lessons where you speak and an AI grades you. Meanings are in Vietnamese (the most used dictionaries are
translated; the rest are still in Chinese).

It runs on your own computer. A small local server keeps all your progress in **one file on your disk**, with daily backups, so
nothing is lost when the browser's data is cleared.

![Home: today's reviews, progress on the current set and this week's activity](docs/images/home.png)

## What it does

| Mode           | What you do                                                                                                                                    |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Typing**     | Type each word of a chapter; a wrong letter resets the word, so the spelling ends up in your fingers.                                          |
| **Recall**     | From Typing: see the meaning and type the word from memory. Only words you have already studied are asked.                                     |
| **Flashcards** | Anki-style spaced repetition: due cards first, then new ones, graded Again / Hard / Good / Easy.                                               |
| **Quiz**       | Multiple choice, word → meaning or meaning → word; misses come back sooner in your flashcards.                                                 |
| **Match**      | Match 6 words with their meanings against the clock.                                                                                           |
| **Sentences**  | Type a full example sentence with the key word hidden, using the Vietnamese meaning as a hint.                                                 |
| **Dictation**  | Listen to a YouTube video one sentence at a time and type what you hear, with the Vietnamese as a hint.                                        |
| **Shadowing**  | A day-by-day plan to copy how American speakers link words, pause and use body language, with the videos in the page and your days ticked off. |
| **IPA**        | The chart of American English sounds (tap a symbol to hear it), **Sound pairs** (hear a word, pick which one it was) and **Read IPA**.         |
| **Verbs**      | Irregular verbs grouped by pattern with a drill for the past forms, and the spelling and pronunciation rules of regular verbs.                 |
| **Email**      | Email phrases for each situation with their Vietnamese meaning; write a phrase from its meaning, or switch it between formal and informal.     |
| **Lessons**    | Your class materials as slide pages: exercises, videos, IPA under every line, spoken answers graded by an AI, and role-plays with the AI.      |
| **Grammar**    | 41 topics from A1 to B2, explained in Vietnamese, with examples you can hear, exercises, and your own sentences checked by an AI.              |
| **My Sets**    | Make your own word lists by hand or import CSV/JSON; _My Vocabulary_ and _Interview English_ are included. **Library** has the dictionaries.   |
| **Error book** | The words you mistype in Typing, collected so you can review them.                                                                             |
| **Analysis**   | Your typing practice over the past year: how often, how fast and how accurate.                                                                 |

![Flashcards: a flipped card with the word, its phonetics and the Vietnamese meaning](docs/images/flashcards.png)

![Typing: one word at a time with phonetics and meaning](docs/images/typing.png)

![Sentences: type the example sentence and recall the hidden word](docs/images/sentences.png)

![Dictation: a YouTube video plays one sentence, you type it from blanks](docs/images/dictation.png)

![IPA: the chart of American English sounds, with Vietnamese notes](docs/images/ipa.png)

![Lessons: a slide of a class worksheet, with audio on every line and an exercise to check](docs/images/lessons.png)

![Grammar: a topic explained in Vietnamese, with examples you can hear](docs/images/grammar.png)

![My Sets: your own word lists](docs/images/my-sets.png)

## Run it

You need [Node.js](https://nodejs.org/) 22.13 or later and [Yarn](https://yarnpkg.com/).

```bash
yarn install
yarn dev:full
```

Then open <http://localhost:5173>. `dev:full` starts the app and its data server together; development data goes into
`./.dev-data` (never committed).

| Command              | What it does                                                   |
| -------------------- | -------------------------------------------------------------- |
| `yarn dev:full`      | Starts the app and the data server locally with live reload    |
| `yarn test`          | Runs the unit tests                                            |
| `yarn lint`          | Checks the code with ESLint                                    |
| `yarn verify`        | Types, lint and unit tests: the check every commit must pass   |
| `yarn stable:update` | Builds the stable copy from `feat/study-modes` and restarts it |

To serve the page and the data server from two different addresses (the UI on Cloudflare Pages, the server behind a tunnel or on a
VPS) with an access token, see [docs/deploy.md](docs/deploy.md).

### A stable copy for everyday use

For studying every day, run a **stable copy** next to the development one: it lives at <http://localhost:4173>, keeps your real
data in a folder you choose (for example `~/Library/Application Support/qwerty-learner`), starts at login and only changes when you
update it. The full guide, including moving existing data out of the browser, backups and restoring, is in
[docs/stable-deploy.md](docs/stable-deploy.md).

### Dictation needs two tools

Dictation fetches a video's subtitles with [yt-dlp](https://github.com/yt-dlp/yt-dlp) (no video is downloaded) and translates
sentences YouTube has no Vietnamese for with the [Claude Code](https://claude.com/claude-code) CLI. Install yt-dlp with
`brew install yt-dlp`; each prepared video is cached, so it opens at once afterwards. See
[docs/stable-deploy.md](docs/stable-deploy.md#7-dictation-listening-to-youtube-videos) for the stable copy's settings.

### Speaking and AI need a few more tools

Lessons record what you say, turn it into text and have an AI grade it; Lessons and Grammar also have an AI check what you
write. Two **providers** do this, set on the **AI & speech** page (`/settings/ai`):

- **Speech to text** runs on your computer with [whisper.cpp](https://github.com/ggerganov/whisper.cpp) and ffmpeg
  (`brew install whisper-cpp ffmpeg`, plus a model file). Your voice never leaves the computer.
- **AI agent** is the [Claude Code](https://claude.com/claude-code) CLI by default; only the text is sent to it. If you have
  several Claude logins (`~/.claude`, then any `~/.claude-<name>` folder), the next one is used when one has reached its usage limit
  or is signed out.
- Either can be swapped for any command of your own; **Test** checks it at once.

**Reading aloud** (lessons, grammar, dictation, feedback) uses the voices of your computer: the app picks the best American
voice it finds, a _Premium_ one first, then _Enhanced_, then a normal one. On a Mac, download **Ava (Premium)** once for a
natural voice: System Settings → Accessibility → Read & Speak → System voice → Manage Voices → English (United States) → Ava
(Premium), then reload the app. The AI & speech page sets how fast lines are read (0.6× to 1×, 0.8× by default).

Setup details, including the full paths the stable copy needs, are in
[docs/stable-deploy.md](docs/stable-deploy.md#9-ai--speech-speaking-lessons).

## How to use it

### Pick a set

Every study mode works on the **current set**, shown at the top of the sidebar (on a phone, at the top of the screen). Click it to
change it. **Library** has the built-in dictionaries (CET-4, CET-6, IELTS, TOEFL, Oxford 3000, school textbooks and more);
**My Sets** has the sets you made yourself.

### Flashcards

1. Press **Start**. You get the cards due today, then new cards (20 a day by default; change it under _New cards per day_).
2. Look at the front, try to remember, then flip the card (click it or press <kbd>Space</kbd>).
3. Grade yourself. The label under each button shows when you will see the card again.

| Button    | Key          | Use it when                                      |
| --------- | ------------ | ------------------------------------------------ |
| **Again** | <kbd>1</kbd> | You forgot. The card comes back in this session. |
| **Hard**  | <kbd>2</kbd> | You remembered with difficulty.                  |
| **Good**  | <kbd>3</kbd> | You remembered.                                  |
| **Easy**  | <kbd>4</kbd> | You knew it instantly.                           |

When everything is done, **+10 new / +20 new** adds more new cards for today only, and **Practice** goes through cards again
without changing your schedule. Tick _Show the meaning first_ to practise the other way round.

### Sentences

Choose **Today** (the words due or new today, as in Flashcards) or **All words**. Each sentence is shown with its key word hidden;
type the whole sentence. **Peek** reveals the word and counts one mistake. Nothing you do here changes your flashcard schedule.

### Dictation

Paste a YouTube link or pick a suggested talk. The first time, the video is prepared (subtitles, sentences, Vietnamese); then:

- Each sentence plays and the video pauses; type it from the blanks. Case and punctuation do not matter.
- The controls sit on the video: **replay** the sentence, **show / hide** it (showing it counts one mistake), **exit**.
- The **settings** button turns YouTube's subtitles on or off (off by default: they give the sentence away) and changes the speed
  (0.5× to 1.25×).
- Progress is saved after every sentence; next time you continue where you stopped.

### Lessons

Each lesson is one of your class materials (so far, the [ESL Brains](https://eslbrains.com) worksheets), one slide at a time,
with the lesson's words as a set you can study in every mode.

- **IPA** at the top shows the American pronunciation under every line; tap a sound to hear it, or play the whole line.
- **Check** marks gap texts, ticks, matching and sorting. Written answers show a model answer, and **Check with AI** grades what
  you wrote against the question.
- **Record** a spoken answer, then **Score it**: you get a score, corrections, the phrases you used and missed, and _A better
  answer_ (with IPA under every word and a copy button). **Try again** records the next attempt in place; reading the better
  answer back keeps it the same, so you can practise one answer until it is smooth.
- **Role-plays and debates**: pick a side, and the AI plays the other one out loud. **Finish** grades your side of the
  conversation.

New lessons are added from the class PDF; the routine is in [docs/lessons.md](docs/lessons.md).

### Grammar

Pick a topic by level (A1 to B2). Each one has the rules in Vietnamese, examples with IPA and audio, a quick memory trick where it
helps, and exercises: choose the right form, fill the gaps, fix the mistake, rewrite the sentence, and **Write your own**, which
an AI checks. How topics are written is in [docs/grammar.md](docs/grammar.md).

### AI agents (MCP)

`server/mcp/` is an MCP server that lets an AI agent work on the web's data. How to connect Claude Code, Claude Desktop or
another client, every tool and what to do when it fails are in [docs/mcp.md](docs/mcp.md). In short:

- **Dictionaries and sets**: list them, read and search words, edit a word (meanings, phonetics, detail, examples), add and
  remove words, create, rename, copy or delete sets. A built-in dictionary is a file of this repo (`public/dicts/`): the dev
  server shows an edit at once, the stable app after `yarn stable:update`. Your own sets change at once.
- **Studying**: the flashcard schedule (what is new, learning, due), grading a card, typing stats, the words you get wrong most,
  history per day, chapter results, activity, hard words, mistake-review progress, and a backup of all your data.
- **Dictation**: read a video's sentences, fix their text or times, merge, split or delete them, translate them again, fetch
  the video again from YouTube (which undoes every edit), and the list of suggested videos.
- One more tool calls any other procedure of the data server.

The settings of the screens (dark mode, the dictionary you picked, sounds...) are kept by the browser and cannot be reached.

Claude Code picks it up from `.mcp.json` when it is opened in this folder. It talks to the stable server
(`http://127.0.0.1:4173`); set `QWERTY_URL` in `.mcp.json` to `http://127.0.0.1:5180` to work on the dev data instead. Any other
MCP client starts it with `node_modules/.bin/vite-node -c vitest.config.ts server/mcp/cli.ts` from this folder.

**Wrong subtitles in a song.** YouTube's automatic subtitles often mishear lyrics. Save the correct lyrics in a text file (one line
per line; an `.lrc` file works too, its time tags are ignored) and ask the agent to import it for the video. The server lines the
file up with the timing of the current sentences and replaces them; the agent only gets back numbers (each line's times and how
well it matched), never the text, and fixes the lines that matched poorly by their number.

### My Sets

- **New set**: type the words in by hand (word, meanings one per line, optional US/UK phonetics and a detail shown on the back of a
  flashcard).
- **Import a set**: drop CSV or JSON files; each file becomes one set.
- **Copy a built-in dictionary** to edit it.

**CSV format.** One word per row; a header row is optional.

```csv
name,trans,usphone,ukphone,detail
abandon,v. bỏ rơi; từ bỏ,əˈbændən,əˈbændən,
benefit,n. lợi ích; v. có lợi cho,ˈbenɪfɪt,ˈbenɪfɪt,"A longer note
over two lines"
```

`name` (or `word`) and `trans` (or `meaning`) are required; separate meanings with `;`. **JSON** uses the same format as the
built-in dictionaries: `[{ "name": "abandon", "trans": ["v. bỏ rơi"], "usphone": "əˈbændən", "ukphone": "əˈbændən" }]`.

### Your data

Everything you do is written to `qwerty.db` in the data folder, with a backup every day (the last 14 days and 8 Sundays are kept).
Settings → Data in the **Typing** screen also exports everything to a file you can keep anywhere, and imports it back.

## Working on the code

The code is laid out by feature (`src/features/<feature>`), with shared code below it; [docs/architecture.md](docs/architecture.md)
explains the layers and lint guards them. Every screen is built from the components in
[docs/design-system.md](docs/design-system.md).

## Credits and license

Based on [Qwerty Learner](https://github.com/RealKai42/qwerty-learner) by RealKai42 and its contributors, including the built-in
dictionaries. Licensed under the [GNU GPL v3](./LICENSE), like the original.
