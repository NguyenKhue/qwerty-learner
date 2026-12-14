import type { Db } from '../adapter'
import { ProcedureError } from '../procedures/support'
import type { Providers } from '../providers/resolve'
import { getSession, insertSession, listSessions, updateSession } from '../repo/rolePlay'
import { parseFeedback } from '../speaking/grade'
import {
  AUDIO_EXTENSIONS,
  GRADE_TIMEOUT_MS,
  MAX_AUDIO_BYTES,
  TRANSCRIBE_TIMEOUT_MS,
  fluencyOf,
  isSilentTranscript,
  unclearWords,
} from '../speaking/service'
import { conversationFluency, parseReply, replyPrompt, rolePlayFeedbackPrompt } from './prompts'
import type { RolePlaySession, RolePlayStartInput, RolePlayTurn, RolePlayTurnInput } from '@/core/contract/rolePlay'
import { MAX_LEARNER_TURNS, otherSide, sideIndex } from '@/core/contract/rolePlay'
import type { Feedback } from '@/core/contract/speaking'
import { randomBytes } from 'node:crypto'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, extname, join } from 'node:path'

/** How long the agent may take to write one line of the conversation. */
export const REPLY_TIMEOUT_MS = 60_000

/** Lesson, role-play and session ids: nothing that could reach a file or a shell. */
const ID = /^[a-z0-9-]+$/

const MIME_BY_EXTENSION: Record<string, string> = Object.fromEntries(
  Object.entries(AUDIO_EXTENSIONS).map(([mimeType, extension]) => [extension, mimeType]),
)

const SILENT = 'Nothing was heard. Speak louder and closer to the microphone, then send again.'

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

const asProcedureError = (error: unknown) => (error instanceof ProcedureError ? error : new ProcedureError('INTERNAL', messageOf(error)))

const learnerTurns = (turns: RolePlayTurn[]) => turns.filter((turn) => turn.speaker === 'learner').length

export type RolePlayService = {
  /** Saves a new conversation; when the AI's card starts, its opening line is written first. */
  start(input: RolePlayStartInput): Promise<RolePlaySession>
  /** Transcribes the learner's next line and adds it with the AI's reply; a failed turn changes nothing. */
  turn(input: RolePlayTurnInput): Promise<RolePlaySession>
  /** Takes back the learner's last line, the reply after it and its recording. */
  undo(sessionId: string): RolePlaySession
  /** Grades the learner's side of the conversation and ends it. */
  finish(sessionId: string): Promise<RolePlaySession>
  /** Every conversation of a lesson, the newest first. */
  sessions(lessonId: string): RolePlaySession[]
  /** The recording of a learner line as base64, with the type it was saved as. */
  audio(sessionId: string, turnIndex: number): { mimeType: string; base64: string }
}

/**
 * Builds the role-play service. Recordings go to `speakingDir` beside the speaking attempts', named after the session and
 * the line; the providers are read on every use, as the speaking service does.
 */
export function createRolePlayService(d: {
  db: Db
  speakingDir: string
  providers: Providers
  now?: () => number
  newId?: () => string
}): RolePlayService {
  const now = d.now ?? Date.now
  const newId = d.newId ?? (() => randomBytes(8).toString('hex'))

  const sessionOf = (id: string): RolePlaySession => {
    const session = getSession(d.db, id)
    if (!session) throw new ProcedureError('NOT_FOUND', `No role-play conversation ${id}`)
    return session
  }

  /** The agent's next line, asked once more when the reply is not the JSON. */
  async function nextLine(session: Pick<RolePlaySession, 'scenario' | 'learnerRole' | 'turns'>, mustEnd: boolean) {
    const agent = d.providers.agent()
    const prompt = replyPrompt({ scenario: session.scenario, aiSide: otherSide(session.learnerRole), turns: session.turns, mustEnd })
    const parsed =
      parseReply(await agent.complete(prompt, { timeoutMs: REPLY_TIMEOUT_MS })) ??
      parseReply(await agent.complete(prompt, { timeoutMs: REPLY_TIMEOUT_MS }))
    if (!parsed) {
      throw new ProcedureError(
        'INTERNAL',
        `The ${agent.id} agent did not reply with the next line as JSON; test it on the AI & speech settings page, or choose another agent.`,
      )
    }
    return { ...parsed, agentId: agent.id }
  }

  return {
    async start(input) {
      if (!ID.test(input.lessonId) || !ID.test(input.rolePlayId)) {
        throw new ProcedureError('BAD_REQUEST', 'lessonId and rolePlayId must be lowercase letters, digits and dashes')
      }
      const aiStarts = input.scenario.roles[sideIndex(otherSide(input.learnerRole))].starts
      try {
        const base = { scenario: input.scenario, learnerRole: input.learnerRole, turns: [] as RolePlayTurn[] }
        const opening = aiStarts ? await nextLine(base, false) : undefined
        const session: RolePlaySession = {
          id: newId(),
          lessonId: input.lessonId,
          rolePlayId: input.rolePlayId,
          learnerRole: input.learnerRole,
          createdAt: now(),
          scenario: input.scenario,
          turns: opening ? [{ speaker: 'ai', text: opening.reply }] : [],
          done: false,
          feedback: null,
          agentId: opening?.agentId ?? d.providers.agent().id,
          transcriberId: '',
        }
        insertSession(d.db, session)
        return session
      } catch (error) {
        throw asProcedureError(error)
      }
    },

    async turn(input) {
      const session = sessionOf(input.sessionId)
      if (session.done || session.feedback) throw new ProcedureError('BAD_REQUEST', 'This conversation is over')

      const baseType = input.mimeType.split(';')[0].trim().toLowerCase()
      const extension = Object.hasOwn(AUDIO_EXTENSIONS, baseType) ? AUDIO_EXTENSIONS[baseType] : undefined
      if (!extension) throw new ProcedureError('BAD_REQUEST', `Unsupported audio type "${input.mimeType}"`)
      const bytes = Buffer.from(input.audioBase64, 'base64')
      if (bytes.length === 0) throw new ProcedureError('BAD_REQUEST', 'The recording is empty')
      if (bytes.length > MAX_AUDIO_BYTES) {
        throw new ProcedureError('BAD_REQUEST', `The recording must be at most ${MAX_AUDIO_BYTES / (1024 * 1024)} MB`)
      }

      const index = session.turns.length
      const audioFile = `${session.id}-${index}.${extension}`
      const path = join(d.speakingDir, audioFile)
      mkdirSync(d.speakingDir, { recursive: true })
      writeFileSync(path, bytes)
      try {
        const transcriber = d.providers.transcriber()
        const transcript = await transcriber.transcribe(path, { language: 'en', timeoutMs: TRANSCRIBE_TIMEOUT_MS })
        if (isSilentTranscript(transcript.text)) throw new ProcedureError('BAD_REQUEST', SILENT)

        const said: RolePlayTurn = {
          speaker: 'learner',
          text: transcript.text.trim(),
          audioFile,
          durationMs: input.durationMs,
          unclear: unclearWords(transcript.words),
          fluency: fluencyOf(transcript),
        }
        const turns = [...session.turns, said]
        const mustEnd = learnerTurns(turns) >= MAX_LEARNER_TURNS
        const reply = await nextLine({ ...session, turns }, mustEnd)
        const next: RolePlaySession = {
          ...session,
          turns: [...turns, { speaker: 'ai', text: reply.reply }],
          done: reply.done || mustEnd,
          transcriberId: transcriber.id,
        }
        updateSession(d.db, next)
        return next
      } catch (error) {
        // Nothing is half-saved: the recording goes with the line that was not added
        rmSync(path, { force: true })
        throw asProcedureError(error)
      }
    },

    undo(sessionId) {
      const session = sessionOf(sessionId)
      if (session.feedback) throw new ProcedureError('BAD_REQUEST', 'A finished conversation cannot be changed')
      const last = session.turns.map((turn) => turn.speaker).lastIndexOf('learner')
      if (last < 0) throw new ProcedureError('BAD_REQUEST', 'There is no line of yours to take back')
      const taken = session.turns[last]
      const next: RolePlaySession = { ...session, turns: session.turns.slice(0, last), done: false }
      updateSession(d.db, next)
      if (taken.audioFile) rmSync(join(d.speakingDir, basename(taken.audioFile)), { force: true })
      return next
    },

    async finish(sessionId) {
      const session = sessionOf(sessionId)
      if (session.feedback) throw new ProcedureError('BAD_REQUEST', 'This conversation already has its feedback')
      if (learnerTurns(session.turns) === 0) throw new ProcedureError('BAD_REQUEST', 'Say at least one line before the feedback')
      try {
        const agent = d.providers.agent()
        const prompt = rolePlayFeedbackPrompt({
          scenario: session.scenario,
          learnerSide: session.learnerRole,
          turns: session.turns,
          fluency: conversationFluency(session.turns),
        })
        const feedback: Feedback | undefined =
          parseFeedback(await agent.complete(prompt, { timeoutMs: GRADE_TIMEOUT_MS })) ??
          parseFeedback(await agent.complete(prompt, { timeoutMs: GRADE_TIMEOUT_MS }))
        if (!feedback) {
          throw new ProcedureError(
            'INTERNAL',
            `The ${agent.id} agent did not reply with the feedback JSON; test it on the AI & speech settings page, or choose another agent.`,
          )
        }
        const next: RolePlaySession = { ...session, done: true, feedback }
        updateSession(d.db, next)
        return next
      } catch (error) {
        throw asProcedureError(error)
      }
    },

    sessions: (lessonId) => listSessions(d.db, lessonId),

    audio(sessionId, turnIndex) {
      const turn = sessionOf(sessionId).turns[turnIndex]
      if (!turn?.audioFile) throw new ProcedureError('NOT_FOUND', `Line ${turnIndex} of ${sessionId} has no recording`)
      const file = join(d.speakingDir, basename(turn.audioFile))
      const mimeType = MIME_BY_EXTENSION[extname(file).slice(1)] ?? 'audio/webm'
      try {
        return { mimeType, base64: readFileSync(file).toString('base64') }
      } catch {
        throw new ProcedureError('NOT_FOUND', `The recording of line ${turnIndex} of ${sessionId} is missing`)
      }
    },
  }
}
