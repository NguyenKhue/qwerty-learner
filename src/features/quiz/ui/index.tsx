import QuizRun from './QuizRun'
import QuizSetup from './Setup'
import { InlineLoading } from '@/components/Loading'
import { ModeFrame, PageMessage } from '@/components/ModePage'
import { buildQuiz, canQuiz, distinctMeaningCount, quizWords, sanitizeQuizLength } from '@/core/quiz/questions'
import type { QuizQuestion } from '@/core/quiz/questions'
import { quizDirectionAtom, quizLengthAtom, quizStudiedOnlyAtom } from '@/features/quiz/model/quiz'
import { useCardProgress } from '@/hooks/useCardProgress'
import { useCurrentDictId } from '@/hooks/useCurrentDictId'
import { useDictionaryWords } from '@/hooks/useDictionaryWords'
import { progressSummary } from '@/utils/progress/status'
import { useAtom } from 'jotai'
import { useCallback, useMemo, useState } from 'react'

// Keyed by id so moving between two sets in place starts from a clean state
export default function QuizRoute() {
  const id = useCurrentDictId()
  if (id === null) return <InlineLoading />
  return <Quiz key={id} id={id} />
}

function Quiz({ id }: { id: string }) {
  const { dict, words, error } = useDictionaryWords(id)
  const cards = useCardProgress(id)
  const progress = useMemo(() => (words && cards ? progressSummary(words, cards) : null), [words, cards])
  const [lengthStored, setLength] = useAtom(quizLengthAtom)
  const [direction, setDirection] = useAtom(quizDirectionAtom)
  const [studiedOnly, setStudiedOnly] = useAtom(quizStudiedOnlyAtom)
  const length = sanitizeQuizLength(lengthStored)

  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null)
  // Bumped on every start so QuizRun remounts with a fresh session ("Try again")
  const [round, setRound] = useState(0)

  const distinctMeanings = useMemo(() => (words ? distinctMeaningCount(words) : 0), [words])
  const available = useMemo(() => (words ? canQuiz(words) : false), [words])
  // A word counts as studied once it has a card: graded in Flashcards, or missed in an earlier quiz
  const studied = useMemo(() => (cards ? new Set(cards.map((card) => card.word)) : null), [cards])
  const studiedCount = useMemo(
    () => (words && studied ? quizWords(words).filter((word) => studied.has(word.name)).length : null),
    [words, studied],
  )

  const start = useCallback(() => {
    if (!words) return
    if (studiedOnly && !studied) return
    setRound((r) => r + 1)
    setQuestions(buildQuiz({ words, length, direction, askOnly: studiedOnly && studied ? studied : undefined }))
  }, [words, length, direction, studiedOnly, studied])

  const message = (text: string, tone: 'muted' | 'error' = 'muted') => (
    <ModeFrame>
      <PageMessage text={text} tone={tone} />
    </ModeFrame>
  )

  if (!dict) return message('Loading…')
  if (error && !words) return message('Could not load the words of this set.', 'error')
  if (!words) return message('Loading…')

  if (questions && questions.length > 0) {
    return <QuizRun key={round} dictId={id} questions={questions} onRestart={start} onBack={() => setQuestions(null)} />
  }

  return (
    <QuizSetup
      progress={progress}
      dictName={dict.name}
      available={available}
      distinctMeanings={distinctMeanings}
      length={length}
      onLengthChange={setLength}
      direction={direction}
      onDirectionChange={setDirection}
      studiedOnly={studiedOnly}
      onStudiedOnlyChange={setStudiedOnly}
      studiedCount={studiedCount}
      onStart={start}
    />
  )
}
