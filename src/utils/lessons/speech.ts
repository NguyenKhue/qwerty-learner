import { GAP, NUMBERING } from './ipa'

/** A lesson line as it is read aloud: numbering and bold marks dropped, each gap filled with its first answer. */
export function spokenLine(line: string): string {
  return line.replace(NUMBERING, '').replace(GAP, '$1').replace(/\*\*/g, '').trim()
}
