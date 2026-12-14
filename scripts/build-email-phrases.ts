// Usage: yarn email:build
// Writes the Email Phrases set (public/dicts/email-phrases.json and its extras) from src/resources/emailPhrases.ts.
// Run it after editing the phrases; a test checks the files match.
import { emailPhraseEntries, emailPhraseExtras } from '../src/features/email/lib/dict'
import { EMAIL_PHRASES, EMAIL_SITUATIONS } from '../src/resources/emailPhrases'
import { writeFileSync } from 'node:fs'

const write = (file: string, data: unknown) => writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)

write('public/dicts/email-phrases.json', emailPhraseEntries(EMAIL_PHRASES))
write('public/dicts/email-phrases.extras.json', emailPhraseExtras(EMAIL_PHRASES, EMAIL_SITUATIONS))
console.log(`Wrote ${EMAIL_PHRASES.length} email phrases.`)
