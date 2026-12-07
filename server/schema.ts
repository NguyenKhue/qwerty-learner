import type { Db } from './adapter'

/** The schema version this server knows; `PRAGMA user_version` holds the version of a file. */
export const SCHEMA_VERSION = 6

/** Version 1: every table and index of the app's data. */
export const SCHEMA_V1 = `
  CREATE TABLE word_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    word TEXT NOT NULL,
    timestamp INTEGER NOT NULL,
    dict TEXT NOT NULL,
    chapter INTEGER,
    wrong_count INTEGER NOT NULL,
    timing TEXT NOT NULL,
    mistakes TEXT NOT NULL
  );
  CREATE INDEX idx_word_records_timestamp ON word_records (timestamp);
  CREATE INDEX idx_word_records_dict_word ON word_records (dict, word);
  CREATE INDEX idx_word_records_wrong_count ON word_records (wrong_count);
  CREATE INDEX idx_word_records_dict_chapter ON word_records (dict, chapter);

  CREATE TABLE chapter_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dict TEXT NOT NULL,
    chapter INTEGER,
    timestamp INTEGER NOT NULL,
    time REAL NOT NULL,
    correct_count INTEGER NOT NULL,
    wrong_count INTEGER NOT NULL,
    word_count INTEGER NOT NULL,
    correct_word_indexes TEXT NOT NULL,
    word_number INTEGER NOT NULL,
    word_record_ids TEXT NOT NULL
  );
  CREATE INDEX idx_chapter_records_dict_chapter ON chapter_records (dict, chapter);
  CREATE INDEX idx_chapter_records_timestamp ON chapter_records (timestamp);

  CREATE TABLE review_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dict TEXT NOT NULL,
    position INTEGER NOT NULL,
    create_time INTEGER NOT NULL,
    is_finished INTEGER NOT NULL,
    words TEXT NOT NULL
  );
  CREATE INDEX idx_review_records_dict ON review_records (dict);

  CREATE TABLE custom_dicts (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    words TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );
  CREATE INDEX idx_custom_dicts_created_at ON custom_dicts (created_at);

  CREATE TABLE card_progress (
    dict TEXT NOT NULL,
    word TEXT NOT NULL,
    state TEXT NOT NULL,
    due INTEGER NOT NULL,
    interval REAL NOT NULL,
    ease REAL NOT NULL,
    reps INTEGER NOT NULL,
    lapses INTEGER NOT NULL,
    first_seen INTEGER NOT NULL,
    last_reviewed INTEGER NOT NULL,
    PRIMARY KEY (dict, word)
  );
  CREATE INDEX idx_card_progress_dict_due ON card_progress (dict, due);

  CREATE TABLE review_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    at INTEGER NOT NULL,
    dict TEXT NOT NULL,
    word TEXT NOT NULL,
    kind TEXT NOT NULL,
    grade TEXT
  );
  CREATE INDEX idx_review_log_at ON review_log (at);
  CREATE INDEX idx_review_log_dict ON review_log (dict);

  CREATE TABLE meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`

/** Version 2: the dictation cache (a prepared video and its sentences) and the learner's progress in each video. */
const MIGRATE_V1_TO_V2 = `
  CREATE TABLE video_cache (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    channel TEXT NOT NULL,
    duration_sec REAL NOT NULL,
    subtitle_kind TEXT NOT NULL,
    prepared_at INTEGER NOT NULL,
    note TEXT,
    sentences TEXT NOT NULL
  );

  CREATE TABLE video_progress (
    video_id TEXT PRIMARY KEY,
    position INTEGER NOT NULL,
    correct INTEGER NOT NULL,
    wrong INTEGER NOT NULL,
    finished INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );
`

/** Version 3: every attempt of a spoken answer, with its transcript and the feedback it was given. */
export const MIGRATE_V2_TO_V3 = `
  CREATE TABLE speaking_attempts (
    id TEXT PRIMARY KEY,
    lesson_id TEXT NOT NULL,
    prompt_id TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    duration_ms INTEGER NOT NULL,
    audio_file TEXT NOT NULL,
    transcript TEXT NOT NULL,
    unclear_json TEXT NOT NULL,
    feedback_json TEXT,
    agent_id TEXT NOT NULL,
    transcriber_id TEXT NOT NULL
  );
  CREATE INDEX idx_speaking_attempts_lesson_prompt_created ON speaking_attempts (lesson_id, prompt_id, created_at);
`

/** Version 4: the measured fluency of a spoken attempt, when its recording was measured. Older attempts keep null. */
export const MIGRATE_V3_TO_V4 = 'ALTER TABLE speaking_attempts ADD COLUMN fluency_json TEXT;'

/** Version 5: the finish screen of a video's last finished run, so it can be shown again. Older progress keeps null. */
export const MIGRATE_V4_TO_V5 = 'ALTER TABLE video_progress ADD COLUMN result_json TEXT;'

/** Version 6: role-plays practised with the AI, each conversation with its cards, its lines and the feedback at the end. */
export const MIGRATE_V5_TO_V6 = `
  CREATE TABLE role_play_sessions (
    id TEXT PRIMARY KEY,
    lesson_id TEXT NOT NULL,
    role_play_id TEXT NOT NULL,
    learner_role TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    scenario_json TEXT NOT NULL,
    turns_json TEXT NOT NULL,
    done INTEGER NOT NULL,
    feedback_json TEXT,
    agent_id TEXT NOT NULL,
    transcriber_id TEXT NOT NULL
  );
  CREATE INDEX idx_role_play_sessions_lesson ON role_play_sessions (lesson_id, created_at);
`

/** Forward-only steps: entry `n` moves a database from version `n` to `n + 1`. */
const MIGRATIONS: Record<number, string> = {
  1: MIGRATE_V1_TO_V2,
  2: MIGRATE_V2_TO_V3,
  3: MIGRATE_V3_TO_V4,
  4: MIGRATE_V4_TO_V5,
  5: MIGRATE_V5_TO_V6,
}

/**
 * Creates the tables of a fresh database and moves an older one forward.
 * A file written by a newer server is refused with `NEWER_SCHEMA`.
 */
export function ensureSchema(db: Db): void {
  const version = db.get<{ user_version: number }>('PRAGMA user_version')?.user_version ?? 0
  if (version > SCHEMA_VERSION) throw new Error('NEWER_SCHEMA')
  if (version === SCHEMA_VERSION) return
  db.transaction(() => {
    let current = version
    if (current === 0) {
      db.exec(SCHEMA_V1)
      current = 1
    }
    for (; current < SCHEMA_VERSION; current++) db.exec(MIGRATIONS[current])
    db.exec(`PRAGMA user_version = ${SCHEMA_VERSION}`)
  })
}
