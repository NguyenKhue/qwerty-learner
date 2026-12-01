// Usage: yarn lessons:build
// Writes a vocabulary set for every lesson (public/dicts/lesson-<id>.json and its extras) from src/lessons.
// Run it after editing a lesson's vocabulary; a test checks the files match.
import { LESSONS } from '../src/lessons'
import { lessonEntries, lessonExtras, lessonSetId } from '../src/utils/lessons/dict'
import { writeFileSync } from 'node:fs'

const write = (file: string, data: unknown) => writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)

for (const lesson of LESSONS) {
  const id = lessonSetId(lesson)
  write(`public/dicts/${id}.json`, lessonEntries(lesson))
  write(`public/dicts/${id}.extras.json`, lessonExtras(lesson))
  console.log(`Wrote ${lesson.vocabulary.length} words for ${lesson.title}.`)
}
