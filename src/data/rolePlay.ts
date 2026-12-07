/**
 * A role-play practised with the AI as the partner: the cards come from the lesson, the server keeps the conversation and
 * the browser shows it, so both sides name them here.
 */
import type { Feedback, Fluency } from './speaking'

/** Student A or Student B. */
export type RolePlaySide = 'a' | 'b'

/** One card of a role-play. */
export type RolePlayRole = {
  /** 'Student A' */
  label: string
  /** Who they are in the scene: 'Employee', 'Boss'. */
  name: string
  /** The card's job in one line: 'Say no each time, with a new reason'. */
  goal: string
  /** The card text, copied from the material. */
  card: string
  /** The card's rules, copied from the material. */
  rules: string[]
  /** 'You will start the conversation.': exactly one role starts. */
  starts: boolean
}

export type RolePlayScenario = {
  /** 'Role-play 1' */
  title: string
  /** One short line for the header: 'Boss asks you to work this weekend'. */
  scene: string
  /** The phrase box. */
  phrases: string[]
  /** Student A, Student B. */
  roles: [RolePlayRole, RolePlayRole]
}

/** One line of the conversation; a learner line keeps its recording and how it was heard. */
export type RolePlayTurn = {
  speaker: 'ai' | 'learner'
  text: string
  audioFile?: string
  durationMs?: number
  unclear?: string[]
  fluency?: Fluency | null
}

export type RolePlaySession = {
  id: string
  lessonId: string
  rolePlayId: string
  learnerRole: RolePlaySide
  createdAt: number
  scenario: RolePlayScenario
  turns: RolePlayTurn[]
  /** The AI ended the conversation, or it was finished. */
  done: boolean
  /** Null until the conversation is finished and graded. */
  feedback: Feedback | null
  agentId: string
  transcriberId: string
}

/** What `roleplay.start` sends: the block's cards and the side the learner takes. */
export type RolePlayStartInput = { lessonId: string; rolePlayId: string; learnerRole: RolePlaySide; scenario: RolePlayScenario }

/** What `roleplay.turn` sends: the learner's next line as a recording, in base64. */
export type RolePlayTurnInput = { sessionId: string; audioBase64: string; mimeType: string; durationMs: number }

/** The most lines the learner says in one conversation; the AI closes it on the last one. */
export const MAX_LEARNER_TURNS = 10

export const sideIndex = (side: RolePlaySide): 0 | 1 => (side === 'a' ? 0 : 1)
export const otherSide = (side: RolePlaySide): RolePlaySide => (side === 'a' ? 'b' : 'a')
