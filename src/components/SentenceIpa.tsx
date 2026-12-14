import IpaPhonetic from '@/components/IpaPhonetic'
import { sentenceIpa } from '@/utils/dictation/ipa'
import type { IpaDict } from '@/utils/lessons/ipa'
import { cn } from '@/utils/ui'
import { Fragment, useMemo } from 'react'

/**
 * Any sentence's American IPA, drafted from CMUdict, on its own line: for text no IPA file covers (dictation, the AI's
 * corrections). Its sounds can be tapped; a word CMUdict lacks stays as written, in italics.
 */
export default function SentenceIpa({ sentence, dict, className }: { sentence: string; dict: IpaDict; className?: string }) {
  const segments = useMemo(() => sentenceIpa(sentence, dict), [sentence, dict])
  if (segments.length === 0) return null
  return (
    <span className={cn('mt-0.5 block text-[0.85em] font-normal text-muted-foreground', className)}>
      /
      {segments.map((segment, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          {segment.kind === 'ipa' ? (
            <IpaPhonetic phonetic={segment.phonetic} words={segment.words} />
          ) : (
            <span className="italic" title="Not in the pronunciation dictionary">
              {segment.text}
            </span>
          )}
        </Fragment>
      ))}
      /
    </span>
  )
}
