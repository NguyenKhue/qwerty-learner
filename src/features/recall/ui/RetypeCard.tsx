import KeyButton from './KeyButton'
import { Card } from '@/components/ui/card'
import { RETYPE_TIMES } from '@/features/recall/lib/session'

/**
 * After a miss: the right word shown faint, filled in as it is typed (a letter that does not match turns red).
 * It has no text field of its own: the run's one field lies over this card, invisible, so the keyboard (and a phone's
 * on-screen one) stays open from the answer to the retype.
 */
export default function RetypeCard({ word, input, retyped, onSkip }: { word: string; input: string; retyped: number; onSkip: () => void }) {
  const typed = input.toLowerCase()
  const chars = Array.from(word)
  return (
    <Card className="w-full px-[18px] pb-[18px] pt-4 sm:px-[18px] sm:pb-[18px] sm:pt-4">
      <div className="mb-2.5 flex items-center justify-between text-sm">
        <span>Type it correctly</span>
        <span className="inline-flex gap-1.5" aria-label={`${retyped} of ${RETYPE_TIMES} done`}>
          {Array.from({ length: RETYPE_TIMES }, (_, i) => (
            <i key={i} className={`h-[9px] w-[9px] rounded-full border-[1.5px] border-primary ${i < retyped ? 'bg-primary' : ''}`} />
          ))}
        </span>
      </div>
      <div className="border-b-2 border-primary/60 pb-2 pt-1.5 text-center text-[30px] font-semibold tracking-[.04em]" aria-hidden>
        {chars.map((char, i) => {
          const state = i >= typed.length ? 'todo' : typed[i] === char.toLowerCase() ? 'done' : 'bad'
          return (
            <span key={i} className={state === 'done' ? 'text-accent' : state === 'bad' ? 'text-destructive' : 'text-muted-foreground/40'}>
              {state === 'bad' ? typed[i] : char}
            </span>
          )
        })}
        {typed.length > chars.length && <span className="text-destructive">{typed.slice(chars.length)}</span>}
      </div>
      {/* Above the field that covers the card, so it can be clicked */}
      <div className="relative z-10 mt-2 flex justify-center text-sm text-muted-foreground">
        <KeyButton keyLabel="Esc" label="Skip" onClick={onSkip} />
      </div>
    </Card>
  )
}
