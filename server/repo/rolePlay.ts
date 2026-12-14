import type { Db } from '../adapter'
import type { RolePlayScenario, RolePlaySession, RolePlaySide, RolePlayTurn } from '@/core/contract/rolePlay'
import type { Feedback } from '@/core/contract/speaking'

type SessionRow = {
  id: string
  lesson_id: string
  role_play_id: string
  learner_role: string
  created_at: number
  scenario_json: string
  turns_json: string
  done: number
  feedback_json: string | null
  agent_id: string
  transcriber_id: string
}

function sessionOf(row: SessionRow): RolePlaySession {
  return {
    id: row.id,
    lessonId: row.lesson_id,
    rolePlayId: row.role_play_id,
    learnerRole: row.learner_role as RolePlaySide,
    createdAt: row.created_at,
    scenario: JSON.parse(row.scenario_json) as RolePlayScenario,
    turns: JSON.parse(row.turns_json) as RolePlayTurn[],
    done: row.done === 1,
    feedback: row.feedback_json === null ? null : (JSON.parse(row.feedback_json) as Feedback),
    agentId: row.agent_id,
    transcriberId: row.transcriber_id,
  }
}

/** Saves a new role-play conversation. */
export function insertSession(db: Db, session: RolePlaySession): void {
  db.run(
    `INSERT INTO role_play_sessions (id, lesson_id, role_play_id, learner_role, created_at, scenario_json, turns_json, done,
       feedback_json, agent_id, transcriber_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      session.id,
      session.lessonId,
      session.rolePlayId,
      session.learnerRole,
      session.createdAt,
      JSON.stringify(session.scenario),
      JSON.stringify(session.turns),
      session.done ? 1 : 0,
      session.feedback === null ? null : JSON.stringify(session.feedback),
      session.agentId,
      session.transcriberId,
    ],
  )
}

/** Saves what a turn, an undo or the feedback changed: the lines, done, the feedback and the transcriber. */
export function updateSession(db: Db, session: RolePlaySession): void {
  db.run('UPDATE role_play_sessions SET turns_json = ?, done = ?, feedback_json = ?, transcriber_id = ? WHERE id = ?', [
    JSON.stringify(session.turns),
    session.done ? 1 : 0,
    session.feedback === null ? null : JSON.stringify(session.feedback),
    session.transcriberId,
    session.id,
  ])
}

/** One conversation by id, or undefined when it was never saved. */
export function getSession(db: Db, id: string): RolePlaySession | undefined {
  const row = db.get<SessionRow>('SELECT * FROM role_play_sessions WHERE id = ?', [id])
  return row ? sessionOf(row) : undefined
}

/** Every conversation of a lesson, the newest first. */
export function listSessions(db: Db, lessonId: string): RolePlaySession[] {
  return db
    .all<SessionRow>('SELECT * FROM role_play_sessions WHERE lesson_id = ? ORDER BY created_at DESC, rowid DESC', [lessonId])
    .map(sessionOf)
}
