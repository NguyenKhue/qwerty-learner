import type { Db } from '../adapter'
import type { Feedback, Fluency, SpeakingAttempt } from '@/core/contract/speaking'

type AttemptRow = {
  id: string
  lesson_id: string
  prompt_id: string
  created_at: number
  duration_ms: number
  audio_file: string
  transcript: string
  unclear_json: string
  feedback_json: string | null
  fluency_json: string | null
  agent_id: string
  transcriber_id: string
}

function attemptOf(row: AttemptRow): SpeakingAttempt {
  return {
    id: row.id,
    lessonId: row.lesson_id,
    promptId: row.prompt_id,
    createdAt: row.created_at,
    durationMs: row.duration_ms,
    audioFile: row.audio_file,
    transcript: row.transcript,
    unclear: JSON.parse(row.unclear_json) as string[],
    feedback: row.feedback_json === null ? null : (JSON.parse(row.feedback_json) as Feedback),
    fluency: row.fluency_json === null ? null : (JSON.parse(row.fluency_json) as Fluency),
    agentId: row.agent_id,
    transcriberId: row.transcriber_id,
  }
}

/** Saves one attempt of a spoken answer, with its transcript and feedback. */
export function insertAttempt(db: Db, attempt: SpeakingAttempt): void {
  db.run(
    `INSERT INTO speaking_attempts (id, lesson_id, prompt_id, created_at, duration_ms, audio_file, transcript, unclear_json,
       feedback_json, fluency_json, agent_id, transcriber_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      attempt.id,
      attempt.lessonId,
      attempt.promptId,
      attempt.createdAt,
      attempt.durationMs,
      attempt.audioFile,
      attempt.transcript,
      JSON.stringify(attempt.unclear),
      attempt.feedback === null ? null : JSON.stringify(attempt.feedback),
      attempt.fluency === null ? null : JSON.stringify(attempt.fluency),
      attempt.agentId,
      attempt.transcriberId,
    ],
  )
}

/** Every attempt of a lesson, the newest first. */
export function listAttempts(db: Db, lessonId: string): SpeakingAttempt[] {
  return db
    .all<AttemptRow>('SELECT * FROM speaking_attempts WHERE lesson_id = ? ORDER BY created_at DESC, rowid DESC', [lessonId])
    .map(attemptOf)
}

/** One attempt by id, or undefined when it was never saved. */
export function getAttempt(db: Db, id: string): SpeakingAttempt | undefined {
  const row = db.get<AttemptRow>('SELECT * FROM speaking_attempts WHERE id = ?', [id])
  return row ? attemptOf(row) : undefined
}
