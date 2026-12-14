import { IPA_SOUNDS, exampleWord, parseExample } from '@/resources/ipa'
import { type PhoneticToken, splitPhonetic, tokenWords } from '@/utils/ipa/phoneticTokens'
import { type PlayerState, createIpaPlayer } from '@/utils/ipa/player'
import { generateWordSoundSrc } from '@/utils/sounds/pronunciation'
import { cn } from '@/utils/ui'
import { type MouseEvent, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useHref } from 'react-router-dom'
import IconAlertTriangle from '~icons/tabler/alert-triangle'
import IconExternalLink from '~icons/tabler/external-link'
import IconPlayerPlay from '~icons/tabler/player-play'
import IconVolume from '~icons/tabler/volume'

const SOUNDS = new Map(IPA_SOUNDS.map((sound) => [sound.symbol, sound]))
const POPOVER_WIDTH = 288
const EDGE = 8

// Buttons here never take focus on a click: a focused button would catch Space and Enter, which belong to
// typing and to the card hotkeys
const keepFocus = (e: MouseEvent) => e.preventDefault()

type Sound = Extract<PhoneticToken, { kind: 'sound' }>
/** A word of the line a phonetic transcribes: its text, its IPA as written, and a note on its recording. */
export type IpaWord = { text: string; ipa: string; note: string | null }

type Open = { index: number; token: Sound; anchor: DOMRect; word: IpaWord | null }

function Popover({
  open,
  state,
  play,
  popoverRef,
}: {
  open: Open
  state: PlayerState
  play: (key: string, src: string) => void
  popoverRef: React.RefObject<HTMLDivElement>
}) {
  const sound = SOUNDS.get(open.token.symbol)
  const chartHref = useHref(`/ipa?sound=${encodeURIComponent(open.token.symbol)}`)
  const [position, setPosition] = useState({ left: open.anchor.left, top: open.anchor.bottom + 6 })

  // Under the symbol, kept inside the viewport; above it when there is no room below
  useLayoutEffect(() => {
    const width = Math.min(POPOVER_WIDTH, window.innerWidth - 2 * EDGE)
    const left = Math.max(EDGE, Math.min(open.anchor.left + open.anchor.width / 2 - width / 2, window.innerWidth - width - EDGE))
    const height = popoverRef.current?.offsetHeight ?? 0
    const below = open.anchor.bottom + 6
    const top = below + height > window.innerHeight - EDGE ? Math.max(EDGE, open.anchor.top - 6 - height) : below
    setPosition({ left, top })
  }, [open, popoverRef])

  if (!sound) return null
  const failed = state.failed.has(sound.symbol)

  return createPortal(
    <div
      ref={popoverRef}
      // React passes events from a portal to the component's parents: a click here must not flip a card
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-label={`Sound /${sound.symbol}/`}
      style={{ left: position.left, top: position.top, width: Math.min(POPOVER_WIDTH, window.innerWidth - 2 * EDGE) }}
      className="fixed z-50 rounded-xl border border-border bg-card p-3 text-left text-card-foreground shadow-2"
    >
      {open.word ? (
        <div className="mb-2 border-b border-border pb-2">
          <div className="flex items-center gap-2">
            <span className="min-w-0 break-words text-base font-semibold text-foreground">{open.word.text}</span>
            <span className="min-w-0 break-words text-sm text-muted-foreground">/{open.word.ipa}/</span>
            <button
              type="button"
              onMouseDown={keepFocus}
              onClick={() => open.word && play(`word:${open.word.text}`, generateWordSoundSrc(open.word.text, 'us'))}
              aria-label={`Play the word ${open.word.text}`}
              className={cn(
                'ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg hover:bg-muted',
                state.playing === `word:${open.word.text}` ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              <IconPlayerPlay className="h-5 w-5" aria-hidden />
            </button>
          </div>
          {state.failed.has(`word:${open.word.text}`) ? (
            <p role="status" className="mt-1 flex items-center gap-1.5 text-sm text-destructive">
              <IconAlertTriangle className="h-4 w-4" aria-hidden />
              Couldn&apos;t load this word
            </p>
          ) : null}
          {open.word.note ? <p className="mt-1 text-xs text-muted-foreground">{open.word.note}</p> : null}
        </div>
      ) : null}
      <div className="flex items-center gap-2">
        <span className="text-2xl font-semibold text-foreground">/{sound.symbol}/</span>
        <button
          type="button"
          onMouseDown={keepFocus}
          onClick={() => play(sound.symbol, sound.audio)}
          aria-label={`Play /${sound.symbol}/ again`}
          className={cn(
            'flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted',
            state.playing === sound.symbol ? 'text-primary' : 'text-muted-foreground',
          )}
        >
          <IconVolume className="h-5 w-5" aria-hidden />
        </button>
        {sound.hard ? (
          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
            Khó
          </span>
        ) : null}
      </div>
      {open.token.note ? <p className="mt-1 text-xs text-muted-foreground">{open.token.note}</p> : null}
      {failed ? (
        <p role="status" className="mt-1 flex items-center gap-1.5 text-sm text-destructive">
          <IconAlertTriangle className="h-4 w-4" aria-hidden />
          Couldn&apos;t load this sound
        </p>
      ) : null}
      <p lang="vi" className="mt-1.5 text-sm leading-relaxed text-foreground">
        {sound.tip}
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {sound.examples.map((example) => {
          const word = exampleWord(example)
          return (
            <button
              key={example}
              type="button"
              onMouseDown={keepFocus}
              onClick={() => play(`word:${word}`, generateWordSoundSrc(word, 'us'))}
              aria-label={`Play ${word}`}
              className={cn(
                'rounded-lg px-2 py-0.5 text-sm',
                state.playing === `word:${word}` ? 'bg-primary/10 text-primary' : 'bg-muted hover:bg-muted/70',
              )}
            >
              {parseExample(example).map((part, i) => (
                <span key={i} className={part.mark ? 'font-semibold text-primary' : 'text-muted-foreground'}>
                  {part.text}
                </span>
              ))}
            </button>
          )
        })}
      </div>
      <a
        href={chartHref}
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-flex items-center gap-1 text-sm text-primary underline-offset-2 hover:underline"
      >
        Open in IPA chart
        <IconExternalLink className="h-3.5 w-3.5" aria-hidden />
      </a>
    </div>,
    document.body,
  )
}

/**
 * A phonetic whose sounds can be tapped: each one plays the IPA chart's recording and opens a popover with
 * its tip. The text itself is shown as the set has it; what is not a chart sound stays plain.
 */
export default function IpaPhonetic({
  phonetic,
  word,
  words,
  className,
}: {
  phonetic: string
  word?: string
  /** The words of the line, one per space-separated IPA word: the popover then offers the whole word's recording */
  words?: IpaWord[]
  className?: string
}) {
  const tokens = useMemo(() => splitPhonetic(phonetic, word), [phonetic, word])
  const wordIndexes = useMemo(() => tokenWords(phonetic, tokens), [phonetic, tokens])
  const [open, setOpen] = useState<Open | null>(null)
  const [state, setState] = useState<PlayerState>({ playing: null, failed: new Set() })
  const player = useMemo(() => createIpaPlayer(setState), [])
  const rootRef = useRef<HTMLSpanElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)

  useEffect(() => () => player.stop(), [player])
  // A new word closes the popover of the last one
  useEffect(() => setOpen(null), [phonetic])

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(null)
    // Any key closes it and still does its own job: the letter is typed, Space flips the card
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (popoverRef.current?.contains(target) || rootRef.current?.contains(target)) return
      close()
    }
    window.addEventListener('keydown', close, true)
    window.addEventListener('pointerdown', onPointerDown, true)
    window.addEventListener('resize', close)
    window.addEventListener('scroll', close, true)
    return () => {
      window.removeEventListener('keydown', close, true)
      window.removeEventListener('pointerdown', onPointerDown, true)
      window.removeEventListener('resize', close)
      window.removeEventListener('scroll', close, true)
    }
  }, [open])

  const onTap = (index: number, token: Sound, button: HTMLButtonElement) => {
    if (open?.index === index) {
      setOpen(null)
      return
    }
    setOpen({ index, token, anchor: button.getBoundingClientRect(), word: words?.[wordIndexes[index]] ?? null })
    const sound = SOUNDS.get(token.symbol)
    if (sound) player.play(sound.symbol, sound.audio)
  }

  return (
    <span ref={rootRef} className={className}>
      {tokens.map((token, index) =>
        token.kind === 'text' ? (
          <span key={index}>{token.text}</span>
        ) : (
          <button
            key={index}
            type="button"
            onMouseDown={keepFocus}
            onClick={(e) => onTap(index, token, e.currentTarget)}
            aria-label={`/${token.symbol}/`}
            aria-expanded={open?.index === index}
            className={cn(
              'rounded-sm border-b border-dotted border-muted-foreground/50 px-px transition-colors duration-fast',
              'hover:border-transparent hover:bg-primary/10 hover:text-primary',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              open?.index === index && 'border-transparent bg-primary/10 text-primary',
            )}
          >
            {token.text}
          </button>
        ),
      )}
      {open ? <Popover open={open} state={state} play={player.play} popoverRef={popoverRef} /> : null}
    </span>
  )
}
