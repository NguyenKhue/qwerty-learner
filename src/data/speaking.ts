/**
 * The feedback on a spoken answer and the saved attempt: the server writes them and the browser shows them, so both sides
 * name them here.
 */

/** The four things a spoken answer is graded on. */
export type SpeakingCriterion = 'task' | 'vocabulary' | 'grammar' | 'coherence'

export type CriterionFeedback = { score: number; comment: string }

/** A sentence the learner said with a mistake, its correction and a short explanation in Vietnamese. */
export type FeedbackCorrection = { original: string; corrected: string; why: string }

export type Feedback = {
  /** Out of 10. */
  overall: number
  criteria: Record<SpeakingCriterion, CriterionFeedback>
  corrections: FeedbackCorrection[]
  /** The lesson's target words the learner used. */
  used: string[]
  /** Two or three target words the learner could have used. */
  couldUse: string[]
  /** A better answer of similar length, to learn from. */
  better: string
}

export type SpeakingAttempt = {
  id: string
  lessonId: string
  promptId: string
  createdAt: number
  durationMs: number
  /** The file name inside the data folder's `speaking/` folder; its extension says the audio type. */
  audioFile: string
  transcript: string
  /** Words the transcriber was unsure of (a probability under 0.5), in the order spoken, without duplicates. */
  unclear: string[]
  feedback: Feedback | null
  agentId: string
  transcriberId: string
}

/** What `speaking.score` sends: the recording of one prompt, as base64. */
export type SpeakingScoreInput = {
  lessonId: string
  promptId: string
  prompt: string
  targets: string[]
  audioBase64: string
  mimeType: string
  durationMs: number
}
