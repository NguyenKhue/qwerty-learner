// Usage: yarn cmudict:build <path to cmudict.dict> [path to its LICENSE]
// Writes public/data/cmudict-ipa.json ({ word: [ipa, …] }) for the Read IPA drill, and copies CMUdict's licence
// next to it. Get the source from https://github.com/cmusphinx/cmudict (cmudict.dict, LICENSE); it is not committed.
import { arpabetToIpa, parseCmudictLine } from '../src/utils/ipa/arpabet'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

const [source, licence] = process.argv.slice(2)
if (!source) {
  console.error('Usage: yarn cmudict:build <path to cmudict.dict> [path to LICENSE]')
  process.exit(1)
}

const outDir = resolve('public/data')
// A Map, not an object: CMUdict has words like "constructor" that an object already has as properties
const dict = new Map<string, string[]>()
for (const line of readFileSync(source, 'utf8').split('\n')) {
  const entry = parseCmudictLine(line)
  // Only plain words: the drill asks for single words, and entries like "'bout" or "a.m." would never match one
  if (!entry || !/^[a-z]+(?:'[a-z]+)?$/.test(entry.word)) continue
  const ipa = arpabetToIpa(entry.phones)
  const list = dict.get(entry.word) ?? []
  if (!list.includes(ipa)) list.push(ipa)
  dict.set(entry.word, list)
}

mkdirSync(outDir, { recursive: true })
const outFile = join(outDir, 'cmudict-ipa.json')
writeFileSync(outFile, JSON.stringify(Object.fromEntries(dict)))
const licenceFile = licence ?? join(dirname(source), 'LICENSE')
copyFileSync(licenceFile, join(outDir, 'CMUDICT-LICENSE'))
console.log(`Wrote ${dict.size} words to ${outFile}`)
