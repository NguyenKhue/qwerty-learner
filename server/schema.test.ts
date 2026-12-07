// @vitest-environment node
import { openDb } from './adapter'
import { MIGRATE_V2_TO_V3, SCHEMA_V1, ensureSchema } from './schema'
import { describe, expect, it } from 'vitest'

const tables = [
  'word_records',
  'chapter_records',
  'review_records',
  'custom_dicts',
  'card_progress',
  'review_log',
  'meta',
  'video_cache',
  'video_progress',
  'speaking_attempts',
  'role_play_sessions',
]

const indexes = [
  'idx_word_records_timestamp',
  'idx_word_records_dict_word',
  'idx_word_records_wrong_count',
  'idx_word_records_dict_chapter',
  'idx_chapter_records_dict_chapter',
  'idx_chapter_records_timestamp',
  'idx_review_records_dict',
  'idx_custom_dicts_created_at',
  'idx_card_progress_dict_due',
  'idx_review_log_at',
  'idx_review_log_dict',
  'idx_speaking_attempts_lesson_prompt_created',
  'idx_role_play_sessions_lesson',
]

/** The video_progress table as versions 2 to 4 have it, before the saved results of version 5. */
const VIDEO_PROGRESS_V4 = `CREATE TABLE video_progress (video_id TEXT PRIMARY KEY, position INTEGER NOT NULL,
  correct INTEGER NOT NULL, wrong INTEGER NOT NULL, finished INTEGER NOT NULL, updated_at INTEGER NOT NULL)`

describe('ensureSchema', () => {
  it('creates every table and index at version 6', () => {
    const db = openDb(':memory:')
    ensureSchema(db)
    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(6)
    const names = db.all<{ name: string }>('SELECT name FROM sqlite_master WHERE type = ?', ['table']).map((row) => row.name)
    for (const table of tables) expect(names).toContain(table)
    const indexNames = db.all<{ name: string }>('SELECT name FROM sqlite_master WHERE type = ?', ['index']).map((row) => row.name)
    for (const index of indexes) expect(indexNames).toContain(index)
    const columns = db.all<{ name: string }>('PRAGMA table_info(speaking_attempts)').map((row) => row.name)
    expect(columns).toContain('fluency_json')
    db.close()
  })

  it('is a no-op when it runs twice', () => {
    const db = openDb(':memory:')
    ensureSchema(db)
    db.run('INSERT INTO meta (key, value) VALUES (?, ?)', ['kept', 'yes'])
    ensureSchema(db)
    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(6)
    expect(db.get<{ value: string }>('SELECT value FROM meta WHERE key = ?', ['kept'])?.value).toBe('yes')
    db.close()
  })

  it('moves a version 1 database to version 6, keeping its rows', () => {
    const db = openDb(':memory:')
    db.exec(SCHEMA_V1)
    db.exec('PRAGMA user_version = 1')
    db.run('INSERT INTO meta (key, value) VALUES (?, ?)', ['kept', 'yes'])
    ensureSchema(db)
    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(6)
    expect(db.get<{ value: string }>('SELECT value FROM meta WHERE key = ?', ['kept'])?.value).toBe('yes')
    const names = db.all<{ name: string }>('SELECT name FROM sqlite_master WHERE type = ?', ['table']).map((row) => row.name)
    expect(names).toEqual(expect.arrayContaining(['video_cache', 'video_progress', 'speaking_attempts']))
    db.close()
  })

  it('moves a version 2 database to version 6, keeping the dictation cache', () => {
    const db = openDb(':memory:')
    ensureSchema(db)
    // A version 2 file: the tables up to version 2, without the speaking attempts, saved results or role-plays
    db.exec('DROP TABLE speaking_attempts')
    db.exec('DROP TABLE role_play_sessions')
    db.exec('ALTER TABLE video_progress DROP COLUMN result_json')
    db.exec('PRAGMA user_version = 2')
    db.run('INSERT INTO meta (key, value) VALUES (?, ?)', ['kept', 'yes'])
    db.run(
      `INSERT INTO video_cache (id, title, channel, duration_sec, subtitle_kind, prepared_at, note, sentences)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      ['dQw4w9WgXcQ', 'A talk', 'TED', 60, 'auto', 1000, null, '[]'],
    )

    ensureSchema(db)

    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(6)
    expect(db.get<{ value: string }>('SELECT value FROM meta WHERE key = ?', ['kept'])?.value).toBe('yes')
    expect(db.get<{ title: string }>('SELECT title FROM video_cache WHERE id = ?', ['dQw4w9WgXcQ'])?.title).toBe('A talk')
    const names = db.all<{ name: string }>('SELECT name FROM sqlite_master WHERE type = ?', ['table']).map((row) => row.name)
    expect(names).toContain('speaking_attempts')
    db.close()
  })

  it('adds the fluency_json column to a version 3 database, keeping its rows', () => {
    const db = openDb(':memory:')
    db.exec(MIGRATE_V2_TO_V3)
    db.exec(VIDEO_PROGRESS_V4)
    db.exec('PRAGMA user_version = 3')
    db.run(
      `INSERT INTO speaking_attempts (id, lesson_id, prompt_id, created_at, duration_ms, audio_file, transcript, unclear_json,
         agent_id, transcriber_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        '0123456789abcdef',
        'working-around-the-world',
        'warm-up-1',
        1000,
        42_000,
        '0123456789abcdef.webm',
        'hello',
        '[]',
        'agent',
        'whisper',
      ],
    )

    ensureSchema(db)

    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(6)
    const columns = db.all<{ name: string }>('PRAGMA table_info(speaking_attempts)').map((row) => row.name)
    expect(columns).toContain('fluency_json')
    expect(
      db.get<{ fluency_json: string | null }>('SELECT fluency_json FROM speaking_attempts WHERE id = ?', ['0123456789abcdef'])
        ?.fluency_json,
    ).toBeNull()
    db.close()
  })

  it('refuses a database written by a newer server', () => {
    const db = openDb(':memory:')
    db.exec('PRAGMA user_version = 7')
    expect(() => ensureSchema(db)).toThrow('NEWER_SCHEMA')
    db.exec('PRAGMA user_version = 99')
    expect(() => ensureSchema(db)).toThrow('NEWER_SCHEMA')
    db.close()
  })

  it('adds the result_json column to a version 4 database, keeping its progress', () => {
    const db = openDb(':memory:')
    db.exec(VIDEO_PROGRESS_V4)
    db.exec('PRAGMA user_version = 4')
    db.run('INSERT INTO video_progress (video_id, position, correct, wrong, finished, updated_at) VALUES (?, ?, ?, ?, ?, ?)', [
      'dQw4w9WgXcQ',
      3,
      40,
      2,
      1,
      1000,
    ])

    ensureSchema(db)

    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(6)
    expect(
      db.get<{ position: number; result_json: string | null }>('SELECT position, result_json FROM video_progress WHERE video_id = ?', [
        'dQw4w9WgXcQ',
      ]),
    ).toEqual({ position: 3, result_json: null })
    db.close()
  })

  it('adds the role_play_sessions table and its index to a version 5 database', () => {
    const db = openDb(':memory:')
    ensureSchema(db)
    db.exec('DROP TABLE role_play_sessions')
    db.exec('PRAGMA user_version = 5')

    ensureSchema(db)

    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(6)
    const columns = db.all<{ name: string }>('PRAGMA table_info(role_play_sessions)').map((row) => row.name)
    expect(columns).toEqual([
      'id',
      'lesson_id',
      'role_play_id',
      'learner_role',
      'created_at',
      'scenario_json',
      'turns_json',
      'done',
      'feedback_json',
      'agent_id',
      'transcriber_id',
    ])
    const indexNames = db.all<{ name: string }>('SELECT name FROM sqlite_master WHERE type = ?', ['index']).map((row) => row.name)
    expect(indexNames).toContain('idx_role_play_sessions_lesson')
    db.close()
  })
})
