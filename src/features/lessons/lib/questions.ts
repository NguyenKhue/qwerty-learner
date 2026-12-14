// The saved answer of one open question in a lesson: what was written, how the learner (or the AI) graded it, and the
// AI's last verdict with the text it was given.
import type { LessonAnswerResult } from '@/core/contract/lessonCheck'

export type QuestionGrade = 'got-it' | 'not-yet'

export type QuestionAnswer = {
  text?: string
  grade?: QuestionGrade
  ai?: { result: LessonAnswerResult; checkedText: string }
}

/** "Got it" when the AI found no mistake and the answer fits the task; the learner can still change it. */
export function gradeOf(result: LessonAnswerResult): QuestionGrade {
  return result.correct && result.answersTask ? 'got-it' : 'not-yet'
}

/** The answer once the AI's verdict on `sentText` is back: what is typed now is kept, the grade follows the verdict. */
export function answerAfterCheck(current: QuestionAnswer, sentText: string, result: LessonAnswerResult): QuestionAnswer {
  return { ...current, text: current.text ?? sentText, grade: gradeOf(result), ai: { result, checkedText: sentText } }
}

/** Whether the answer was edited after the AI checked it, so the verdict is for an earlier version. */
export function isOlderCheck(answer: QuestionAnswer): boolean {
  return answer.ai !== undefined && (answer.text ?? '') !== answer.ai.checkedText
}
