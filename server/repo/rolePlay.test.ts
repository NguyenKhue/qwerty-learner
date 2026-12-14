// @vitest-environment node
import { openDb } from '../adapter'
import { ensureSchema } from '../schema'
import { getSession, insertSession, listSessions, updateSession } from './rolePlay'
import type { RolePlayScenario, RolePlaySession } from '@/core/contract/rolePlay'
import type { Feedback } from '@/core/contract/speaking'
import { describe, expect, it } from 'vitest'

const fresh = () => {
  const db = openDb(':memory:')
  ensureSchema(db)
  return db
}

const scenario: RolePlayScenario = {
  title: 'Role-play 1',
  scene: 'Boss asks you to work this weekend',
  phrases: ['I’m afraid I can’t…'],
  roles: [
    { label: 'Student A', name: 'Employee', goal: 'Say no', card: 'Your boss asks.', rules: ['Say no.'], starts: false },
    { label: 'Student B', name: 'Boss', goal: 'Ask', card: 'Ask them.', rules: ['Ask three times.'], starts: true },
  ],
}

const feedback: Feedback = {
  overall: 7,
  criteria: {
    task: { score: 8, comment: 'Từ chối rõ ràng.' },
    vocabulary: { score: 6, comment: 'Dùng thêm cụm trong bảng.' },
    grammar: { score: 7, comment: 'Chú ý động từ sau can’t.' },
    coherence: { score: 7, comment: 'Phản hồi đúng ý.' },
  },
  corrections: [],
  used: ['I’m afraid I can’t…'],
  couldUse: [],
  better: 'Boss: Could you come in?\nEmployee: I’m afraid I can’t.',
}

const session = (id: string, createdAt = 1000, overrides: Partial<RolePlaySession> = {}): RolePlaySession => ({
  id,
  lessonId: 'the-right-to-disconnect',
  rolePlayId: 'role-play-1',
  learnerRole: 'a',
  createdAt,
  scenario,
  turns: [
    { speaker: 'ai', text: 'Could you come in on Saturday?' },
    {
      speaker: 'learner',
      text: 'I’m afraid I can’t.',
      audioFile: `${id}-1.webm`,
      durationMs: 2100,
      unclear: [],
      fluency: { wordsPerMinute: 110, speechSeconds: 1.6, longPauses: 0, longestPauseSeconds: 0 },
    },
  ],
  done: false,
  feedback: null,
  agentId: 'claude-cli',
  transcriberId: 'whisper-cpp',
  ...overrides,
})

describe('role-play sessions', () => {
  it('saves a session and reads it back as it was', () => {
    const db = fresh()
    insertSession(db, session('s1'))
    expect(getSession(db, 's1')).toEqual(session('s1'))
    expect(getSession(db, 'nope')).toBeUndefined()
    db.close()
  })

  it('updates the turns, done, the feedback and the transcriber', () => {
    const db = fresh()
    insertSession(db, session('s1'))
    const next = session('s1', 1000, {
      turns: [...session('s1').turns, { speaker: 'ai', text: 'Fine, see you on Monday.' }],
      done: true,
      feedback,
      transcriberId: 'command:/opt/asr',
    })
    updateSession(db, next)
    expect(getSession(db, 's1')).toEqual(next)
    db.close()
  })

  it("lists a lesson's sessions, the newest first", () => {
    const db = fresh()
    insertSession(db, session('old', 1000))
    insertSession(db, session('new', 2000))
    insertSession(db, session('other', 3000, { lessonId: 'technology-skills' }))
    expect(listSessions(db, 'the-right-to-disconnect').map((item) => item.id)).toEqual(['new', 'old'])
    db.close()
  })
})
