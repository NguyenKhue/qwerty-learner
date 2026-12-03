import { spokenLine } from '@/utils/lessons/speech'
import { cn } from '@/utils/ui'
import { createContext, useContext } from 'react'
import IconVolume from '~icons/tabler/volume'

type LessonSpeech = { playing: string | null; play: (text: string) => void }

/** The lesson page's read-aloud player; without a provider (the grammar pages) no line gets a play button. */
export const LessonSpeechContext = createContext<LessonSpeech | null>(null)

/** A small play button that reads one source line aloud, set inline right after the line's text. */
export function SpeakLine({ text, label, className }: { text: string; label?: string; className?: string }) {
  const speech = useContext(LessonSpeechContext)
  const spoken = spokenLine(text)
  if (!speech || spoken === '') return null
  const isPlaying = speech.playing === spoken
  return (
    <button
      type="button"
      onClick={(event) => {
        // Inside a label, a click must not also toggle the label's checkbox or focus its field
        event.preventDefault()
        event.stopPropagation()
        speech.play(spoken)
      }}
      aria-label={label ?? `Play ${spoken}`}
      title="Read this line aloud"
      className={cn(
        'ml-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md align-middle text-base font-normal normal-case hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        isPlaying ? 'text-primary' : 'text-muted-foreground',
        className,
      )}
    >
      <IconVolume className="h-4 w-4" aria-hidden />
    </button>
  )
}

/** One play button per non-empty line of a text that may hold several lines. */
export function SpeakLines({ text, label }: { text: string; label?: string }) {
  return (
    <>
      {text
        .split('\n')
        .filter((line) => line.trim() !== '')
        .map((line, index) => (
          <SpeakLine key={index} text={line} label={label} />
        ))}
    </>
  )
}
