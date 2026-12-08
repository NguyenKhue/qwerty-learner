import { SYLLABUS } from './syllabus'
import { advancedLinking } from './topics/advanced-linking'
import { articles } from './topics/articles'
import { bothEitherNeither } from './topics/both-either-neither'
import { cleftSentences } from './topics/cleft-sentences'
import { comparativesSuperlatives } from './topics/comparatives-superlatives'
import { conditionals012 } from './topics/conditionals-012'
import { conditionals3Mixed } from './topics/conditionals-3-mixed'
import { findMakeKeep } from './topics/find-make-keep'
import { futureContinuousPerfect } from './topics/future-continuous-perfect'
import { futureForms } from './topics/future-forms'
import { gerundInfinitive } from './topics/gerund-infinitive'
import { inversion } from './topics/inversion'
import { linkingWords } from './topics/linking-words'
import { modals } from './topics/modals'
import { modalsDeduction } from './topics/modals-deduction'
import { otherAnother } from './topics/other-another'
import { passive } from './topics/passive'
import { passiveAdvanced } from './topics/passive-advanced'
import { pastContinuous } from './topics/past-continuous'
import { pastPerfect } from './topics/past-perfect'
import { pastSimple } from './topics/past-simple'
import { pluralCountable } from './topics/plural-countable'
import { prepositionsTimePlace } from './topics/prepositions-time-place'
import { presentContinuous } from './topics/present-continuous'
import { presentPerfect } from './topics/present-perfect'
import { presentPerfectContinuous } from './topics/present-perfect-continuous'
import { presentSimple } from './topics/present-simple'
import { pronounsPossessives } from './topics/pronouns-possessives'
import { quantifiers } from './topics/quantifiers'
import { questionTags } from './topics/question-tags'
import { questionsNegatives } from './topics/questions-negatives'
import { relativeClauses } from './topics/relative-clauses'
import { relativeClausesAdvanced } from './topics/relative-clauses-advanced'
import { reportedSpeech } from './topics/reported-speech'
import { thereIsAre } from './topics/there-is-are'
import { timeClauses } from './topics/time-clauses'
import { toBe } from './topics/to-be'
import { tooEnoughSoSuch } from './topics/too-enough-so-such'
import { usedTo } from './topics/used-to'
import { wishIfOnly } from './topics/wish-if-only'
import { wordOrder } from './topics/word-order'
import type { GrammarTopic, SyllabusEntry } from './types'

export { GROUPS, SYLLABUS } from './syllabus'

/** The written topics; a syllabus entry without one shows as "Coming soon". */
export const TOPICS: GrammarTopic[] = [
  wordOrder,
  toBe,
  presentSimple,
  presentContinuous,
  questionsNegatives,
  thereIsAre,
  pluralCountable,
  articles,
  pronounsPossessives,
  quantifiers,
  otherAnother,
  pastSimple,
  pastContinuous,
  presentPerfect,
  usedTo,
  futureForms,
  prepositionsTimePlace,
  comparativesSuperlatives,
  modals,
  gerundInfinitive,
  linkingWords,
  timeClauses,
  questionTags,
  tooEnoughSoSuch,
  findMakeKeep,
  conditionals012,
  passive,
  relativeClauses,
  reportedSpeech,
  pastPerfect,
  presentPerfectContinuous,
  bothEitherNeither,
  conditionals3Mixed,
  wishIfOnly,
  modalsDeduction,
  passiveAdvanced,
  relativeClausesAdvanced,
  inversion,
  cleftSentences,
  futureContinuousPerfect,
  advancedLinking,
]

export function topicById(id: string): GrammarTopic | undefined {
  return TOPICS.find((topic) => topic.id === id)
}

export function entryById(id: string): SyllabusEntry | undefined {
  return SYLLABUS.find((entry) => entry.id === id)
}

/** The written topics just before and after this one in the syllabus order. */
export function neighbours(id: string): { previous?: SyllabusEntry; next?: SyllabusEntry } {
  const written = SYLLABUS.filter((entry) => topicById(entry.id))
  const index = written.findIndex((entry) => entry.id === id)
  if (index < 0) return {}
  return { previous: written[index - 1], next: written[index + 1] }
}
