# ESL Brains

`collection: 'ESL Brains'`, folder `src/lessons/esl-brains/`. Examples: `technology-skills.ts`,
`working-around-the-world.ts`.

## The material

- The main PDF is the class's slide deck, one slide per page. File name `DD.MM.YYYY_<Title>.pdf`: the date is the
  lesson's `date` (`2026-11-30`), the title its `title`, and its kebab-case its `id`.
- Every page ends with the footer `ESL Brains` and often a page number: not lesson text, leave them out.
- A slide may link a Google Slides document (`pdfinfo -url` gives the page it sits on). It is usually a recap the
  slide refers to ("from the previous exercise"): the earlier texts, or an exercise with its gaps filled in. Download
  it as PDF (`https://docs.google.com/presentation/d/<id>/export/pdf`, into `.tmp-docs/`), read it, and put its
  content on **that** slide as blocks, with no `link` block: the lesson must work after the link dies. Text already in
  the lesson is reused word for word, so its IPA entry is shared.

## Slides

| In the PDF                                                                                               | In the lesson                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First page (title) and last page `THANKS!`                                                               | `layout: 'cover'`                                                                                                                                                                                           |
| "Let's work with some vocabulary!", "In a moment, you'll watch a video about …"                          | `layout: 'section'`                                                                                                                                                                                         |
| `part 1/2` under a heading                                                                               | `part: '1/2'`, same `heading` on both slides                                                                                                                                                                |
| Line in smaller type under the heading ("Complete the gaps with one word each.")                         | `instruction`                                                                                                                                                                                               |
| "Let's check the answers"                                                                                | left out: the answers go into the exercise before it                                                                                                                                                        |
| Warm-up, "Let's discuss!", "Let's talk!" questions                                                       | `speak` (stable prompt ids)                                                                                                                                                                                 |
| Reading text ("It's reading time!", "Find the words in the pictures")                                    | `text`, words in bold as `**bold**`; its pictures as `image` blocks                                                                                                                                         |
| "The first letters are provided"                                                                         | `gap-text` with `firstLetters: true`                                                                                                                                                                        |
| Video page                                                                                               | `video` with the YouTube id from `pdfinfo -url`                                                                                                                                                             |
| "Watch the video and tick the points …"                                                                  | `tick`                                                                                                                                                                                                      |
| "Choose the statement", sort items by country or person                                                  | `categorize`                                                                                                                                                                                                |
| "Choose the correct answers" (A. question, 1–3 options) or "choose the correct follow-up"                | `tick` with `groups`: the question as the label, its options as items                                                                                                                                       |
| "Read the situations and complete the responses with your own ideas" + "Let's see some possible answers" | `questions`, the possible answer as the model answer                                                                                                                                                        |
| "Let's role-play!" with cards in Google Slides                                                           | each card as `text` + `list` on its slide, the phrase box as a `list`, and a `role-play` block per role-play (cards copied word for word)                                                                   |
| Yes/No questions on the words in bold                                                                    | `yes-no`                                                                                                                                                                                                    |
| "Let's think!" with ideas to write, video questions                                                      | `questions` (model answers)                                                                                                                                                                                 |
| "Let's play a game!" (timed problem-solving cards)                                                       | `game`                                                                                                                                                                                                      |
| Pros and cons or comparison grid                                                                         | `table`                                                                                                                                                                                                     |
| "Match the halves" or "match with the correct use (1–5)" (answers drawn as lines)                        | the right column as a `list` (it gets IPA), then `categorize` with the numbers `'1'`…`'9'` as categories                                                                                                    |
| "Match the words and phrases in bold with the definitions below" (text + definitions A–G, `part 1/3`…)   | each part: the text as `text` (`**bold**`), the definitions as a `list` (same list on every part, so one IPA entry), then `categorize` with the letters as categories and that part's bold phrases as items |
| "Look at the photos …" with several photos and questions, then "Look at the ideas in the boxes"          | the photos as `image` blocks on both slides, the ideas as a `list`, the questions (or the task) as `speak` prompts                                                                                          |
| "Translate the questions into your first language, then ask an AI app" (no answers)                      | the questions as a `list` only                                                                                                                                                                              |
| Survey or ranking with no right answer ("put in order", "choose the answer that is true for you")        | the options as a `list` and the question as a `speak` prompt                                                                                                                                                |

A video timestamp (`00:36`) is a clock time to the IPA test: write it as one word, `00:36` → /ˌzɪroʊˌθərɾiˈsɪks/.

Times and a.m./p.m. ("8:30 p.m.") are fine in lines: the IPA test accepts any IPA for a clock time, and `a.m`/`p.m`
are in `EXTRA_WORDS`.

## Answers

When an answer key gives a contraction (`'ll take`, `'re going to move`), write the full form first and the
contraction second (`[will take|'ll take]`): the gap's IPA and read-aloud use the first answer, and `'ll` alone is no word.

Answers usually appear only on the "Let's check the answers" slide, sometimes only as ticks, colours or underlines.
Render that page (`pdftoppm -png -r 60 -f N -l N`) and look at it before writing `correct` / `answer`.

## Vocabulary

The words and phrases in bold in the reading text (or in the boxes of "Complete the gaps") are the lesson's
`vocabulary`; the example is their sentence in the text.

## Critical Reading Club decks

File names end in `(CRC)` (`10.12.2026_Office software (CRC).pdf`); the title drops it. Example: `office-software.ts`.

- The deck has no reading text of its own: page 2 links the article (`https://eslbrains.com/crcNNN`, behind a bot
  check, so it cannot be fetched). Ask the learner for the article itself (for Office software it was a BBC article,
  given as a web.archive.org link). Put it on the cover as a `link` block, labelled `Article: <its title> (<source>)`,
  under the `Critical Reading Club` text. The article's text is not copied (copyright): after the warm-up, a slide
  `The article in brief` gives a short summary in our own words (about a quarter of its length) with the same link.
- Warm-up with categories and "Let's see some possible answers": `questions`, one item per category.
- "Use the phrases in the box to say what you remember from the article" + "Let's see a possible answer": the
  phrases as a `list`, a `speak` prompt with the phrases as `targets`, and a `questions` item with the possible answer.
- Warm-up "Say what the article you read at home was about using the clues below" + "Let's check the answer": the
  clues as a `list`, a `speak` prompt with the clues as `targets`, and a `questions` item with the answer. Example:
  `video-calling.ts`.
- A word box beside discussion questions ("video call: videoconference; teleconference") is a `text` block after the
  `speak` prompts.
- Some article sites refuse some networks (CNN answered HTTP 451 to the fetcher and the browser pane until the learner
  changed network; then `curl` with a browser user agent got the page). Ask the learner to change network or paste the
  text before writing `The article in brief`; do not go through an archive copy of a page the site refused.
- "Look at the tasks again" links a Google Slides recap of the matched sentences: put them on that slide as a `list`.
- "Look at the tools and say which one in each pair you would prefer": one `speak` prompt per pair, `X OR Y`.

## Speaking Class decks

File names end in `(Speaking Class)` (`21.12.2026_Are we tired of smartphones (Speaking Class).pdf`); the title drops it
and keeps the deck's question mark. Example: `are-we-tired-of-smartphones.ts`.

- Section pages ("Let's talk!", "Let's think!", "Let's discuss!", "Homework") are not slides of their own: their title
  is the `heading` of the next slide. "Let's work with some vocabulary!" and the video intro stay `section` slides.
- "Guess which device each text is describing" after a bold-word matching: the same texts without bold as
  `questions`, the "possible answers" as the model answers.
- Warm-up "say how often you do them" with an `EXAMPLE` line and activities: the example as `text`, the activities as
  a `list`, one `speak` prompt with the activities as `targets`.
- Icons on a slide (smartphone / dumb phone) are one cropped page render (`pdftoppm -r 120 -x … -y … -W … -H …`),
  saved once and reused on every slide that shows them.
- Homework profiles: a `list`; its tasks A–C: `speak` prompts.
