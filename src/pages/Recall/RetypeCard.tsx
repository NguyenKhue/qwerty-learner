import { Card } from '@/components/ui/card'
import { Keycap } from '@/components/ui/keycap'
import { RETYPE_TIMES } from '@/utils/recall/session'
import { useEffect, useRef } from 'react'

/**
 * After a miss: the right word shown faint, filled in as it is typed (a letter that does not match turns red).
 * The real text field lies over the ghost, invisible, so the keyboard (and a phone's on-screen one) keeps working.
 */
export default function RetypeCard({
  word,
  input,
  retyped,
  onInput,
  onSkip,
}: {
  word: string
  input: string
  retyped: number
  onInput: (value: string) => void
  onSkip: () => void
}) {
  const field = useRef<HTMLInputElement>(null)
  useEffect(() => field.current?.focus(), [retyped])

  const typed = input.toLowerCase()
  const chars = Array.from(word)
  return (
    <Card className="mt-[22px] w-full px-[18px] pb-[18px] pt-4 sm:px-[18px] sm:pb-[18px] sm:pt-4">
      <div className="mb-2.5 flex items-center justify-between text-sm">
        <span id="retype-label">Type it correctly</span>
        <span className="inline-flex gap-1.5" aria-label={`${retyped} of ${RETYPE_TIMES} done`}>
          {Array.from({ length: RETYPE_TIMES }, (_, i) => (
            <i key={i} className={`h-[9px] w-[9px] rounded-full border-[1.5px] border-primary ${i < retyped ? 'bg-primary' : ''}`} />
          ))}
        </span>
      </div>
      <div className="relative border-b-2 border-primary/60 pb-2 pt-1.5 text-center text-[30px] font-semibold tracking-[.04em]">
        <span aria-hidden>
          {chars.map((char, i) => {
            const state = i >= typed.length ? 'todo' : typed[i] === char.toLowerCase() ? 'done' : 'bad'
            return (
              <span
                key={i}
                className={state === 'done' ? 'text-accent' : state === 'bad' ? 'text-destructive' : 'text-muted-foreground/40'}
              >
                {state === 'bad' ? typed[i] : char}
              </span>
            )
          })}
          {typed.length > chars.length && <span className="text-destructive">{typed.slice(chars.length)}</span>}
        </span>
        <input
          ref={field}
          autoFocus
          value={input}
          onChange={(e) => onInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault()
              onSkip()
            }
          }}
          aria-labelledby="retype-label"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          className="absolute inset-0 h-full w-full cursor-text bg-transparent text-transparent caret-transparent outline-none"
        />
      </div>
      <div className="mt-3 flex justify-center gap-5 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Keycap>Esc</Keycap> Skip
        </span>
      </div>
    </Card>
  )
}
