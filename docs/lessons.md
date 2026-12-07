# Lessons: adding a class's material

Each lesson is a page of slides at `/lessons/<id>`, built from the material of a class: a PDF, slides, a document,
a web page or photos of a worksheet. Lessons are grouped by **collection** (where the material comes from, e.g.
_ESL Brains_). A lesson is data, not page code: the page renders it with shared blocks.

Claude builds lessons with the project skill `.claude/skills/add-lesson`. What is particular to one source (how its
slides are laid out, where its answers are) is in `.claude/skills/add-lesson/sources/<collection slug>.md`.

## The routine after a class

1. Copy the material into `.tmp-docs/` (not committed). Slides or a document online: export it as PDF first; a
   `.docx`: `pandoc <file>.docx -t markdown`; a web page: save its text; photos: read them as images.
2. Read a PDF:
   - text: `pdftotext -layout <file>.pdf -`
   - links (YouTube videos, Google Slides): `pdfinfo -url <file>.pdf`
   - pictures: `pdfimages -list <file>.pdf`, then `pdfimages -png -f N -l N <file>.pdf <out>`; a picture with
     transparency comes as an image and an `smask`: merge them with
     `ffmpeg -i image.png -i mask.png -filter_complex "[0:v][1:v]alphamerge,scale=256:-1" out.png`
   - answers shown only as ticks or colours: render the slide, `pdftoppm -png -r 60 -f N -l N <file>.pdf <out>`, and
     look at it
3. Write `src/lessons/<collection slug>/<id>.ts` (`export const …: Lesson`), slide by slide in the PDF's order, using
   the block kinds in `src/lessons/types.ts`. Material that is not slides becomes slides too: one slide per part or
   exercise. Slides that only show the answers are left out: their answers go into the exercise blocks, and the
   Check button shows them. Fill `vocabulary` with the lesson's key words and phrases, each with a Vietnamese meaning
   and an example sentence from the material.
4. Register it in `LESSONS` in `src/lessons/index.ts`.
5. Pictures go to `public/lesson-media/<collection slug>/<id>/` (never `public/lessons/`, which would hide the
   `/lessons` page).
6. `yarn lessons:build` writes the lesson's vocabulary set (`public/dicts/lesson-<id>.json` and `.extras.json`).
7. With `ipa: {}` in the lesson for now, `yarn lessons:ipa <id>` drafts `src/lessons/<collection slug>/<id>.ipa.ts`,
   the American IPA of every line. Import it in the lesson (`import { ipa } from './<id>.ipa'`), then read every line
   of the draft and fix it (see "IPA" below).
8. `yarn test`, then open the page and do every exercise once.

A new collection is a new folder under `src/lessons/` and a new `collection` name; the Lessons page shows a filter
for collections as soon as there are two.

## Block kinds

| Kind         | Use                                                                                    |
| ------------ | -------------------------------------------------------------------------------------- |
| `text`       | Paragraphs; a blank line starts a paragraph, `**bold**` for words in bold in the PDF   |
| `list`       | Lettered or numbered items                                                             |
| `image`      | A picture from `public/lesson-media/…`                                                 |
| `video`      | A YouTube video by id                                                                  |
| `link`       | A button to another document (e.g. the teacher's Google Slides)                        |
| `gap-text`   | Text with `[answer]` or `[a\|b]` gaps; `bank` for a word box, `firstLetters` for hints |
| `tick`       | Tick the items that are true; `groups` puts each question over its options (A. 1–3)    |
| `categorize` | Put each item in a category (e.g. the US / South Korea / not mentioned)                |
| `yes-no`     | Yes or No questions                                                                    |
| `questions`  | Open questions with a model answer, self-checked                                       |
| `speak`      | Prompts to answer aloud                                                                |
| `game`       | The timed problem-solving game: rules, example, cards, countdown and die               |
| `table`      | A grid to discuss; `rows` are the row headings, the other cells stay empty             |
| `role-play`  | Two role cards practised with the AI as the partner; see "Role-play" below             |

Exercise answers are kept in the browser (`localStorage`, key `lesson:<id>`), so a reload keeps them.

## IPA

The lesson page has an **IPA** switch (off by default) that shows the American IPA under every line: headings,
instructions, text, items, questions and model answers, prompts, game cards, table headings. Picture alt text, link
buttons and the choice chips of a sort exercise have none. A gap text's IPA shows only after Check, since it holds the
missing words.

The IPA is connected speech, the way the line is said, not dictionary forms:

- Weak function words inside a sentence: `a` /ə/, `the` /ðə/ (/ði/ before a vowel sound), `to` /tə/ (/tu/ before a
  vowel), `and` /ən/, `can` /kən/, `for` /fər/, `from` /frəm/, `of` /əv/, `at` /ət/, `was` /wəz/, `are` /ər/,
  `your` /jər/. At the end of a sentence they keep the strong form (`What do you use them for?` → /fɔr/).
- The flap: a t between a vowel (or vowel + r) and an unstressed vowel is /ɾ/ (`quieter` /ˈkwaɪəɾər/, `get it`
  /ɡɛɾ ɪt/), but not before /ən/ (`important` keeps /t/).
- What the draft cannot know, fixed by hand: `read` (imperative /rid/, past /rɛd/), `live` (verb /lɪv/, adjective
  /laɪv/), `lives` (noun /laɪvz/), `use` (verb /juz/, noun /jus/), `that` (relative or conjunction /ðət/,
  demonstrative /ðæt/), `have` and `has` (auxiliary /həv/ /həz/, main verb /hæv/ /hæz/), `some` (determiner /səm/),
  numbers (`40` → /ˈfɔrɾi/), letter names (`A` → /eɪ/), `the US` → /ðə ˌjuˈɛs/.

`src/lessons/ipa.test.ts` checks every lesson: each line has an IPA line and no entry is left over, the word counts
match, and each word is a CMUdict form (stress marks aside, /ɾ/ standing for t or d), a weak form from `WEAK_FORMS`
or an entry of `EXTRA_WORDS` in `src/utils/lessons/ipa.ts` (add proper names there). A `??word` left by the draft
fails it.

## Reading aloud

Every line that gets an IPA line also has a small speaker button after it (always shown, IPA on or off) that reads the
line aloud with the browser's best American voice, as the grammar examples do: a Premium voice (such as Ava, installed in
System Settings → Accessibility → Read & Speak → System voice → ⓘ), then an Enhanced one, then a basic one such as Samantha. It reads the line as written, numbering and
bold marks dropped. A gap text's lines have one too, before Check as well: it reads the line with the gaps filled, so
the gaps can be filled by ear (its IPA still shows only after Check). Game cards are buttons themselves, so they have none.

## Speaking

Every prompt of a `speak` block, and the `game` block, has a recorder: record, listen, **Score it**. The server transcribes the
recording and asks the AI agent to grade it against the prompt and the lesson's vocabulary (or the block's `targets`): an overall
score and four criteria out of 10 with comments in Vietnamese, corrected sentences, the lesson words used and some that could have
been used, and a better answer. Every attempt is kept and listed under its prompt, so progress shows over time.

The AI agent and the speech-to-text engine are set on the **AI & speech** page; see section 9 of `docs/stable-deploy.md`. Prompt
ids (`speak` prompts, and `game-<n>` for the game cards) key the saved attempts, so keep them stable once a lesson is in use.

## Role-play

A `role-play` block turns a pair-work role-play into a spoken conversation with the AI: the learner picks Student A or
Student B, the AI plays the other card, and the lines go back and forth (the AI's read aloud with the lesson voice, the
learner's recorded and transcribed). The AI stays in character and never corrects; at the end, **Finish** grades the
learner's side (scores, corrections, the phrases used and missed, and a model conversation). Every conversation is kept and
listed under its block.

- One block per role-play, after the cards on its slide. The cards stay on the slide as `text` and `list` blocks (they are
  the material, with IPA); the block repeats them as data for the AI.
- `title` (`Role-play 1`), `scene` (one short neutral line: `A boss asks an employee to work this weekend`), `phrases` (the
  phrase box), and `roles`: Student A then Student B, each with `label`, `name` (who they are in the scene: `Employee`,
  `Boss`), `goal` (the card's job in one line), `card` (the card text word for word, without its `Role-play N: Student X`
  heading), `rules` (the card's list word for word) and `starts` (true for the card that says "You will start the
  conversation."; exactly one).
- The block's `id` keys the saved conversations: keep it stable once the lesson is in use. The block adds no IPA lines.
