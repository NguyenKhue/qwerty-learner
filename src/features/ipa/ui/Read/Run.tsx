import { ModeFrame } from '@/components/ModePage'
import ScrollCenter from '@/components/ScrollCenter'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Keycap } from '@/components/ui/keycap'
import { createIpaPlayer } from '@/utils/ipa/player'
import { check, createReadSession, currentReadItem, isReadSessionDone, nextRead, reveal } from '@/utils/readIpa/session'
import type { IpaDict, ReadItem, ReadSession } from '@/utils/readIpa/session'
import { generateWordSoundSrc } from '@/utils/sounds/pronunciation'
import { type FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import IconVolume from '~icons/tabler/volume'

type Props = {
  items: ReadItem[]
  dict: IpaDict
  onFinish: (session: ReadSession) => void
  onExit: () => void
}

export default function ReadRun({ items, dict, onFinish, onExit }: Props) {
  const [session, setSession] = useState(() => createReadSession(items))
  // The guards read this ref (updated synchronously) so a fast double Enter cannot check twice
  const sessionRef = useRef(session)
  const update = useCallback((nextSession: ReadSession) => {
    sessionRef.current = nextSession
    setSession(nextSession)
  }, [])

  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const player = useMemo(() => createIpaPlayer(() => undefined), [])
  // Leaving the screen stops whatever is playing
  useEffect(() => () => player.stop(), [player])

  const checked = session.checked

  // Each checked answer plays its word once
  useEffect(() => {
    if (!checked) return
    const word = checked.item.word.name
    player.play(word, generateWordSoundSrc(word, 'us'))
  }, [checked, player])

  // A new question starts with an empty input, ready to type
  useEffect(() => {
    setValue('')
    inputRef.current?.focus()
  }, [session.index])

  const onSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const current = sessionRef.current
      if (current.checked !== null) {
        const after = nextRead(current)
        if (after === current) return
        update(after)
        if (isReadSessionDone(after)) onFinish(after)
        return
      }
      const after = check(current, value, dict)
      if (after === current) return
      update(after)
    },
    [dict, onFinish, update, value],
  )

  const onReveal = useCallback(() => {
    const after = reveal(sessionRef.current)
    if (after === sessionRef.current) return
    update(after)
    inputRef.current?.focus()
  }, [update])

  const playWord = useCallback(() => {
    const current = currentReadItem(sessionRef.current)
    if (!current) return
    player.play(current.word.name, generateWordSoundSrc(current.word.name, 'us'))
  }, [player])

  const item = currentReadItem(session)
  if (!item) return null

  const answered = checked !== null
  const correctSoFar = session.results.filter((result) => result.correct).length
  const progress = session.items.length > 0 ? (session.index + 1) / session.items.length : 0
  const isLast = session.index + 1 === session.items.length
  const name = item.word.name
  const meaning = item.word.trans.join('; ')

  return (
    <ModeFrame>
      <ScrollCenter className="max-w-3xl gap-8">
        <div className="flex w-full flex-col gap-3">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span className="num">
              {session.index + 1} / {session.items.length} · {correctSoFar} correct
            </span>
            <Button size="sm" variant="outline" className="h-11" onClick={onExit}>
              Exit
            </Button>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full origin-left rounded-full bg-primary transition-transform duration-enter ease-out"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>

        <Card className="flex min-h-[10rem] w-full flex-col items-center justify-center gap-6 rounded-2xl p-6 text-center shadow-2 sm:p-8">
          <p className="text-4xl font-semibold tracking-tight">/{item.ipa}/</p>

          <form className="flex w-full max-w-sm flex-col items-center gap-3" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              readOnly={answered}
              autoFocus
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Type the word"
              className="h-12 w-full rounded-lg border border-border bg-card px-4 text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />

            {checked === null ? (
              <Button type="button" variant="ghost" className="h-11" onClick={onReveal}>
                Show answer
              </Button>
            ) : (
              <div className="flex flex-col items-center gap-2">
                {checked.correct ? (
                  <p className="text-sm font-medium text-accent">Correct</p>
                ) : (
                  <>
                    <p className="text-sm font-medium text-destructive">It was</p>
                    {checked.typed !== '' && (
                      <p className="text-sm text-muted-foreground">
                        You typed <span className="line-through">{checked.typed}</span>
                      </p>
                    )}
                  </>
                )}
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-semibold">{name}</span>
                  <Button type="button" variant="ghost" size="icon" className="h-11 w-11" aria-label={`Play ${name}`} onClick={playWord}>
                    <IconVolume className="h-5 w-5" aria-hidden />
                  </Button>
                </div>
                <p lang="vi" className="text-muted-foreground">
                  {meaning}
                </p>
              </div>
            )}

            {answered && (
              <Button type="submit" className="h-12 px-6 text-base shadow-2">
                {isLast ? 'Finish' : 'Next'}
                <Keycap className="hidden text-foreground md:inline-flex">Enter</Keycap>
              </Button>
            )}
          </form>
        </Card>

        <p className="sr-only" aria-live="polite">
          {checked === null ? 'Type the word that matches this pronunciation' : checked.correct ? 'Correct' : `Wrong. It was ${name}`}
        </p>
      </ScrollCenter>
    </ModeFrame>
  )
}
