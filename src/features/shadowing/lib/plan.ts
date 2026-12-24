export type ShadowingVideo = {
  youtubeId: string
  title: string
  channel: string
  /** As YouTube shows it ("12:59") */
  length: string
  /** The part to shadow, in seconds: one person speaking without a break. The video opens there. */
  part?: { from: number; to: number }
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
const CONAN = "Team Coco (Conan O'Brien)"

const VIDEOS = {
  whatDidYouDo: { youtubeId: 'UNnzPydhQXU', title: 'What did you do today?', channel: RACHEL, length: '11:20' },
  breakfast: { youtubeId: 'cEda3liHF1U', title: 'Breakfast', channel: RACHEL, length: '6:56' },
  eveningPlans: { youtubeId: 'j8_fY2m3NG4', title: 'Evening plans', channel: RACHEL, length: '7:17' },
  iphoneReview: {
    youtubeId: 'rng_yUSwrgU',
    title: 'iPhone 17 review',
    channel: 'Marques Brownlee (MKBHD)',
    length: '11:20',
    part: { from: 136, to: 177 },
  },
  anneHathaway: {
    youtubeId: 'ocGJWc2F1Yk',
    title: 'Anne Hathaway and the raccoons',
    channel: 'The Tonight Show (Jimmy Fallon)',
    length: '10:23',
    part: { from: 310, to: 375 },
  },
  danLevy: {
    youtubeId: 'z5s6NzpEskY',
    title: 'Dan Levy on his driving tests',
    channel: 'Jimmy Kimmel Live',
    length: '15:20',
    part: { from: 446, to: 495 },
  },
  conanKorean: { youtubeId: 'bt90VCye6Vk', title: 'Conan learns Korean', channel: CONAN, length: '7:18' },
  conanStepdance: { youtubeId: 'n4_7qY0IEno', title: 'Conan learns to stepdance', channel: CONAN, length: '8:20' },
  conanInterns: { youtubeId: 'ffVbnPjl86A', title: 'Conan hangs out with his interns', channel: CONAN, length: '9:16' },
  confident: { youtubeId: 'on1L_jblaw8', title: 'How to look and sound confident', channel: 'TED (Cara Hale Alter)', length: '16:28' },
  listen: {
    youtubeId: 'eIho2S0ZahI',
    title: 'How to speak so that people want to listen',
    channel: 'TED (Julian Treasure)',
    length: '9:58',
  },
} satisfies Record<string, ShadowingVideo>

/** Seconds as YouTube shows them ("7:26"). */
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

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
      title: 'Mark the pauses',
      video: videos.shadow,
      steps: [
        'Play the suggested part twice without subtitles.',
        'Turn the subtitles on and write the part down.',
        'Mark the pauses with / and underline the stressed words.',
        'Repeat it sentence by sentence.',
      ],
    },
    {
      title: 'Speak along',
      video: videos.shadow,
      steps: [
        'Use the same part as yesterday.',
        'Speak along, about half a second behind the speaker.',
        'Slow the video down to 0.75 if it is too fast.',
      ],
    },
    {
      title: 'Copy the face and hands',
      video: videos.shadow,
      steps: [
        'Use the same part again.',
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
        'Film yourself saying the same part, with the technique from yesterday.',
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

/** The plan, in order: one clear speaker first, then stories from talk shows. Add a week at the end to make it longer. */
export const WEEKS: ShadowingWeek[] = [
  {
    id: 'week-1',
    title: 'Week 1',
    goal: 'Copy one clear speaker: a tech review.',
    days: buildDays({
      sounds: VIDEOS.whatDidYouDo,
      shadow: VIDEOS.iphoneReview,
      technique: VIDEOS.confident,
      relax: VIDEOS.conanKorean,
    }),
  },
  {
    id: 'week-2',
    title: 'Week 2',
    goal: 'Tell a funny story like a talk show guest.',
    days: buildDays({
      sounds: VIDEOS.breakfast,
      shadow: VIDEOS.anneHathaway,
      technique: VIDEOS.listen,
      relax: VIDEOS.conanStepdance,
    }),
  },
  {
    id: 'week-3',
    title: 'Week 3',
    goal: 'Tell another story at natural speed.',
    days: buildDays({
      sounds: VIDEOS.eveningPlans,
      shadow: VIDEOS.danLevy,
      technique: VIDEOS.confident,
      relax: VIDEOS.conanInterns,
    }),
  },
]
