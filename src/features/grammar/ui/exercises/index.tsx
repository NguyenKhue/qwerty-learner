import { ChooseExercise } from './ChooseExercise'
import { GapExercise } from './GapExercise'
import { OrderExercise } from './OrderExercise'
import { SentenceExercise } from './SentenceExercise'
import { WriteExercise } from './WriteExercise'
import { ExerciseActions } from '@/components/ExerciseActions'
import { exerciseResults } from '@/features/grammar/lib/check'
import { isWriteDone } from '@/features/grammar/lib/progress'
import type { ExerciseState, TopicState } from '@/features/grammar/lib/progress'
import type { AutoExercise, Exercise, GrammarTopic } from '@/grammar/types'

function Body({
  exercise,
  topicTitle,
  state,
  onState,
}: {
  exercise: Exercise
  topicTitle: string
  state: ExerciseState | undefined
  onState: (next: ExerciseState | null) => void
}) {
  switch (exercise.kind) {
    case 'choose':
      return <ChooseExercise exercise={exercise} state={state} onState={onState} />
    case 'gap':
      return <GapExercise exercise={exercise} state={state} onState={onState} />
    case 'fix':
    case 'transform':
      return <SentenceExercise exercise={exercise} state={state} onState={onState} />
    case 'order':
      return <OrderExercise exercise={exercise} state={state} onState={onState} />
    case 'write':
      return <WriteExercise exercise={exercise} topicTitle={topicTitle} state={state} onState={onState} />
  }
}

function AutoActions({
  exercise,
  state,
  onState,
}: {
  exercise: AutoExercise
  state: ExerciseState | undefined
  onState: (next: ExerciseState | null) => void
}) {
  const results = exerciseResults(exercise, state?.answers ?? {})
  return <ExerciseActions state={state} onState={onState} right={results.filter(Boolean).length} total={results.length} />
}

export function Exercises({
  topic,
  topicTitle,
  state,
  onState,
}: {
  topic: GrammarTopic
  topicTitle: string
  state: TopicState
  onState: (exerciseId: string) => (next: ExerciseState | null) => void
}) {
  return (
    <div className="flex flex-col gap-4">
      {topic.exercises.map((exercise, index) => {
        const saved = Object.hasOwn(state, exercise.id) ? state[exercise.id] : undefined
        return (
          <article key={exercise.id} id={exercise.id} className="flex flex-col gap-4 rounded-xl border border-border p-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-2">
                <span className="text-sm tabular-nums text-muted-foreground">{index + 1}.</span>
                <h3 className="text-heading font-semibold text-foreground">{exercise.title}</h3>
              </div>
              <p lang="vi" className="text-sm text-muted-foreground">
                {exercise.instruction}
              </p>
            </div>
            <Body exercise={exercise} topicTitle={topicTitle} state={saved} onState={onState(exercise.id)} />
            {exercise.kind === 'write' ? (
              isWriteDone(exercise, saved) ? (
                <p className="text-sm text-muted-foreground">✓ Done</p>
              ) : null
            ) : (
              <AutoActions exercise={exercise} state={saved} onState={onState(exercise.id)} />
            )}
          </article>
        )
      })}
    </div>
  )
}
