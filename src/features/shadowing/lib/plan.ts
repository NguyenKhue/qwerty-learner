export type ShadowingVideo = {
  youtubeId: string
  title: string
  channel: string
  /** As YouTube shows it ("12:59") */
  length: string
}

export type ShadowingDay = {
  title: string
  video: ShadowingVideo
  /** What to do, in order; one short instruction each */
  steps: string[]
}

export type ShadowingWeek = {
  /** Progress is saved under it, so keep it once the week is in use */
  id: string
  title: string
  /** One line on what the week is for */
  goal: string
  /** Seven days */
  days: ShadowingDay[]
}

const RACHEL = "Rachel's English"
const VANESSA = 'Speak English With Vanessa'

const VIDEOS = {
  whatDidYouDo: { youtubeId: 'UNnzPydhQXU', title: 'What did you do today?', channel: RACHEL, length: '11:20' },
  breakfast: { youtubeId: 'cEda3liHF1U', title: 'Breakfast', channel: RACHEL, length: '6:56' },
  eveningPlans: { youtubeId: 'j8_fY2m3NG4', title: 'Evening plans', channel: RACHEL, length: '7:17' },
  repeatWithMe: { youtubeId: 'k9BL1-eq1Fw', title: 'Repeat with me', channel: VANESSA, length: '12:59' },
  morningRoutine: { youtubeId: 'BZObLA7OxX8', title: 'Talk about your morning routine', channel: VANESSA, length: '14:21' },
  conversation1: { youtubeId: 'N5dKOWSHils', title: 'Real English conversation', channel: VANESSA, length: '26:23' },
  conversation2: { youtubeId: 'iRKGHkY-u50', title: 'Real English conversation (advanced)', channel: VANESSA, length: '23:16' },
  conversation3: { youtubeId: 'Cssamh2kshM', title: 'Real English conversation (advanced, longer)', channel: VANESSA, length: '34:01' },
  confident: { youtubeId: 'on1L_jblaw8', title: 'How to look and sound confident', channel: 'TED (Cara Hale Alter)', length: '16:28' },
  listen: {
    youtubeId: 'eIho2S0ZahI',
    title: 'How to speak so that people want to listen',
    channel: 'TED (Julian Treasure)',
    length: '9:58',
  },
} satisfies Record<string, ShadowingVideo>

/** The week every week follows: hear the sounds, shadow one part for three days, add a technique, film yourself, rest. */
function buildDays(videos: { sounds: ShadowingVideo; shadow: ShadowingVideo; technique: ShadowingVideo; relax: ShadowingVideo }) {
  const days: ShadowingDay[] = [
    {
      title: 'Hear the linking',
      video: videos.sounds,
      steps: [
        'Watch the video once.',
        'Write down 3 places where words link together or the speaker pauses.',
        'Say those 3 places out loud.',
      ],
    },
    {
      title: 'Choose one minute and mark it',
      video: videos.shadow,
      steps: [
        'Choose a part of about 1 minute.',
        'Listen twice without subtitles.',
        'Mark the pauses with / and underline the stressed words.',
        'Repeat it sentence by sentence.',
      ],
    },
    {
      title: 'Speak along',
      video: videos.shadow,
      steps: [
        'Use the same minute as yesterday.',
        'Speak along, about half a second behind the speaker.',
        'Slow the video down to 0.75 if it is too fast.',
      ],
    },
    {
      title: 'Copy the face and hands',
      video: videos.shadow,
      steps: [
        'Use the same minute again.',
        'Watch it once with the sound off: look at the hands, eyes and face.',
        'Speak along and copy the gestures too.',
      ],
    },
    {
      title: 'Learn one technique',
      video: videos.technique,
      steps: ['Watch the talk.', 'Choose only one technique to try.', 'Use it in 3 sentences about your day.'],
    },
    {
      title: 'Film yourself',
      video: videos.shadow,
      steps: [
        'Film yourself saying the same minute, with the technique from yesterday.',
        'Compare it with the original.',
        'Write down one thing to improve next week. Keep the video.',
      ],
    },
    {
      title: 'Just listen',
      video: videos.relax,
      steps: ['Listen for fun. You do not need to understand everything.'],
    },
  ]
  return days
}

/** The plan, in order. Add a week at the end to make it longer. */
export const WEEKS: ShadowingWeek[] = [
  {
    id: 'week-1',
    title: 'Week 1',
    goal: 'Copy clear sentences, one at a time.',
    days: buildDays({
      sounds: VIDEOS.whatDidYouDo,
      shadow: VIDEOS.repeatWithMe,
      technique: VIDEOS.confident,
      relax: VIDEOS.conversation1,
    }),
  },
  {
    id: 'week-2',
    title: 'Week 2',
    goal: 'Talk about yourself and your day.',
    days: buildDays({
      sounds: VIDEOS.breakfast,
      shadow: VIDEOS.morningRoutine,
      technique: VIDEOS.listen,
      relax: VIDEOS.conversation2,
    }),
  },
  {
    id: 'week-3',
    title: 'Week 3',
    goal: 'Shadow a real conversation at natural speed.',
    days: buildDays({
      sounds: VIDEOS.eveningPlans,
      shadow: VIDEOS.conversation1,
      technique: VIDEOS.confident,
      relax: VIDEOS.conversation3,
    }),
  },
]
