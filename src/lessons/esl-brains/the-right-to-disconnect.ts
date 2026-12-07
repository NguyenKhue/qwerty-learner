import type { Lesson } from '../types'
import { ipa } from './the-right-to-disconnect.ipa'

const VIDEO = 'v383ykY73EI'

const summaries = [
  "A. Employees don't have to respond when their boss contacts them outside of working hours.",
  "B. Employees have to turn off their work computers and smartphones and can't be online after working hours.",
  "C. Managers aren't allowed to contact employees outside working hours.",
]

const phraseBox = [
  "I'm afraid I can't…",
  "I'll get back to you once…",
  "Let's schedule this for…",
  'Could we… instead?',
  "I'll handle it/them…",
  'Do you mind if I…?',
  'Can this wait until…?',
]

const rolePlayInstruction =
  'Work in pairs. You will get cards. Read the information on your card and do the role-play. Use the phrases in the box.'

const sayNoRules = ['Say no every time your partner asks you to do it.', 'Give a different reason each time.']
const askRules = [
  'Make your request three times.',
  'Each time, give a different reason or add new information.',
  "Listen to your partner's reasons and respond to them.",
]

export const theRightToDisconnect: Lesson = {
  id: 'the-right-to-disconnect',
  title: 'The right to disconnect',
  date: '2026-12-03',
  collection: 'ESL Brains',
  ipa,
  vocabulary: [
    {
      text: 'right to disconnect',
      vi: 'quyền ngắt kết nối (không phải làm việc ngoài giờ)',
      example: "You are going to watch a video about the 'right to disconnect' law.",
    },
    {
      text: 'work-life balance',
      vi: 'cân bằng công việc và cuộc sống',
      example: 'Read the list and choose the three features which are most important for a good work-life balance.',
    },
    {
      text: 'unreasonable',
      vi: 'vô lý, quá đáng (đòi hỏi quá nhiều)',
      example: 'Will all contact from employers outside working hours be considered unreasonable?',
    },
    {
      text: "I'm afraid I can't",
      vi: 'tôi e là tôi không thể',
      example: "I'm afraid I can't respond right now. I'm in a meeting.",
    },
    {
      text: 'get back to you',
      vi: 'liên lạc lại với bạn sau',
      example: "I'll get back to you once I'm at work. I've already left the office.",
    },
    {
      text: 'schedule this for',
      vi: 'lên lịch việc này vào',
      example: "Let's schedule this for tomorrow. I'm free at 3 p.m.",
    },
    {
      text: 'instead',
      vi: 'thay vào đó',
      example: "Could we discuss this tomorrow instead? I'm busy now.",
    },
    {
      text: 'handle it',
      vi: 'xử lý việc đó',
      example: "I'll handle it in the morning. I'll have some time after the team meeting.",
    },
    {
      text: 'do you mind if I',
      vi: 'bạn có phiền không nếu tôi',
      example: "Do you mind if I take a look at it during office hours? It's already 9 p.m.",
    },
    {
      text: 'can this wait until',
      vi: 'việc này có thể đợi đến khi',
      example: "Can this wait until I'm back from holiday? As we agreed, I'll be at the office on Monday.",
    },
  ],
  slides: [
    {
      id: 'title',
      heading: 'The right to disconnect',
      layout: 'cover',
      blocks: [],
    },
    {
      id: 'warm-up',
      heading: "Let's get started with a warm-up",
      instruction: 'Read the list and choose the three features which are most important for a good work-life balance.',
      blocks: [
        {
          kind: 'list',
          items: [
            'working no more than eight hours a day',
            'having enough time to meet up with friends or spend time with family',
            'having time for hobbies',
            'commuting for no more than half an hour',
            'not checking work emails or messages outside working hours',
            'leaving your work computer at the office',
          ],
        },
        {
          kind: 'speak',
          prompts: [
            {
              id: 'three-features',
              text: 'Read the list and choose the three features which are most important for a good work-life balance.',
            },
          ],
        },
      ],
    },
    {
      id: 'video-intro',
      heading: "In a moment, you'll watch a video about:",
      layout: 'section',
      blocks: [{ kind: 'text', text: "the 'right to disconnect' law\n\nBut first…" }],
    },
    {
      id: 'summaries',
      heading: 'Choose the summary',
      instruction:
        "You are going to watch a video about the 'right to disconnect' law. Look at the summaries and choose the one you think describes the law.",
      blocks: [
        { kind: 'list', items: summaries },
        { kind: 'text', text: '**disconnect:** stop thinking about work and doing work-related things' },
      ],
    },
    {
      id: 'watch',
      heading: 'Watch the video',
      instruction: 'Watch the video and check your answer.',
      blocks: [
        { kind: 'video', youtubeId: VIDEO },
        {
          kind: 'tick',
          items: [
            { text: summaries[0], correct: true },
            { text: summaries[1], correct: false },
            { text: summaries[2], correct: false },
          ],
        },
      ],
    },
    {
      id: 'watch-again-1',
      heading: 'Watch the video again',
      part: '1/2',
      instruction: 'Watch the video again and choose the correct answers.',
      blocks: [
        { kind: 'video', youtubeId: VIDEO },
        {
          kind: 'tick',
          items: [
            { text: "1. Yes, it's new in Australia.", correct: false },
            { text: '2. No, big businesses have had to follow it for a year.', correct: true },
            { text: "3. No, it's an old law that has been updated.", correct: false },
            { text: '1. Yes, all contact is unreasonable.', correct: false },
            { text: '2. It depends on the job.', correct: true },
            { text: '3. Only contact made after 10 p.m.', correct: false },
          ],
          groups: [
            { label: 'A. Is this a new law?', items: [0, 1, 2] },
            { label: 'B. Will all contact from employers outside working hours be considered unreasonable?', items: [3, 4, 5] },
          ],
        },
        { kind: 'text', text: "**unreasonable:** not acceptable because it's asking or expecting too much" },
      ],
    },
    {
      id: 'watch-again-2',
      heading: 'Watch the video again',
      part: '2/2',
      instruction: 'Watch the video again and choose the correct answers.',
      blocks: [
        { kind: 'video', youtubeId: VIDEO },
        {
          kind: 'tick',
          items: [
            { text: '1. It will make doing business more difficult.', correct: true },
            { text: "2. It's fair to employees.", correct: false },
            { text: '3. Companies will lose money because of it.', correct: false },
          ],
          groups: [{ label: 'C. What do people say about the new law?', items: [0, 1, 2] }],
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
            { id: 'good-idea', text: 'Do you think this law is a good idea? Why/Why not?' },
            {
              id: 'your-country',
              text: 'Is there a similar law in your country? If yes, how does it work in your industry? If not, would it work in your industry?',
            },
            { id: 'big-businesses', text: 'Why do you think the law was introduced for big businesses first?' },
            {
              id: 'better-balance',
              text: 'Could the law help workers have a better work-life balance? What else can companies do to help workers balance work and life well?',
            },
            { id: 'protect-time', text: 'What can employees do to protect their personal time?' },
            {
              id: 'boss-asks',
              text: "If your boss asked you to work outside of your working hours and you didn't want to do it, what would you say to them?",
            },
          ],
        },
      ],
    },
    {
      id: 'vocabulary',
      heading: "Let's work with some vocabulary!",
      instruction: 'Read the statements and choose the correct follow-up.',
      blocks: [
        {
          kind: 'tick',
          items: [
            { text: "I'm in a meeting.", correct: true },
            { text: 'What do you need?', correct: false },
            { text: "I'm still in the office.", correct: false },
            { text: "I've already left the office.", correct: true },
            { text: "I'm free at 3 p.m.", correct: true },
            { text: 'I have a lot of meetings tomorrow.', correct: false },
            { text: "I'm busy now.", correct: true },
            { text: "I don't want to talk about it.", correct: false },
            { text: "I'll have some time after the team meeting.", correct: true },
            { text: 'I will be busy all day.', correct: false },
            { text: "I'm online now.", correct: false },
            { text: "It's already 9 p.m.", correct: true },
            { text: "I'll have some time this afternoon.", correct: false },
            { text: "As we agreed, I'll be at the office on Monday.", correct: true },
          ],
          groups: [
            { label: "A. I'm afraid I can't respond right now.", items: [0, 1] },
            { label: "B. I'll get back to you once I'm at work.", items: [2, 3] },
            { label: "C. Let's schedule this for tomorrow.", items: [4, 5] },
            { label: 'D. Could we discuss this tomorrow instead?', items: [6, 7] },
            { label: "E. I'll handle it in the morning.", items: [8, 9] },
            { label: 'F. Do you mind if I take a look at it during office hours?', items: [10, 11] },
            { label: "G. Can this wait until I'm back from holiday?", items: [12, 13] },
          ],
        },
      ],
    },
    {
      id: 'practice-1',
      heading: "Let's practice!",
      part: '1/2',
      instruction: 'Read the situations (A-G) and complete the responses with your own ideas.',
      blocks: [
        {
          kind: 'questions',
          items: [
            {
              text: 'A. Your manager asks you to check your email at weekends. You: Do you mind if I …?',
              answer: 'Do you mind if I reply during office hours?',
            },
            {
              text: 'B. It\'s your day off, and your employee texts you saying, "Can you send me that document now?" You: Can this wait until …?',
              answer: "Can this wait until I'm back in the office?",
            },
            {
              text: "C. You're in a meeting that was supposed to end five minutes ago. Your colleague asks you to stay for ten more minutes. You: Let's schedule this …",
              answer: "Let's schedule this for tomorrow.",
            },
            {
              text: "D. Your colleague asks you to take your laptop with you on holiday in case you are needed. You: I cannot take my laptop with me on holiday. If there's anything urgent, please send me a text and I will get …",
              answer: "I will get back to you if I'm available.",
            },
          ],
        },
      ],
    },
    {
      id: 'practice-2',
      heading: "Let's practice!",
      part: '2/2',
      instruction: 'Read the situations (A-G) and complete the responses with your own ideas.',
      blocks: [
        {
          kind: 'questions',
          items: [
            {
              text: 'E. Your client messages you at 8:30 p.m. and asks to have a call to discuss a serious problem. You: Could we … instead?',
              answer: 'Could we discuss this tomorrow instead?',
            },
            {
              text: "F. Your boss asks you to come to work on Saturday because an important client is visiting your office. You: I'm afraid I …",
              answer: "I'm afraid I can't come.",
            },
            {
              text: "G. Your boss calls you at 10 p.m. asking you to make changes to a presentation for a meeting at 9 a.m. the next morning. You: I'll handle …",
              answer: "I'll handle the changes before the meeting tomorrow.",
            },
          ],
        },
      ],
    },
    {
      id: 'role-play-1',
      heading: "Let's role-play!",
      part: '1/3',
      instruction:
        'Work in pairs. You will get cards in the next slides. Read the information on your card and do the role-play. Use the phrases in the box.',
      blocks: [
        {
          kind: 'text',
          text: "EXAMPLE\nBoss: Could you reply to emails at weekends?\nEmployee: I'm afraid I can't respond to emails at weekends. I don't use a computer at the weekend.\nBoss: But sometimes there are urgent issues.\nEmployee: I'll handle them first thing on Monday.\nBoss: Can you at least respond to my text messages?\nEmployee: I'm afraid I can't do anything work-related at weekends.",
        },
        { kind: 'list', items: phraseBox },
      ],
    },
    {
      id: 'role-play-2',
      heading: "Let's role-play!",
      part: '2/3',
      instruction: rolePlayInstruction,
      blocks: [
        { kind: 'list', items: phraseBox },
        {
          kind: 'text',
          text: '**Role-play 1: Student A**\nStudent B is your boss. They will ask you to do something. Your job is to say no.',
        },
        { kind: 'list', items: sayNoRules },
        { kind: 'text', text: 'Your partner will start the conversation.' },
        {
          kind: 'text',
          text: "**Role-play 1: Student B**\nYou are Student A's boss. Ask them to come to work this weekend. An important project needs to be finished by Monday.",
        },
        { kind: 'list', items: askRules },
        { kind: 'text', text: 'You will start the conversation.' },
        {
          kind: 'text',
          text: "**Role-play 2: Student A**\nYou are Student B's manager. You want your employee to stay two hours late tonight because another member of the team is off sick and there is a lot of work to do.",
        },
        { kind: 'list', items: askRules },
        { kind: 'text', text: 'You will start the conversation.' },
        {
          kind: 'text',
          text: '**Role-play 2: Student B**\nStudent A is your manager. They will ask you to do something. Your job is to say no.',
        },
        { kind: 'list', items: sayNoRules },
        { kind: 'text', text: 'Your partner will start the conversation.' },
        {
          kind: 'role-play',
          id: 'role-play-1',
          title: 'Role-play 1',
          scene: 'A boss asks an employee to work this weekend',
          phrases: phraseBox,
          roles: [
            {
              label: 'Student A',
              name: 'Employee',
              goal: 'Say no each time, with a new reason',
              card: 'Student B is your boss. They will ask you to do something. Your job is to say no.',
              rules: sayNoRules,
              starts: false,
            },
            {
              label: 'Student B',
              name: 'Boss',
              goal: 'Ask three times, a new reason each time',
              card: "You are Student A's boss. Ask them to come to work this weekend. An important project needs to be finished by Monday.",
              rules: askRules,
              starts: true,
            },
          ],
        },
        {
          kind: 'role-play',
          id: 'role-play-2',
          title: 'Role-play 2',
          scene: 'A manager asks an employee to stay two hours late tonight',
          phrases: phraseBox,
          roles: [
            {
              label: 'Student A',
              name: 'Manager',
              goal: 'Ask three times, a new reason each time',
              card: "You are Student B's manager. You want your employee to stay two hours late tonight because another member of the team is off sick and there is a lot of work to do.",
              rules: askRules,
              starts: true,
            },
            {
              label: 'Student B',
              name: 'Employee',
              goal: 'Say no each time, with a new reason',
              card: 'Student A is your manager. They will ask you to do something. Your job is to say no.',
              rules: sayNoRules,
              starts: false,
            },
          ],
        },
      ],
    },
    {
      id: 'role-play-3',
      heading: "Let's role-play!",
      part: '3/3',
      instruction: rolePlayInstruction,
      blocks: [
        { kind: 'list', items: phraseBox },
        {
          kind: 'text',
          text: '**Role-play 3: Student A**\nStudent B is your colleague. They will ask you to do something. Your job is to say no.',
        },
        { kind: 'list', items: sayNoRules },
        { kind: 'text', text: 'Your partner will start the conversation.' },
        {
          kind: 'text',
          text: "**Role-play 3: Student B**\nYou are Student A's colleague. You want them to finish their part of a presentation tonight because you need it tomorrow morning.",
        },
        { kind: 'list', items: askRules },
        { kind: 'text', text: 'You will start the conversation.' },
        {
          kind: 'text',
          text: "**Role-play 4: Student A**\nYou are Student B's client. You want to reschedule your meeting for 7:30 a.m. because you have another important meeting later that morning.",
        },
        { kind: 'list', items: askRules },
        { kind: 'text', text: 'You will start the conversation.' },
        {
          kind: 'text',
          text: '**Role-play 4: Student B**\nStudent A is your client. They will ask you to do something. Your job is to say no.',
        },
        { kind: 'list', items: sayNoRules },
        { kind: 'text', text: 'Your partner will start the conversation.' },
        {
          kind: 'role-play',
          id: 'role-play-3',
          title: 'Role-play 3',
          scene: 'A colleague wants a part of a presentation finished tonight',
          phrases: phraseBox,
          roles: [
            {
              label: 'Student A',
              name: 'Teammate',
              goal: 'Say no each time, with a new reason',
              card: 'Student B is your colleague. They will ask you to do something. Your job is to say no.',
              rules: sayNoRules,
              starts: false,
            },
            {
              label: 'Student B',
              name: 'Colleague',
              goal: 'Ask three times, a new reason each time',
              card: "You are Student A's colleague. You want them to finish their part of a presentation tonight because you need it tomorrow morning.",
              rules: askRules,
              starts: true,
            },
          ],
        },
        {
          kind: 'role-play',
          id: 'role-play-4',
          title: 'Role-play 4',
          scene: 'A client wants to move a meeting to 7:30 a.m.',
          phrases: phraseBox,
          roles: [
            {
              label: 'Student A',
              name: 'Client',
              goal: 'Ask three times, a new reason each time',
              card: "You are Student B's client. You want to reschedule your meeting for 7:30 a.m. because you have another important meeting later that morning.",
              rules: askRules,
              starts: true,
            },
            {
              label: 'Student B',
              name: 'Supplier',
              goal: 'Say no each time, with a new reason',
              card: 'Student A is your client. They will ask you to do something. Your job is to say no.',
              rules: sayNoRules,
              starts: false,
            },
          ],
        },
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
