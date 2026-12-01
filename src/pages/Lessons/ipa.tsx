import IpaPhonetic from '@/components/IpaPhonetic'
import { cn } from '@/utils/ui'
import { createContext, useContext } from 'react'

type LessonIpa = { show: boolean; ipa: Record<string, string> }

export const LessonIpaContext = createContext<LessonIpa>({ show: false, ipa: {} })

/**
 * The American IPA of one source line, on its own line under it, while the lesson's IPA switch is on. Its sounds can
 * be tapped to hear them; `plain` gives text only, for places that are buttons themselves.
 */
export function IpaLine({ text, plain = false, className }: { text: string; plain?: boolean; className?: string }) {
  const { show, ipa } = useContext(LessonIpaContext)
  const line = ipa[text.trim()]
  if (!show || !line) return null
  const classes = cn('mt-0.5 block text-[0.85em] font-normal normal-case tracking-normal text-muted-foreground', className)
  if (plain) return <span className={classes}>/{line}/</span>
  return (
    <span className={classes}>
      /<IpaPhonetic phonetic={line} />/
    </span>
  )
}

/** The IPA lines of a text that may hold several lines, one per non-empty line. */
export function IpaLines({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text
        .split('\n')
        .filter((line) => line.trim() !== '')
        .map((line, index) => (
          <IpaLine key={index} text={line} className={className} />
        ))}
    </>
  )
}
