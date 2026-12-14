import type { Block, Lesson } from '../types'
import { ipa } from './translation-and-tech.ipa'

const VIDEO = 'c2DFg53Zhvw'
const MEDIA = '/lesson-media/esl-brains/translation-and-tech'

const photos: Block[] = [
  { kind: 'image', src: `${MEDIA}/street.png`, alt: 'Two women on a street looking at a phone and a map' },
  { kind: 'image', src: `${MEDIA}/hotel.png`, alt: 'A guest talking to a receptionist at a hotel desk' },
  { kind: 'image', src: `${MEDIA}/meeting.png`, alt: 'Three women in a business meeting looking at documents' },
  { kind: 'image', src: `${MEDIA}/restaurant.png`, alt: 'A waiter and a customer with a menu at a restaurant' },
]

const vocabularyInstruction =
  'Read the text about a modern type of translation and match the words and phrases in bold with the definitions below.'

const definitions: Block = {
  kind: 'list',
  items: [
    'A. situation in which you say something but people think you mean something else',
    'B. know who is talking by how they sound',
    'C. change words in one language to words in another',
    'D. technology that immediately tells you what someone says in another language',
    'E. not understand what someone means',
    'F. change spoken words to another language while someone talks',
    'G. technology that understands spoken words',
  ],
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G']

/** The phrases the debates practise: the lesson's vocabulary. */
const debatePhrases = [
  'real-time translation',
  'voice recognition',
  'translator',
  'misunderstanding',
  'misunderstand something',
  'translate something from … into …',
  'translate something in real time',
]

/**
 * A debate on one statement as a role-play with the AI: Student A argues for it and opens, Student B argues against it.
 * The material has no cards for the debate, so the cards are written here from its instruction.
 */
function debate(id: string, title: string, statement: string): Block {
  return {
    kind: 'role-play',
    id,
    title,
    scene: `A debate: ${statement.replace(/\.$/, '')}`,
    phrases: debatePhrases,
    roles: [
      {
        label: 'Student A',
        name: 'Supporter',
        goal: 'Argue for the statement, three arguments',
        card: `You agree with this statement: ${statement} You will start the debate.`,
        rules: [
          'Give three arguments for the statement, one at a time.',
          'Give a reason or an example for each argument.',
          "Answer your partner's point before you make a new one.",
        ],
        starts: true,
      },
      {
        label: 'Student B',
        name: 'Opponent',
        goal: 'Argue against the statement, three arguments',
        card: `You disagree with this statement: ${statement}`,
        rules: [
          "Answer each of your partner's arguments.",
          'Give three arguments against the statement, one at a time.',
          'Give a reason or an example for each argument.',
        ],
        starts: false,
      },
    ],
  }
}

export const translationAndTech: Lesson = {
  id: 'translation-and-tech',
  title: 'Translation and tech',
  date: '2026-12-14',
  collection: 'ESL Brains',
  ipa,
  vocabulary: [
    {
      text: 'real-time translation',
      vi: 'dịch trực tiếp, dịch ngay lập tức (công nghệ cho biết ngay người kia nói gì bằng ngôn ngữ khác)',
      example: 'Now, thanks to real-time translation, it looks like this problem is over.',
    },
    {
      text: 'translate your words in real time',
      vi: 'dịch lời bạn nói ngay trong lúc bạn đang nói',
      example: 'This new technology can translate your words in real time, so conversations can flow naturally.',
    },
    {
      text: 'voice recognition',
      vi: 'nhận dạng giọng nói (công nghệ hiểu lời nói)',
      example: 'An app uses voice recognition to understand what you say.',
    },
    {
      text: 'recognized your voice',
      vi: 'đã nhận ra giọng của bạn (biết ai đang nói qua giọng)',
      example: 'When it has recognized your voice, it quickly translates your words.',
    },
    {
      text: 'translate something from one language into another',
      vi: 'dịch cái gì từ ngôn ngữ này sang ngôn ngữ khác',
      example:
        'It knows many languages, including less common ones, so if you need to quickly translate something from one language into another, this tech is for you.',
    },
    {
      text: 'misunderstanding',
      vi: 'sự hiểu lầm',
      example: 'This can cause a misunderstanding or two.',
    },
    {
      text: 'misunderstand',
      vi: 'hiểu lầm, hiểu sai',
      example: "For example, when you say, 'That's cool!' the software might misunderstand it as 'That's cold!'.",
    },
    {
      text: 'phrase book',
      vi: 'sổ tay các câu nói thông dụng (cho người du lịch)',
      example: 'use a phrase book',
    },
    {
      text: 'use gestures',
      vi: 'dùng cử chỉ, điệu bộ',
      example: 'use gestures',
    },
    {
      text: 'translator',
      vi: 'người phiên dịch, phiên dịch viên',
      example: 'I would like you to function as a translator.',
    },
  ],
  slides: [
    {
      id: 'title',
      heading: 'Translation and tech',
      layout: 'cover',
      blocks: [],
    },
    {
      id: 'warm-up',
      heading: "Let's get started with a warm-up",
      instruction:
        "Look at the photos showing people in a foreign country where they don't speak the local language. Talk about the photos using the questions below.",
      blocks: [
        ...photos,
        {
          kind: 'speak',
          prompts: [
            { id: 'photos-saying', text: 'What do you think they are saying?' },
            { id: 'photos-understand', text: "What can they do if they can't understand each other?" },
            { id: 'photos-similar', text: 'Have you ever been in similar situations? Give more details.' },
            {
              id: 'photos-difficult',
              text: 'Which situation would be the most difficult to deal with? Which would be the easiest? Why?',
            },
          ],
        },
      ],
    },
    {
      id: 'ideas',
      heading: "Let's think!",
      instruction: 'Look at the ideas in the boxes and decide if the people in the photos could use any of them. Explain why.',
      blocks: [
        ...photos,
        {
          kind: 'list',
          items: [
            'use a phrase book',
            'point to things',
            'use gestures',
            'draw pictures',
            'smile a lot',
            'ask someone to translate for them',
            'use an app',
          ],
        },
        {
          kind: 'speak',
          prompts: [
            {
              id: 'ideas-photos',
              text: 'Look at the ideas in the boxes and decide if the people in the photos could use any of them. Explain why.',
            },
          ],
          targets: ['use a phrase book', 'point to things', 'use gestures', 'draw pictures', 'ask someone to translate for them'],
        },
      ],
    },
    {
      id: 'vocabulary-intro',
      heading: "Let's work with some vocabulary!",
      layout: 'section',
      blocks: [],
    },
    {
      id: 'vocabulary-1',
      heading: "Let's work with some vocabulary!",
      part: '1/3',
      instruction: vocabularyInstruction,
      blocks: [
        {
          kind: 'text',
          text: 'Have you ever tried talking to someone who only speaks a few words of your language, or none at all? Now, thanks to **real-time translation**, it looks like this problem is over. This new technology can **translate your words in real time**, so conversations can flow naturally.',
        },
        definitions,
        {
          kind: 'categorize',
          categories: LETTERS,
          items: [
            { text: 'real-time translation', answer: 'D' },
            { text: 'translate your words in real time', answer: 'F' },
          ],
        },
      ],
    },
    {
      id: 'vocabulary-2',
      heading: "Let's work with some vocabulary!",
      part: '2/3',
      instruction: vocabularyInstruction,
      blocks: [
        {
          kind: 'text',
          text: "Here's how it works. An app uses **voice recognition** to understand what you say. When it has **recognized your voice**, it quickly translates your words. It knows many languages, including less common ones, so if you need to quickly **translate something from one language into another**, this tech is for you.",
        },
        definitions,
        {
          kind: 'categorize',
          categories: LETTERS,
          items: [
            { text: 'voice recognition', answer: 'G' },
            { text: 'recognized your voice', answer: 'B' },
            { text: 'translate something from one language into another', answer: 'C' },
          ],
        },
      ],
    },
    {
      id: 'vocabulary-3',
      heading: "Let's work with some vocabulary!",
      part: '3/3',
      instruction: vocabularyInstruction,
      blocks: [
        {
          kind: 'text',
          text: "Of course, the technology isn't perfect and sometimes it might make a mistake, especially when people speak fast. This can cause **a misunderstanding** or two. For example, when you say, 'That's cool!' the software might **misunderstand** it as 'That's cold!'. But the technology is getting better and in a few years, we might not need human translators any more!",
        },
        definitions,
        {
          kind: 'categorize',
          categories: LETTERS,
          items: [
            { text: 'a misunderstanding', answer: 'A' },
            { text: 'misunderstand', answer: 'E' },
          ],
        },
      ],
    },
    {
      id: 'video-intro',
      heading: "In a moment, you'll watch a video about:",
      layout: 'section',
      blocks: [{ kind: 'text', text: 'real-time translation on ChatGPT' }],
    },
    {
      id: 'watch',
      heading: 'Watch the video',
      instruction: 'Watch the video about real-time translation on ChatGPT and answer the questions.',
      blocks: [
        { kind: 'video', youtubeId: VIDEO },
        {
          kind: 'questions',
          items: [
            { text: 'What languages does the app translate in the video?', answer: 'English and Italian' },
            {
              text: 'What question does the presenter ask the app to translate?',
              answer: 'If whales could talk, what would they tell us?',
            },
            { text: 'Does the app work well?', answer: 'Yes' },
          ],
        },
      ],
    },
    {
      id: 'prompt',
      heading: 'Complete the prompt',
      instruction: 'Look at the prompt given to ChatGPT in the video and complete each gap with one word.',
      blocks: [
        {
          kind: 'gap-text',
          text: 'I would like you to function as a [translator]. I have a friend here [who] only speaks Italian, and I only speak English, and every time you [hear] English, I want you to translate it [into|to] Italian, and if you [hear] Italian, I want you to translate it [back] to English. Is that good?',
        },
        { kind: 'text', text: 'Watch part of the video again (from 00:36 to 00:48) and check your ideas.' },
        { kind: 'video', youtubeId: VIDEO },
      ],
    },
    {
      id: 'translate',
      heading: "Let's practise!",
      instruction:
        'Translate the following questions into your first language. Then, ask an AI app to do the same and compare your answers. When talking to AI, use English only.',
      blocks: [
        {
          kind: 'list',
          items: [
            'A. If cats ruled the world, what laws might there be?',
            'B. Would you rather fly like a bird or run like a cheetah?',
            'C. Do you think AI will control the world in the future?',
          ],
        },
      ],
    },
    {
      id: 'talk',
      heading: "Let's talk!",
      instruction: 'Discuss the questions.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            { id: 'trust-device', text: 'Would you trust a translation device completely? Why/Why not?' },
            {
              id: 'business',
              text: "Which is better for business: a human translator, a real-time AI translation, or learning your business partner's language?",
            },
            { id: 'stop-learning', text: 'Would you stop learning English if translation technology was perfect?' },
            {
              id: 'change-lives',
              text: 'How might real-time translation change our social lives, career choices or travel plans?',
            },
          ],
        },
      ],
    },
    {
      id: 'problems',
      heading: "Let's think!",
      instruction: 'Give reasons for some possible problems with real-time translation. Use different phrases from the box.',
      blocks: [
        {
          kind: 'list',
          items: [
            'misunderstanding',
            'misunderstand something',
            'real-time translation',
            'recognize your voice/words/…',
            'translate something from … into …',
            'translate something in real time',
            'voice recognition',
          ],
        },
        {
          kind: 'text',
          text: "EXAMPLE The app is translating people's names in my language to words in English.\nMaybe the app doesn't recognize some names in your language.",
        },
        {
          kind: 'questions',
          items: [
            {
              text: 'A. The app keeps giving me results in the wrong language.',
              answer: "Maybe it's trying to translate from Spanish into Italian instead of English.",
            },
            {
              text: 'B. The app translated my joke but nobody laughed.',
              answer:
                "It probably misunderstood part of the joke. It's often difficult to translate humour from one language into another.",
            },
            {
              text: 'C. It takes a long time before I hear the translation.',
              answer: "Real-time translation needs a good internet connection. Maybe it's a bit slow today.",
            },
            {
              text: 'D. The app keeps asking me to repeat what I said.',
              answer: "Perhaps the voice recognition isn't working very well. You should check your microphone.",
            },
            {
              text: 'E. The app has some problems when I speak for a long time.',
              answer: 'Maybe the app can only translate short sentences in real time.',
            },
            {
              text: 'F. The waiter looked really angry when he heard the translation.',
              answer: 'There was probably a misunderstanding caused by the translation.',
            },
          ],
        },
      ],
    },
    {
      id: 'debate',
      heading: "Let's think!",
      instruction: 'List arguments for and against each statement. Then, choose one statement and have a debate.',
      blocks: [
        {
          kind: 'table',
          columns: ['Statement', 'For', 'Against'],
          rows: ['A. Technology helps us communicate better.', 'B. People will soon stop learning foreign languages.'],
        },
        debate('debate-communicate', 'Debate A', 'Technology helps us communicate better.'),
        debate('debate-languages', 'Debate B', 'People will soon stop learning foreign languages.'),
      ],
    },
    {
      id: 'thanks',
      heading: 'THANKS!',
      layout: 'cover',
      blocks: [],
    },
  ],
}
