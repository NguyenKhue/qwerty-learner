import { Examples } from './Examples'
import { Mistakes } from './Mistakes'
import { References } from './References'
import { Theory } from './Theory'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/ui/page-header'
import { GROUPS, entryById, neighbours, topicById } from '@/grammar'
import type { GrammarTopic, SyllabusEntry } from '@/grammar/types'
import { Exercises } from '@/pages/Grammar/exercises'
import { LessonIpaContext } from '@/pages/Lessons/ipa'
import { lessonIpaAtom } from '@/store/lessons'
import { loadTopicState, saveExerciseState } from '@/utils/grammar/progress'
import type { ExerciseState, TopicState } from '@/utils/grammar/progress'
import { speakSentence, stopSpeaking } from '@/utils/grammar/speak'
import { cn } from '@/utils/ui'
import { useAtom } from 'jotai'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
const sectionHeading = 'text-heading font-semibold text-foreground'

const CONTENTS = [
  { id: 'theory', label: 'Theory' },
  { id: 'examples', label: 'Examples' },
  { id: 'mistakes', label: 'Common mistakes' },
  { id: 'exercises', label: 'Exercises' },
  { id: 'references', label: 'References' },
]

function GrammarTopicNotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 px-4 py-16 text-center">
      <PageHeader title="Topic not found" subtitle="This grammar topic does not exist or is not written yet." />
      <Button asChild variant="outline">
        <Link to="/grammar">Back to Grammar</Link>
      </Button>
    </div>
  )
}

function GrammarTopicContent({ topic, entry }: { topic: GrammarTopic; entry: SyllabusEntry }) {
  const [showIpa, setShowIpa] = useAtom(lessonIpaAtom)
  const ipa = useMemo(() => ({ show: showIpa, ipa: topic.ipa }), [showIpa, topic.ipa])
  const [playing, setPlaying] = useState<string | null>(null)
  const [state, setState] = useState<TopicState>(() => loadTopicState(topic.id))

  useEffect(() => stopSpeaking, [])

  const updateExercise = useCallback(
    (exerciseId: string) => (proposed: ExerciseState | null) => {
      // Sets build `proposed` from the state they last rendered; merge into the latest saved answers so two
      // changes in one tick (two prompts, or typing while an AI check runs) never undo each other.
      // Reset (null) still clears the set.
      const latest = loadTopicState(topic.id)[exerciseId]
      const next = proposed && { answers: { ...latest?.answers, ...proposed.answers }, checked: proposed.checked }
      saveExerciseState(topic.id, exerciseId, next)
      setState((previous) => {
        const copy = { ...previous }
        if (next) copy[exerciseId] = next
        else delete copy[exerciseId]
        return copy
      })
    },
    [topic.id],
  )

  const onPlay = useCallback((sentence: string) => {
    if (speakSentence(sentence, () => setPlaying((current) => (current === sentence ? null : current)))) setPlaying(sentence)
  }, [])

  const group = GROUPS.find((item) => item.id === entry.group)
  const { previous, next } = neighbours(entry.id)

  return (
    <LessonIpaContext.Provider value={ipa}>
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-6">
        <header className="flex flex-col gap-2">
          <Link
            to="/grammar"
            className={cn(
              'w-fit rounded-lg text-sm font-medium text-muted-foreground transition-colors duration-fast hover:text-foreground',
              focusRing,
            )}
          >
            ← Grammar
          </Link>
          <p className="text-sm text-muted-foreground">
            {entry.number} · {entry.level}
            {group ? ` · ${group.title}` : ''}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <h1 className="text-title min-w-0 break-words text-foreground">{entry.title}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{entry.titleVi}</p>
              <p lang="vi" className="mt-2 text-sm text-muted-foreground">
                {topic.summary}
              </p>
            </div>
            <Button
              variant={showIpa ? 'default' : 'outline'}
              size="sm"
              aria-pressed={showIpa}
              onClick={() => setShowIpa(!showIpa)}
              title="Show the American IPA under every line"
              className={focusRing}
            >
              IPA
            </Button>
          </div>
        </header>

        <nav aria-label="Contents" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {CONTENTS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-lg text-muted-foreground transition-colors duration-fast hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Theory topic={topic} onPlay={onPlay} playing={playing} />
        <Examples topic={topic} onPlay={onPlay} playing={playing} />
        <Mistakes topic={topic} />
        <section id="exercises" className="flex scroll-mt-6 flex-col gap-4">
          <h2 className={sectionHeading}>Exercises</h2>
          <Exercises topic={topic} topicTitle={entry.title} state={state} onState={updateExercise} />
        </section>
        <References topic={topic} />

        {previous || next ? (
          <nav aria-label="Topics" className="grid gap-3 border-t border-border pt-4 text-sm sm:grid-cols-2">
            {previous ? (
              <Link
                to={`/grammar/${previous.id}`}
                className={cn(
                  'rounded-lg font-medium text-muted-foreground transition-colors duration-fast hover:text-foreground',
                  focusRing,
                )}
              >
                ← {previous.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                to={`/grammar/${next.id}`}
                className={cn(
                  'rounded-lg font-medium text-muted-foreground transition-colors duration-fast hover:text-foreground sm:text-right',
                  focusRing,
                )}
              >
                {next.title} →
              </Link>
            ) : null}
          </nav>
        ) : null}
      </div>
    </LessonIpaContext.Provider>
  )
}

export default function GrammarTopicPage() {
  const { id = '' } = useParams()
  const topic = topicById(id)
  const entry = entryById(id)
  if (!topic || !entry) return <GrammarTopicNotFound />
  return <GrammarTopicContent key={topic.id} topic={topic} entry={entry} />
}
