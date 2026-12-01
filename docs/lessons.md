# Lessons: adding a class's material

Each lesson is a page of slides at `/lessons/<id>`, built from the PDF of a class. Lessons are grouped by
**collection** (where the material comes from, e.g. _ESL Brains_). A lesson is data, not page code: the page renders
it with shared blocks.

## The routine after a class

1. Copy the PDF into `.tmp-docs/` (not committed).
2. Read it:
   - text: `pdftotext -layout <file>.pdf -`
   - links (YouTube videos, Google Slides): `pdfinfo -url <file>.pdf`
   - pictures: `pdfimages -list <file>.pdf`, then `pdfimages -png -f N -l N <file>.pdf <out>`; a picture with
     transparency comes as an image and an `smask`: merge them with
     `ffmpeg -i image.png -i mask.png -filter_complex "[0:v][1:v]alphamerge,scale=256:-1" out.png`
   - answers shown only as ticks or colours: render the slide, `pdftoppm -png -r 60 -f N -l N <file>.pdf <out>`, and
     look at it
3. Write `src/lessons/<collection slug>/<id>.ts` (`export const …: Lesson`), slide by slide in the PDF's order, using
   the block kinds in `src/lessons/types.ts`. Leave out the "Let's check the answers" slides: their answers go into
   the exercise blocks, and the Check button shows them.
4. Register it in `LESSONS` in `src/lessons/index.ts`.
5. Pictures go to `public/lesson-media/<collection slug>/<id>/` (never `public/lessons/`, which would hide the
   `/lessons` page).
6. `yarn lessons:build` writes the lesson's vocabulary set (`public/dicts/lesson-<id>.json` and `.extras.json`).
7. `yarn test`, then open the page and do every exercise once.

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
| `tick`       | Tick the items that are true                                                           |
| `categorize` | Put each item in a category (e.g. the US / South Korea / not mentioned)                |
| `yes-no`     | Yes or No questions                                                                    |
| `questions`  | Open questions with a model answer, self-checked                                       |
| `speak`      | Prompts to answer aloud                                                                |
| `game`       | The timed problem-solving game: rules, example, cards, countdown and die               |
| `table`      | A grid to discuss; `rows` are the row headings, the other cells stay empty             |

Exercise answers are kept in the browser (`localStorage`, key `lesson:<id>`), so a reload keeps them.

## Speaking

Every prompt of a `speak` block, and the `game` block, has a recorder: record, listen, **Score it**. The server transcribes the
recording and asks the AI agent to grade it against the prompt and the lesson's vocabulary (or the block's `targets`): an overall
score and four criteria out of 10 with comments in Vietnamese, corrected sentences, the lesson words used and some that could have
been used, and a better answer. Every attempt is kept and listed under its prompt, so progress shows over time.

The AI agent and the speech-to-text engine are set on the **AI & speech** page; see section 9 of `docs/stable-deploy.md`. Prompt
ids (`speak` prompts, and `game-<n>` for the game cards) key the saved attempts, so keep them stable once a lesson is in use.
