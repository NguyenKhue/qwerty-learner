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
]

describe('ensureSchema', () => {
  it('creates every table and index at version 4', () => {
    const db = openDb(':memory:')
    ensureSchema(db)
    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(4)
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
    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(4)
    expect(db.get<{ value: string }>('SELECT value FROM meta WHERE key = ?', ['kept'])?.value).toBe('yes')
    db.close()
  })

  it('moves a version 1 database to version 4, keeping its rows', () => {
    const db = openDb(':memory:')
    db.exec(SCHEMA_V1)
    db.exec('PRAGMA user_version = 1')
    db.run('INSERT INTO meta (key, value) VALUES (?, ?)', ['kept', 'yes'])
    ensureSchema(db)
    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(4)
    expect(db.get<{ value: string }>('SELECT value FROM meta WHERE key = ?', ['kept'])?.value).toBe('yes')
    const names = db.all<{ name: string }>('SELECT name FROM sqlite_master WHERE type = ?', ['table']).map((row) => row.name)
    expect(names).toEqual(expect.arrayContaining(['video_cache', 'video_progress', 'speaking_attempts']))
    db.close()
  })

  it('moves a version 2 database to version 4, keeping the dictation cache', () => {
    const db = openDb(':memory:')
    ensureSchema(db)
    // A version 2 file: the tables up to version 2, without the speaking attempts
    db.exec('DROP TABLE speaking_attempts')
    db.exec('PRAGMA user_version = 2')
    db.run('INSERT INTO meta (key, value) VALUES (?, ?)', ['kept', 'yes'])
    db.run(
      `INSERT INTO video_cache (id, title, channel, duration_sec, subtitle_kind, prepared_at, note, sentences)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      ['dQw4w9WgXcQ', 'A talk', 'TED', 60, 'auto', 1000, null, '[]'],
    )

    ensureSchema(db)

    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(4)
    expect(db.get<{ value: string }>('SELECT value FROM meta WHERE key = ?', ['kept'])?.value).toBe('yes')
    expect(db.get<{ title: string }>('SELECT title FROM video_cache WHERE id = ?', ['dQw4w9WgXcQ'])?.title).toBe('A talk')
    const names = db.all<{ name: string }>('SELECT name FROM sqlite_master WHERE type = ?', ['table']).map((row) => row.name)
    expect(names).toContain('speaking_attempts')
    db.close()
  })

  it('adds the fluency_json column to a version 3 database, keeping its rows', () => {
    const db = openDb(':memory:')
    db.exec(MIGRATE_V2_TO_V3)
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

    expect(db.get<{ user_version: number }>('PRAGMA user_version')?.user_version).toBe(4)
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
    db.exec('PRAGMA user_version = 5')
    expect(() => ensureSchema(db)).toThrow('NEWER_SCHEMA')
    db.exec('PRAGMA user_version = 99')
    expect(() => ensureSchema(db)).toThrow('NEWER_SCHEMA')
    db.close()
  })
})
