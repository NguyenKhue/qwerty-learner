// Usage: yarn grammar:ipa <topic id> [--force]
// Drafts src/grammar/topics/<id>.ipa.ts: one American IPA line per example line of the topic, like yarn lessons:ipa.
// It is a draft: read every line and fix what depends on meaning (see "IPA" in docs/lessons.md), then run the tests.
import { TOPICS } from '../src/grammar'
import { topicLines } from '../src/utils/grammar/ipa'
import { draftLine } from '../src/utils/ipa/draft'
import type { IpaDict } from '../src/utils/lessons/ipa'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const [id, flag] = process.argv.slice(2)
const topic = TOPICS.find((item) => item.id === id)
if (!topic) {
  console.error(`Usage: yarn grammar:ipa <topic id> [--force]\nTopics: ${TOPICS.map((item) => item.id).join(', ')}`)
  process.exit(1)
}
const outFile = resolve('src/grammar/topics', `${topic.id}.ipa.ts`)
if (existsSync(outFile) && flag !== '--force') {
  console.error(`${outFile} exists; pass --force to overwrite it`)
  process.exit(1)
}

const dict = JSON.parse(readFileSync(resolve('public/data/cmudict-ipa.json'), 'utf8')) as IpaDict
const entries = topicLines(topic).map((line) => `  ${JSON.stringify(line)}: ${JSON.stringify(draftLine(line, dict))},`)
writeFileSync(
  outFile,
  `// American IPA (connected speech) for every example line of the grammar topic "${topic.id}", keyed by the exact line.
// Drafted by \`yarn grammar:ipa ${topic.id}\`, then read and corrected by hand; checked by src/grammar/ipa.test.ts.
export const ipa: Record<string, string> = {
${entries.join('\n')}
}
`,
)
console.log(`Wrote ${entries.length} lines to ${outFile}`)
