import Recorder from './Recorder'
import { Paragraphs } from './TextBlock'
import type { BlockProps } from './index'
import { IpaLine } from '@/components/LessonIpa'
import { SpeakLine } from '@/components/SpeakLine'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/ui'
import { useEffect, useState } from 'react'

function clock(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const rest = seconds % 60
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

export default function GameBlock({ block, lesson }: BlockProps<'game'>) {
  const [left, setLeft] = useState(block.seconds)
  const [card, setCard] = useState(0)
  const [running, setRunning] = useState(false)
  const [die, setDie] = useState<number | null>(null)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(id)
  }, [running])

  useEffect(() => {
    if (left === 0) setRunning(false)
  }, [left])

  return (
    <div className="flex flex-col gap-4">
      <Paragraphs text={block.rules} />
      <div className="flex flex-col gap-1.5">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Example</p>
        <ol className="flex flex-col gap-1.5 text-sm leading-relaxed text-foreground sm:text-base">
          {block.example.map((line, index) => (
            <li key={index}>
              {line}
              <SpeakLine text={line} />
              <IpaLine text={line} />
            </li>
          ))}
        </ol>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {block.cards.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setCard(index)}
            aria-pressed={card === index}
            className={cn(
              'rounded-lg border p-3 text-left transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              card === index ? 'border-primary bg-primary/5' : 'border-border bg-muted/20 hover:bg-muted/40',
            )}
          >
            <h3 className="text-sm font-semibold text-foreground">
              {item.title}
              <IpaLine text={item.title} plain />
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {item.text}
              <IpaLine text={item.text} plain />
            </p>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-muted/20 p-3">
        <span className="font-mono text-2xl font-semibold tabular-nums text-foreground" role="timer" aria-label={`${clock(left)} left`}>
          {clock(left)}
        </span>
        <Button size="sm" onClick={() => setRunning(true)} disabled={running || left === 0}>
          Start
        </Button>
        <Button size="sm" variant="outline" onClick={() => setRunning(false)} disabled={!running}>
          Pause
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setRunning(false)
            setLeft(block.seconds)
          }}
        >
          Reset
        </Button>
        <Button size="sm" variant="outline" onClick={() => setDie(1 + Math.floor(Math.random() * 6))}>
          Roll the die
        </Button>
        {die !== null ? (
          <p role="status" className="text-sm text-muted-foreground">
            You rolled <span className="font-semibold text-foreground">{die}</span> —{' '}
            <span className={die >= 4 ? 'font-medium text-accent' : 'font-medium text-destructive'}>
              {die >= 4 ? 'positive' : 'negative'} scenario
            </span>
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">Play {block.cards[card].title} out loud as the player, then score it.</p>
        <Recorder
          key={card}
          lessonId={lesson.id}
          promptId={`game-${card + 1}`}
          prompt={`${block.cards[card].text} Talk through the steps you take to reach the goal.`}
          targets={lesson.vocabulary.map((word) => word.text)}
        />
      </div>
    </div>
  )
}
