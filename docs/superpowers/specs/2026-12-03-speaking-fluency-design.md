# Speaking fluency: measured pace and pauses

## Why

The grader only reads the transcript, so "Length and flow" is judged from text. The recording itself says how fast the
learner spoke and where they stopped. Measuring that gives the grader and the learner real numbers.

## What

- Each attempt keeps a **fluency** measure taken from its recording: seconds of speech (the recording minus the silence
  at its start and end), words per minute over that speech, and the pauses inside it of 1 second or more (how many, and
  the longest).
- The grading prompt gets these numbers and grades `coherence` ("Length and flow") with them. The four criteria stay
  as they are (old attempts must still render).
- The feedback shows one line under the score: `Pace 112 words/min · 24 s of speech · 2 pauses over 1 s (longest 2.4 s)`
  (no pause part when there are none).
- An attempt without a measure (older attempts, a `command` transcriber, a failed measure, a silent recording) shows no
  line and is graded as before. A failed measure never fails the attempt.

## How

- `whisper-cpp` transcriber: after ffmpeg writes the 16 kHz WAV, run
  `ffmpeg -hide_banner -i <wav> -af silencedetect=noise=-35dB:d=0.3 -f null -` through `runTool`. ffmpeg prints to
  stderr `Duration: 00:01:33.96, …` and lines `silence_start: 0.901938` / `silence_end: 1.343 | silence_duration: 0.442`.
  A trailing `silence_start` may have no end (silence to the end of the file).
- From those: total = Duration; leading silence = a silence starting at or before 0.05 s; trailing silence = a silence
  with no end, or ending at or after total − 0.05 s; speech = total − leading − trailing; pauses = the other silences
  with a duration of 1 s or more.
- `Transcript` gains an optional `timing: { totalMs, speechMs, pausesMs: number[] }`.
- The speaking service turns it into `Fluency`: words = the transcript's words with a letter or digit, silence markers
  removed; words per minute rounded to a whole number; seconds rounded to one decimal. Speech under 1 s gives no measure.
- Storage: schema version 4 adds a nullable `fluency_json` column to `speaking_attempts`.

## Approaches considered

- **whisper token timestamps:** already in the JSON, but without DTW they are estimates that absorb pauses. Rejected.
- **ffmpeg silencedetect (chosen):** measures the audio itself, with the ffmpeg the transcriber already runs.
- **A fifth "fluency" criterion:** would break the four-criterion feedback of saved attempts. Rejected; the numbers feed
  `coherence` instead.
