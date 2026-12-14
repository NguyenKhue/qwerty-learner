// Usage: yarn verbs:build
// Writes the Irregular Verbs set (public/dicts/irregular-verbs.json and its extras) from src/resources/irregularVerbs.ts,
// with American IPA from public/data/cmudict-ipa.json. Run it after editing the verbs; a test checks the files match.
import { irregularVerbEntries, irregularVerbExtras } from '../src/features/verbs/lib/dict'
import { IRREGULAR_VERBS } from '../src/resources/irregularVerbs'
import { readFileSync, writeFileSync } from 'node:fs'

const ipa = JSON.parse(readFileSync('public/data/cmudict-ipa.json', 'utf8')) as Record<string, string[]>
const write = (file: string, data: unknown) => writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)

write('public/dicts/irregular-verbs.json', irregularVerbEntries(IRREGULAR_VERBS, ipa))
write('public/dicts/irregular-verbs.extras.json', irregularVerbExtras(IRREGULAR_VERBS))
console.log(`Wrote ${IRREGULAR_VERBS.length} irregular verbs.`)
