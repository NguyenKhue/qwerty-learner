import { IpaLine } from '@/components/LessonIpa'
import type { Example, GrammarTopic } from '@/grammar/types'
import { cn } from '@/utils/ui'
import IconVolume from '~icons/tabler/volume'

type PlayProps = { onPlay: (sentence: string) => void; playing: string | null }

/** One English sentence with its Vietnamese meaning, a play button and the IPA line while the switch is on. */
export function ExampleLine({ example, onPlay, playing }: { example: Example } & PlayProps) {
  const isPlaying = playing === example.en
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground">{example.en}</p>
          <IpaLine text={example.en} />
        </div>
        <button
          type="button"
          onClick={() => onPlay(example.en)}
          aria-label={`Play ${example.en}`}
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg hover:bg-muted',
            isPlaying ? 'text-primary' : 'text-muted-foreground',
          )}
        >
          <IconVolume className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <p lang="vi" className="text-sm text-muted-foreground">
        {example.vi}
      </p>
      {example.note ? (
        <p lang="vi" className="text-xs text-muted-foreground">
          {example.note}
        </p>
      ) : null}
    </div>
  )
}

export function Examples({ topic, onPlay, playing }: { topic: GrammarTopic } & PlayProps) {
  return (
    <section id="examples" className="flex scroll-mt-6 flex-col gap-4">
      <h2 className="text-heading font-semibold text-foreground">Examples</h2>
      <ul className="flex flex-col gap-3">
        {topic.examples.map((example, index) => (
          <li key={index} className="border-b border-border pb-3 last:border-0 last:pb-0">
            <ExampleLine example={example} onPlay={onPlay} playing={playing} />
          </li>
        ))}
      </ul>
    </section>
  )
}
