import type { Lesson } from '../types'
import { ipa } from './technology-skills.ipa'

const pictures = [
  { kind: 'image' as const, src: '/lesson-media/esl-brains/technology-skills/wifi.png', alt: 'wifi' },
  { kind: 'image' as const, src: '/lesson-media/esl-brains/technology-skills/laptop.png', alt: 'laptop' },
  { kind: 'image' as const, src: '/lesson-media/esl-brains/technology-skills/search.png', alt: 'browser search' },
  { kind: 'image' as const, src: '/lesson-media/esl-brains/technology-skills/monitor.png', alt: 'monitor' },
  { kind: 'image' as const, src: '/lesson-media/esl-brains/technology-skills/web-page.png', alt: 'web page' },
  { kind: 'image' as const, src: '/lesson-media/esl-brains/technology-skills/keyboard.png', alt: 'typing on a keyboard' },
  { kind: 'image' as const, src: '/lesson-media/esl-brains/technology-skills/email.png', alt: 'email' },
]

export const technologySkills: Lesson = {
  id: 'technology-skills',
  title: 'Technology skills',
  date: '2026-11-29',
  collection: 'ESL Brains',
  ipa,
  vocabulary: [
    {
      text: 'connect to Wi-Fi',
      vi: 'kết nối Wi-Fi',
      example: 'Well, if so, you should be able to connect to Wi-Fi first.',
    },
    {
      text: 'enter an email address',
      vi: 'nhập địa chỉ email',
      example: 'Just remember to enter an email address correctly.',
    },
    {
      text: 'type on the keyboard',
      vi: 'gõ trên bàn phím',
      example: "For instance, it's helpful to know how to type on the keyboard.",
    },
    {
      text: 'restart a laptop',
      vi: 'khởi động lại máy tính xách tay',
      example: "However, technology sometimes fails, so be sure you know how to restart a laptop if you don't want to miss deadlines.",
    },
    {
      text: 'update a browser',
      vi: 'cập nhật trình duyệt',
      example: 'This Firefox or Google Chrome has come up with two new features and now you need to update a browser.',
    },
    {
      text: 'turn on the screen',
      vi: 'bật màn hình',
      example:
        'In fact, many employees around the world start their workday in the same way: they turn on the screen and start writing emails, reports and documents.',
    },
    {
      text: 'search the website',
      vi: 'tìm kiếm trên trang web',
      example: 'Done? Next, open and search the website you need.',
    },
  ],
  slides: [
    {
      id: 'title',
      heading: 'Technology skills',
      layout: 'cover',
      blocks: [],
    },
    {
      id: 'warm-up',
      heading: "Let's get started with a warm-up",
      instruction: 'List the skills and devices mentioned below and explain why they are important to you.',
      blocks: [
        {
          kind: 'text',
          text: "EXAMPLE\nSkill: Making coffee is important because I can't start my mornings without it.\nDevice: I can't live without my washing machine. I have three kids who never keep their clothes clean.",
        },
        {
          kind: 'speak',
          prompts: [
            { id: 'three-skills', text: "List three skills without which you can't live your life." },
            { id: 'three-devices', text: "List three devices without which you can't imagine your day." },
          ],
        },
      ],
    },
    {
      id: 'vocabulary',
      heading: "Let's work with some vocabulary!",
      layout: 'section',
      blocks: [],
    },
    {
      id: 'find-words-1',
      heading: 'Find the words in the pictures',
      part: '1/2',
      instruction: 'Read the text quickly and find the words in the pictures.',
      blocks: [
        {
          kind: 'text',
          text: "In today's world, having some basic technology skills is very important. For instance, it's helpful to know how to ________ on a keyboard. Typing around 40 words per minute should be enough to do tasks at a modern workplace. In fact, many employees around the world start their workday in the same way: they ________ the screen and start writing emails, reports and documents so they need to know how to use their keyboards well. However, technology sometimes fails, so be sure you know how to ________ your laptop if you don't want to miss deadlines.",
        },
        ...pictures,
      ],
    },
    {
      id: 'find-words-2',
      heading: 'Find the words in the pictures',
      part: '2/2',
      instruction: 'Read the text quickly and find the words in the pictures.',
      blocks: [
        {
          kind: 'text',
          text: "Internet skills are also something we can't imagine our lives without. Do you want to find your favourite movie or a funny meme? Well, if so, you should be able to ________ to Wi-Fi first. When you finally do this, oh no... this Firefox or Google Chrome has come up with two new features and now you need to ________ your browser. Done? Next, open and ________ the website you need. Try to find your favourite meme fighting with the annoying ads! Finally, to talk to your bosses, colleagues or teachers, you should be able to send emails. Just remember to ________ the email address correctly. You don't want your email to get to your boss instead of your friend.",
        },
        ...pictures,
      ],
    },
    {
      id: 'gaps-1',
      heading: 'Complete the gaps',
      part: '1/2',
      instruction: 'Read the text again and complete the gaps with the verbs in the boxes.',
      blocks: [
        {
          kind: 'gap-text',
          bank: ['connect', 'enter', 'restart', 'search', 'turn on', 'type', 'update'],
          text: "In today's world, having some basic technology skills is very important. For instance, it's helpful to know how to [type] on a keyboard. Typing around 40 words per minute should be enough to do tasks at a modern workplace. In fact, many employees around the world start their workday in the same way: they [turn on] the screen and start writing emails, reports and documents so they need to know how to use their keyboards well. However, technology sometimes fails, so be sure you know how to [restart] your laptop if you don't want to miss deadlines.",
        },
      ],
    },
    {
      id: 'gaps-2',
      heading: 'Complete the gaps',
      part: '2/2',
      instruction: 'Read the text again and complete the gaps with the verbs in the boxes.',
      blocks: [
        {
          kind: 'gap-text',
          bank: ['connect', 'enter', 'restart', 'search', 'turn on', 'type', 'update'],
          text: "Internet skills are also something we can't imagine our lives without. Do you want to find your favourite movie or a funny meme? Well, if so, you should be able to [connect] to Wi-Fi first. When you finally do this, oh no... this Firefox or Google Chrome has come up with two new features and now you need to [update] your browser. Done? Next, open and [search] the website you need. Try to find your favourite meme fighting with the annoying ads! Finally, to talk to your bosses, colleagues or teachers, you should be able to send emails. Just remember to [enter] the email address correctly. You don't want your email to get to your boss instead of your friend.",
        },
      ],
    },
    {
      id: 'think',
      heading: "Let's think!",
      instruction: 'Add one or two ideas to make more phrases with the verbs.',
      blocks: [
        {
          kind: 'questions',
          items: [
            { text: 'A. connect to Wi-Fi', answer: 'to the internet, to a printer, to the camera' },
            { text: 'B. enter an email address', answer: 'a password, information, a code' },
            { text: 'C. type on the keyboard', answer: 'on the screen, a word, on the tablet' },
            { text: 'D. restart a laptop', answer: 'a computer, a smartphone, a tablet' },
            { text: 'E. update a browser', answer: 'an app, a profile, a video game' },
          ],
        },
      ],
    },
    {
      id: 'discuss-1',
      heading: "Let's discuss!",
      part: '1/2',
      instruction: 'Discuss the questions.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            { id: 'tech-skills-students', text: 'Do students in your country need to have technology skills? If yes, which?' },
            {
              id: 'email-mistakes',
              text: 'How often do you send emails? Have you ever made a mistake when you entered an email address?',
            },
            { id: 'favourite-browser', text: 'What is your favourite browser? How often do you update it?' },
            { id: 'websites', text: 'What websites do you use often? What do you use them for?' },
          ],
        },
      ],
    },
    {
      id: 'discuss-2',
      heading: "Let's discuss!",
      part: '2/2',
      instruction: 'Discuss the questions.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            { id: 'first-device', text: 'What is the first device you turn on when you wake up? Why?' },
            {
              id: 'smartphone-screen',
              text: "How often do you check your smartphone screen to see what's new? How do you feel about that?",
            },
            {
              id: 'children-adults',
              text: 'What else do people do on their computers or smartphones? Think about children and adults.',
            },
          ],
        },
      ],
    },
    {
      id: 'video-intro',
      heading: "In a moment, you'll watch a video about a woman",
      layout: 'section',
      instruction: 'Read the information about her and say what the skill might be.',
      blocks: [
        {
          kind: 'text',
          text: 'Shirley Curry is 79 years old and she lives in Rocky Mount, Virginia. She has been using a technology skill for more than 30 years.',
        },
        { kind: 'speak', prompts: [{ id: 'shirley-skill', text: 'Say what the skill might be.' }] },
      ],
    },
    {
      id: 'video',
      heading: 'Watch the video and answer the questions',
      instruction: 'Watch the video and check your ideas. Then watch it again and answer the questions.',
      blocks: [
        { kind: 'video', youtubeId: 'C8H2WC2e7go' },
        {
          kind: 'questions',
          items: [
            { text: 'What is her technology skill?', answer: 'The skill is playing computer games.' },
            { text: 'A. Who gave Shirley her first computer?', answer: 'It was her son.' },
            { text: 'B. Does she think she is a good player?', answer: "No, she thinks she's not that good." },
            {
              text: 'C. What is her favourite game? Why?',
              answer: "It's Skyrim. She loves the flowers that she can pick, the mountains, the old dead trees, it's an adventure.",
            },
          ],
        },
      ],
    },
    {
      id: 'talk',
      heading: "Let's talk!",
      instruction: 'Choose the options that you think are true. Explain your choices.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            { id: 'adults-games', text: 'Adults often/rarely play computer games in my country.' },
            { id: 'parents-games', text: "Parents should/shouldn't play video games with their children." },
            { id: 'games-skills', text: "Video games can/can't teach us important skills." },
            { id: 'games-art', text: "I think/don't think video games are a form of art." },
            { id: 'games-social', text: 'Video games can help/harm your social life.' },
          ],
        },
      ],
    },
    {
      id: 'game',
      heading: "Let's play a game!",
      instruction: 'You are going to play a game. Read the rules and the example. Then, play the games on the next slide with a partner.',
      blocks: [
        {
          kind: 'game',
          rules:
            "In the game, there are two characters: the player and the master. The game has a time limit of three minutes. If the time runs out and the player hasn't achieved their goal, the player loses.\n\nDuring each turn, the player tries to solve a problem by taking a step. After saying what they want to do, the player rolls a die. If the die shows 1-3, the master presents a negative scenario for the player. If it shows 4-6, the scenario is positive. When the player hears the scenario, they think of the next action they will take.",
          example: [
            'Goal: You need to buy ice cream at night.',
            'Player: First, I will check if I have money.',
            'Player: Rolls the die: 5 (positive scenario)',
            'Master: Great news! You search your pockets and... you find two dollars!',
            'Player: Nice! Next, I will try to find a shop near my house.',
            'Player: Rolls the die: 2 (negative scenario)',
            "Master: I'm sorry but there are no shops near your house.",
          ],
          cards: [
            {
              title: 'Game 1',
              text: "In three minutes, you have an important Zoom call with your colleague. However, your laptop screen is black and you can't turn on the device. You can't have the call on a different day because the colleague is going on holiday. Find a way to join the meeting.",
            },
            {
              title: 'Game 2',
              text: "You are on your way to a vacation. But... Oh, no! You forgot to send a very important report to your boss. If you don't send it, you will lose your job! Happily, you are not on the plane yet. You have three minutes before the boarding. Find a way to send the report.",
            },
            {
              title: 'Game 3',
              text: "You are playing an online game and suddenly your screen freezes! It is your turn now and in three minutes it is over! If you don't make a move, you will lose the match. Find a way to join the game again and make your move.",
            },
            {
              title: 'Game 4',
              text: "It's three minutes to midnight and you suddenly remember that it's your friend's birthday. You want to wish him a happy birthday but you don't have his number. Find a way to contact your friend before his birthday is over.",
            },
          ],
          seconds: 180,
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
