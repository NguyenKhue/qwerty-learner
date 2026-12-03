import type { TimedSegment } from '../providers/types'
import type { SubtitleFile } from './youtube'

/**
 * Writes Whisper's timed segments as a YouTube json3 subtitle file: one event per segment, one seg per word with its offset from
 * the segment's start, so the sentences are built and timed exactly as for YouTube's own word-timed subtitles.
 */
export function segmentsToJson3(segments: TimedSegment[]): SubtitleFile {
  const events = segments.map((segment) => ({
    tStartMs: segment.startMs,
    dDurationMs: Math.max(0, segment.endMs - segment.startMs),
    segs: segment.words.map((word, i) => ({
      utf8: i === 0 ? word.text : ` ${word.text}`,
      tOffsetMs: Math.max(0, word.startMs - segment.startMs),
    })),
  }))
  return { text: JSON.stringify({ events }), format: 'json3' }
}
