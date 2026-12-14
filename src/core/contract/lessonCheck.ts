/**
 * What a lesson's open question sends to `lessons.checkAnswer`: where the question is (lesson title and the slide's
 * instruction), the question, the model answer of the material and the learner's answer.
 */
export type LessonAnswerInput = { lessonTitle: string; instruction: string; question: string; model: string; text: string }

/**
 * The AI agent's verdict on a learner's answer: whether it has no language mistake, whether it answers the question
 * and does what the instruction asks, the corrected answer (the same answer when it was right), a short Vietnamese
 * explanation and, sometimes, a more natural version of the learner's own idea.
 */
export type LessonAnswerResult = { correct: boolean; answersTask: boolean; corrected: string; why: string; better?: string }
