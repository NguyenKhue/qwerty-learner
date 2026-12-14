import type { CriterionFeedback, Feedback, FeedbackCorrection, Fluency, SpeakingCriterion } from '@/core/contract/speaking'

const CRITERIA: SpeakingCriterion[] = ['task', 'vocabulary', 'grammar', 'coherence']

/** The measured pace line, present only when the recording was measured. */
function measuredLine(fluency: Fluency): string {
  const pauses =
    fluency.longPauses === 0
      ? 'no pauses of 1 second or more'
      : `${fluency.longPauses} ${fluency.longPauses === 1 ? 'pause' : 'pauses'} of 1 second or more (longest ${
          fluency.longestPauseSeconds
        } seconds)`
  return `Measured from the recording: ${fluency.wordsPerMinute} words per minute over ${fluency.speechSeconds} seconds of speech, ${pauses}.`
}

export { GRADE_SYSTEM } from './gradeSystem'

/**
 * The message for grading one spoken answer, sent with the `GRADE_SYSTEM` system prompt: only the data of this attempt.
 * `previousBetter` is the better answer an earlier attempt at the same question got, which the learner may be practising.
 */
export function gradePrompt(input: {
  prompt: string
  targets: string[]
  transcript: string
  seconds: number
  fluency?: Fluency | null
  previousBetter?: string | null
}): string {
  const targets = input.targets.length === 0 ? '[] (this question has no target words)' : JSON.stringify(input.targets)
  const seconds = Math.max(1, Math.round(input.seconds))
  return [
    'The question the learner answered:',
    '<<<QUESTION',
    input.prompt,
    'QUESTION>>>',
    '',
    "The lesson's target words, as a JSON array of strings:",
    '<<<TARGETS',
    targets,
    'TARGETS>>>',
    '',
    ...(input.previousBetter
      ? [
          'The better answer an earlier attempt at this question got:',
          '<<<EARLIER_BETTER_ANSWER',
          input.previousBetter,
          'EARLIER_BETTER_ANSWER>>>',
          '',
        ]
      : []),
    `The learner spoke for about ${seconds} seconds.`,
    ...(input.fluency ? [measuredLine(input.fluency)] : []),
    '',
    'The transcript of what the learner said:',
    '<<<TRANSCRIPT',
    input.transcript,
    'TRANSCRIPT>>>',
  ].join('\n')
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** A whole score from 0 to 10, rounded; anything else fails the reply. */
function scoreOf(value: unknown): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 10) return undefined
  return Math.round(value)
}

function textOf(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined
}

function stringsOf(value: unknown): string[] | undefined {
  if (!Array.isArray(value) || !value.every((item) => typeof item === 'string')) return undefined
  return (value as string[]).map((item) => item.trim()).filter((item) => item !== '')
}

function criterionOf(value: unknown): CriterionFeedback | undefined {
  if (!isRecord(value)) return undefined
  const score = scoreOf(value.score)
  const comment = textOf(value.comment)
  if (score === undefined || comment === undefined) return undefined
  return { score, comment: comment.trim() }
}

function correctionOf(value: unknown): FeedbackCorrection | undefined {
  if (!isRecord(value)) return undefined
  const original = textOf(value.original)
  const corrected = textOf(value.corrected)
  const why = textOf(value.why)
  if (original === undefined || corrected === undefined || why === undefined) return undefined
  return { original: original.trim(), corrected: corrected.trim(), why: why.trim() }
}

/**
 * Reads the agent's reply as feedback: from the first `{` to the last `}`, so prose or code fences around the JSON do not
 * matter. Undefined when the shape is wrong or a score is outside 0-10; scores are rounded.
 */
export function parseFeedback(reply: string): Feedback | undefined {
  let data: unknown
  try {
    data = JSON.parse(reply.slice(reply.indexOf('{'), reply.lastIndexOf('}') + 1)) as unknown
  } catch {
    return undefined
  }
  if (!isRecord(data) || !isRecord(data.criteria)) return undefined

  const overall = scoreOf(data.overall)
  if (overall === undefined) return undefined

  const criteria = {} as Record<SpeakingCriterion, CriterionFeedback>
  for (const criterion of CRITERIA) {
    const parsed = criterionOf(data.criteria[criterion])
    if (!parsed) return undefined
    criteria[criterion] = parsed
  }

  if (!Array.isArray(data.corrections)) return undefined
  const corrections: FeedbackCorrection[] = []
  for (const raw of data.corrections) {
    const correction = correctionOf(raw)
    if (!correction) return undefined
    corrections.push(correction)
  }

  const used = stringsOf(data.used)
  const couldUse = stringsOf(data.couldUse)
  const better = textOf(data.better)
  if (used === undefined || couldUse === undefined || better === undefined) return undefined

  return { overall, criteria, corrections, used, couldUse, better: better.trim() }
}
