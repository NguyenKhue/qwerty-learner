/** One sentence of a video: when it is spoken (seconds), what is said, and its Vietnamese translation when there is one. */
export type DictationSentence = { start: number; end: number; en: string; vi?: string; viSource?: 'youtube' | 'ai' | 'manual' }

/** How far the learner got in a video. `position` is the index of the next sentence to type. */
/** A sentence of a saved result, by its position and its English (positions move when sentences are merged or split). */
export type SavedSentence = { index: number; en: string }

/** The finish screen of the last finished run of a video, kept so it can be shown again after a reload. */
export type SavedDictationResult = {
  completed: number
  typed: number
  wrong: number
  accuracy: number
  wpm: number
  ms: number
  /** The sentences to review, most mistakes first, at most 50 */
  missed: (SavedSentence & { wrong: number; peeked: boolean })[]
  missedMore: number
  /** Every sentence with a mistake, in video order, for Practise mistakes */
  retry: SavedSentence[]
}

export type VideoProgress = {
  position: number
  correct: number
  wrong: number
  finished: boolean
  updatedAt: number
  result?: SavedDictationResult
}

/** A prepared video as it is cached in the data folder. */
export type DictationVideo = {
  id: string
  title: string
  channel: string
  durationSec: number
  /** Who wrote the subtitles: people, YouTube's recognition, or Whisper on this computer (the video had none). */
  subtitleKind: 'manual' | 'auto' | 'whisper'
  sentences: DictationSentence[]
  preparedAt: number
  /** Why some sentences have no Vietnamese, when that happened (for example the translation tool was missing). */
  note?: string
  progress?: VideoProgress
}

/** A prepared video in a list, without its sentences. */
export type DictationVideoSummary = Omit<DictationVideo, 'sentences'> & { sentenceCount: number }

export type DictationErrorCode =
  | 'NO_YTDLP'
  | 'NO_SUBTITLES'
  | 'FETCH_FAILED'
  | 'TIMEOUT'
  | 'BAD_VIDEO'
  | 'RATE_LIMITED'
  | 'TRANSCRIBE_FAILED'

/** Where the preparation of a video stands. A cached video is `ready`; a failed one stays `error` until it is prepared again. */
export type DictationStatus = {
  state: 'idle' | 'running' | 'ready' | 'error'
  step?: 'subtitles' | 'transcribing' | 'sentences' | 'translating'
  error?: { code: DictationErrorCode; message: string }
}
