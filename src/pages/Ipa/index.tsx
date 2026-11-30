import { Panel } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/ui/page-header'
import { generateWordSoundSrc } from '@/hooks/usePronunciation'
import { IPA_GROUPS, IPA_SOUNDS, type IpaSound, exampleWord, parseExample } from '@/resources/ipa'
import { contrastForSymbol } from '@/resources/soundPairs'
import { type PlayerState, createIpaPlayer } from '@/utils/ipa/player'
import { cn } from '@/utils/ui'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import IconAlertTriangle from '~icons/tabler/alert-triangle'
import IconFilter from '~icons/tabler/filter'

const SOURCE = 'https://www.vocabulary.com/resources/ipa-pronunciation/'
const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background'

function usePlayer() {
  const [state, setState] = useState<PlayerState>({ playing: null, failed: new Set() })
  const player = useMemo(() => createIpaPlayer(setState), [])
  // Leaving the page stops whatever is playing
  useEffect(() => () => player.stop(), [player])
  return { state, player }
}

const wordKey = (word: string) => `word:${word}`

function SoundRow({
  sound,
  state,
  play,
  highlight = false,
}: {
  sound: IpaSound
  state: PlayerState
  play: (key: string, src: string) => void
  highlight?: boolean
}) {
  const playing = state.playing === sound.symbol
  const failed = state.failed.has(sound.symbol)
  const contrastId = contrastForSymbol(sound.symbol)
  return (
    <li
      data-sound={sound.symbol}
      className={cn(
        'flex gap-4 border-t border-border py-3 transition-colors duration-base first:border-t-0',
        highlight && '-mx-2 rounded-lg bg-primary/10 px-2',
      )}
    >
      <button
        type="button"
        onClick={() => play(sound.symbol, sound.audio)}
        aria-label={`Play /${sound.symbol}/`}
        className={cn(
          'flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border bg-card transition-colors duration-fast hover:bg-muted',
          sound.symbol.length > 1 ? 'text-xl' : 'text-2xl',
          playing ? 'border-2 border-primary text-primary' : 'border-border text-foreground',
          focusRing,
        )}
      >
        {sound.symbol}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {sound.examples.map((example) => {
            const word = exampleWord(example)
            const wordPlaying = state.playing === wordKey(word)
            return (
              <button
                key={example}
                type="button"
                onClick={() => play(wordKey(word), generateWordSoundSrc(word, 'us'))}
                aria-label={`Play ${word}`}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-sm transition-colors duration-fast',
                  wordPlaying ? 'bg-primary/10 text-primary' : 'bg-muted text-foreground hover:bg-muted/70',
                  focusRing,
                )}
              >
                {parseExample(example).map((part, i) =>
                  part.mark ? (
                    <span key={i} className="font-semibold text-primary">
                      {part.text}
                    </span>
                  ) : (
                    // Plain letters recede so the marked ones stand out: the foreground and primary hues are close in light mode
                    <span key={i} className={wordPlaying ? undefined : 'text-muted-foreground'}>
                      {part.text}
                    </span>
                  ),
                )}
              </button>
            )
          })}
          {sound.hard ? (
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
              Khó
            </span>
          ) : null}
          {contrastId ? (
            <Link
              to={`/ipa/pairs?contrast=${encodeURIComponent(contrastId)}`}
              className={cn('text-sm text-primary underline-offset-2 hover:underline', focusRing)}
            >
              Practice
            </Link>
          ) : null}
        </div>
        <p lang="vi" className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {sound.tip}
        </p>
        {failed ? (
          <p role="status" className="mt-1 flex items-center gap-1.5 text-sm text-destructive">
            <IconAlertTriangle className="h-4 w-4" aria-hidden />
            Couldn&apos;t load this sound
          </p>
        ) : null}
      </div>
    </li>
  )
}

export default function IpaPage() {
  const { state, player } = usePlayer()
  const [hardOnly, setHardOnly] = useState(false)
  // /ipa?sound=tʃ, from a tapped phonetic: scroll to that row and mark it for a moment
  const [params] = useSearchParams()
  const linked = params.get('sound')
  const [highlighted, setHighlighted] = useState(linked)
  const listRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!linked) return
    setHighlighted(linked)
    const row = [...(listRef.current?.querySelectorAll<HTMLElement>('[data-sound]') ?? [])].find((el) => el.dataset.sound === linked)
    row?.scrollIntoView({ block: 'center' })
    const timer = window.setTimeout(() => setHighlighted(null), 2500)
    return () => window.clearTimeout(timer)
  }, [linked])
  const groups = IPA_GROUPS.map((group) => ({
    ...group,
    total: IPA_SOUNDS.filter((s) => s.group === group.id).length,
    sounds: IPA_SOUNDS.filter((s) => s.group === group.id && (!hardOnly || s.hard)),
  })).filter((group) => group.sounds.length > 0)

  return (
    <div ref={listRef} className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
      <PageHeader
        title="IPA chart"
        subtitle="The sounds of American English. Tap a symbol to hear it."
        actions={
          <>
            <Button variant={hardOnly ? 'default' : 'outline'} aria-pressed={hardOnly} onClick={() => setHardOnly((v) => !v)}>
              <IconFilter className="h-4 w-4" aria-hidden />
              Hard for Vietnamese speakers
            </Button>
            <Button asChild variant="outline">
              <Link to="/ipa/pairs">Practice pairs</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/ipa/read">Read words</Link>
            </Button>
          </>
        }
      />
      {groups.map((group) => (
        <Panel key={group.id}>
          <h2 className="text-heading mb-1 text-foreground">
            {group.label}{' '}
            <span className="text-sm font-normal text-muted-foreground">
              {hardOnly ? `${group.sounds.length} of ${group.total}` : group.total}
            </span>
          </h2>
          <ul>
            {group.sounds.map((sound) => (
              <SoundRow key={sound.symbol} sound={sound} state={state} play={player.play} highlight={highlighted === sound.symbol} />
            ))}
          </ul>
        </Panel>
      ))}
      <p className="text-xs text-muted-foreground">
        Sound recordings:{' '}
        <a href={SOURCE} target="_blank" rel="noreferrer" className={cn('underline underline-offset-2 hover:text-foreground', focusRing)}>
          vocabulary.com
        </a>
      </p>
    </div>
  )
}
