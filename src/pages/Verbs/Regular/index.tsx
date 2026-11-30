import { Panel } from '@/components/ModePage'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/ui/page-header'
import { generateWordSoundSrc } from '@/hooks/usePronunciation'
import { type PlayerState, createIpaPlayer } from '@/utils/ipa/player'
import { cn } from '@/utils/ui'
import { ED_SOUNDS, type EdSound, RULE_TIPS, SOUND_TIPS, type SpellingRule } from '@/utils/verbs/regular'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background'

const RULES: { rule: SpellingRule; title: string; examples: [string, string][] }[] = [
  {
    rule: 'ed',
    title: 'Add -ed',
    examples: [
      ['walk', 'walked'],
      ['snow', 'snowed'],
      ['fix', 'fixed'],
    ],
  },
  {
    rule: 'e-d',
    title: 'Ends in -e: add -d',
    examples: [
      ['bake', 'baked'],
      ['arrive', 'arrived'],
    ],
  },
  {
    rule: 'y-ied',
    title: 'Consonant + y: -ied',
    examples: [
      ['carry', 'carried'],
      ['study', 'studied'],
    ],
  },
  {
    rule: 'double',
    title: 'Double the last consonant',
    examples: [
      ['stop', 'stopped'],
      ['admit', 'admitted'],
      ['prefer', 'preferred'],
    ],
  },
]

const SOUND_EXAMPLES: Record<EdSound, string[]> = {
  t: ['watched', 'laughed'],
  d: ['played', 'opened'],
  ɪd: ['wanted', 'needed'],
}

export default function RegularVerbsPage() {
  const [state, setState] = useState<PlayerState>({ playing: null, failed: new Set() })
  const player = useMemo(() => createIpaPlayer(setState), [])
  useEffect(() => () => player.stop(), [player])

  const wordButton = (word: string) => (
    <button
      key={word}
      type="button"
      onClick={() => player.play(word, generateWordSoundSrc(word, 'us'))}
      aria-label={`Play ${word}`}
      className={cn(
        'rounded-lg px-2.5 py-1 text-sm transition-colors duration-fast',
        state.playing === word ? 'bg-primary/10 text-primary' : 'bg-muted text-foreground hover:bg-muted/70',
        state.failed.has(word) && 'text-destructive',
        focusRing,
      )}
    >
      {word}
    </button>
  )

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
      <PageHeader
        title="Regular verbs"
        subtitle="How to spell and say the past form. Tap a word to hear it."
        actions={
          <>
            <Button asChild>
              <Link to="/verbs/regular/practice">Practice</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/verbs">Irregular verbs</Link>
            </Button>
          </>
        }
      />
      <Panel>
        <h2 className="text-heading mb-1 text-foreground">Spelling</h2>
        <ul>
          {RULES.map(({ rule, title, examples }) => (
            <li key={rule} className="border-t border-border py-3 first:border-t-0">
              <p className="font-medium text-foreground">{title}</p>
              <p lang="vi" className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {RULE_TIPS[rule]}
              </p>
              <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
                {examples.map(([base, past]) => (
                  <span key={base} className="flex items-center gap-1.5">
                    {base} → {wordButton(past)}
                  </span>
                ))}
              </p>
            </li>
          ))}
          <li className="border-t border-border py-3">
            <p className="font-medium text-foreground">American English</p>
            <p lang="vi" className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Không gấp đôi chữ l ở âm tiết cuối không nhấn: travel → traveled, cancel → canceled (Anh–Anh viết travelled).
            </p>
          </li>
        </ul>
      </Panel>
      <Panel>
        <h2 className="text-heading mb-1 text-foreground">Pronouncing -ed</h2>
        <ul>
          {ED_SOUNDS.map((sound) => (
            <li key={sound} className="flex gap-4 border-t border-border py-3 first:border-t-0">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-border text-xl">/{sound}/</span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap gap-1.5">{SOUND_EXAMPLES[sound].map(wordButton)}</div>
                <p lang="vi" className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {SOUND_TIPS[sound]}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
