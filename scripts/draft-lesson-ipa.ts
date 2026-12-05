// Usage: yarn lessons:ipa <lesson id> [--force]
// Drafts src/lessons/<collection>/<id>.ipa.ts: one American IPA line per lesson line, from CMUdict, with the common weak
// forms and the flap t applied. It is a draft: read every line and fix what depends on meaning (read, live, that, have
// as a main verb, sentence stress), then run the lesson IPA test. Words CMUdict lacks come out as ??word.
import { LESSONS, collectionSlug } from '../src/lessons'
import { draftLine } from '../src/utils/ipa/draft'
import { type IpaDict, lessonLines } from '../src/utils/lessons/ipa'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const [id, flag] = process.argv.slice(2)
const lesson = LESSONS.find((item) => item.id === id)
if (!lesson) {
  console.error(`Usage: yarn lessons:ipa <lesson id> [--force]\nLessons: ${LESSONS.map((item) => item.id).join(', ')}`)
  process.exit(1)
}
const outFile = resolve('src/lessons', collectionSlug(lesson.collection), `${lesson.id}.ipa.ts`)
if (existsSync(outFile) && flag !== '--force') {
  console.error(`${outFile} exists; pass --force to overwrite it`)
  process.exit(1)
}

const dict = JSON.parse(readFileSync(resolve('public/data/cmudict-ipa.json'), 'utf8')) as IpaDict

const entries = lessonLines(lesson).map((line) => `  ${JSON.stringify(line)}: ${JSON.stringify(draftLine(line, dict))},`)
writeFileSync(
  outFile,
  `// American IPA (connected speech) for every line of "${lesson.title}", keyed by the exact source line.
// Drafted by \`yarn lessons:ipa ${lesson.id}\`, then read and corrected by hand; checked by src/lessons/ipa.test.ts.
export const ipa: Record<string, string> = {
${entries.join('\n')}
}
`,
)
console.log(`Wrote ${entries.length} lines to ${outFile}`)
