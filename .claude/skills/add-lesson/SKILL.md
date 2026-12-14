---
name: add-lesson
description: Use when the learner gives the material of an English class or study session (a PDF, slide deck, Google Slides or Docs link, .docx, web article, or photos of a worksheet) and wants it as a lesson in qwerty-learner, or asks to add, rebuild or fix a lesson page under /lessons; e.g. "thêm bài học từ PDF này", "làm bài từ buổi học hôm nay", "đưa tài liệu này lên web".
---

# Add a lesson

A lesson is typed data (`src/lessons/<collection slug>/<id>.ts`) that the `/lessons/<id>` page renders as slides of
shared blocks, with a vocabulary set, American IPA under every line and recordable speaking prompts. The material can
come from any source; each source is a **collection**.

## Before you start

1. Read `docs/lessons.md`: the routine (steps 1–8), the block kinds, the IPA rules. It is the single source of truth;
   this skill only adds what needs judgment.
2. Read `src/lessons/types.ts` for the exact block shapes.
3. Find the collection: if `sources/<collection slug>.md` exists in this skill's folder, read it. If the material is
   from a new source, ask the learner for the collection name (where it comes from: a course, a teacher, a book),
   then write `sources/<slug>.md` while you work, in the shape of `sources/esl-brains.md`: what the material looks
   like, how its parts map to blocks, where its answers are, where its vocabulary is.
4. Ask for anything the material only links to (a worksheet, the answers, a video) before guessing it.

## Reading the material

| Material              | How                                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------------------- |
| PDF                   | `pdftotext -layout`, `pdfinfo -url` for links, `pdfimages` for pictures, `pdftoppm -png -r 60` to look at a page |
| Google Slides / Docs  | ask the learner to download it as PDF, then as a PDF                                                             |
| `.docx`               | `pandoc <file>.docx -t markdown`; pictures: `pandoc --extract-media`                                             |
| Web article           | the `obsidian:defuddle` skill (or fetch the page) for clean text; keep the URL as a `link` block                 |
| Photos or screenshots | read them as images; write the text out exactly, then check it against the photo again                           |

Copy files into `.tmp-docs/` (git-ignored). Never commit the material itself.

## Turning it into slides

- Keep the material's order and wording exactly: the IPA map and its test key on the exact line text.
- Material that is not slides (a worksheet, an article, a chapter) becomes slides too: a cover slide, then one slide
  per section or exercise, `part: '1/2'` when one exercise needs two slides.
- Pick the block by what the learner does, not by how it looks:

| The learner…                             | Block                                                                          |
| ---------------------------------------- | ------------------------------------------------------------------------------ |
| reads                                    | `text` (`**bold**` kept)                                                       |
| fills blanks                             | `gap-text` (`bank` for a word box, `firstLetters` for hints)                   |
| picks the true ones                      | `tick`                                                                         |
| sorts items into groups                  | `categorize`                                                                   |
| answers yes or no                        | `yes-no`                                                                       |
| writes an answer that has a model answer | `questions`                                                                    |
| answers aloud                            | `speak` (ids stable once the lesson is used: they key saved recordings)        |
| does a role-play with a partner          | `role-play` (the AI plays the other card; see `docs/lessons.md` → "Role-play") |
| discusses a grid                         | `table`                                                                        |
| watches                                  | `video` (YouTube id)                                                           |
| opens another document                   | `link`                                                                         |

- An exercise that fits no block: use the nearest block and tell the learner. A new block kind is a code change
  (types, a block component in `src/features/lessons/ui/blocks`, `lessonLines` in `src/utils/lessons/ipa.ts`, progress); ask before making one.
- Answers: take them from the material's answer key, never invent them. When the material has no answers, say so;
  use `questions` or `speak` (self-checked) rather than a `gap-text` or `tick` with guessed answers.
- `vocabulary`: the words and phrases the material teaches, each with a short Vietnamese meaning and an example
  sentence copied from the material.

## Checks that need judgment

- **IPA** (`yarn lessons:ipa <id>`): the draft is wrong wherever meaning decides the sound. Read every line; fix
  what `docs/lessons.md` → "IPA" lists, proper names (add them to `EXTRA_WORDS`), numbers and letter names. The test
  catches a wrong word, not a wrong reading of the right word.
- **Pictures**: only ones the exercise needs, in `public/lesson-media/<collection slug>/<id>/`, small PNGs, with
  `alt` text.
- **Done** means: `yarn test` passes, the page opens, and you did every exercise once in the browser (Check shows the
  right answers, IPA switch on and off, a gap text's IPA only after Check).

## Common mistakes

| Mistake                                                            | Fix                                                                      |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| Footer, page numbers or slide-template text copied into the lesson | leave them out; note them in the source file                             |
| Answer-key slides kept as slides                                   | their answers go into the exercise; the slide is dropped                 |
| Text "tidied" (quotes, spelling)                                   | keep the material's words; only `’` may become `'`                       |
| Lesson not in `LESSONS` (`src/lessons/index.ts`)                   | register it, then run `yarn lessons:build`                               |
| Pictures under `public/lessons/`                                   | `public/lesson-media/` (the other hides the `/lessons` page)             |
| New source but no `sources/<slug>.md`                              | write it before finishing, so the next lesson from that source is faster |
