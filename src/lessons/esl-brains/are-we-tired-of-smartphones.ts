import type { Block, Lesson } from '../types'
import { ipa } from './are-we-tired-of-smartphones.ipa'

const VIDEO = '1uVpWlQpf54'
const MEDIA = '/lesson-media/esl-brains/are-we-tired-of-smartphones'

const textA =
  "A. I love this device. I use it to send emails and search the Internet a lot, so my **screen time** is quite high. It's also a little bit **distracting**, because I use it even when I have to do other things."
const textB =
  "B. I'm so happy with this device. I can use it to take photos, so it's super **practical** because I don't have to carry a camera or a backpack with me. Also, it's really **convenient** because it sends the photos directly to my phone!"
const textC =
  "C. My little daughter loves this device. It has a touchscreen, so she can easily zoom in on the screen. She uses it for many things such as **scrolling through** photos and playing games. We always **put it away** in the evening so that she doesn't use it too much."
const textD =
  'D. I used to be **addicted to** this device when I was a teenager. Every day after school I liked to **grab** it and go for a walk while listening to my favourite songs. I still have it, and sometimes I show it to my younger cousins – they have no idea what it is or how to use it!'

/** The definitions, the same on both parts of the matching exercise (one IPA entry). */
const definitions: Block = {
  kind: 'list',
  items: [
    '1. take quickly',
    '2. not able to stop using or doing something',
    '3. return something to the right place',
    '4. taking away your attention',
    '5. move up or down on a screen to look at different things',
    '6. easy to use',
    '7. the time you spend looking at a device',
    '8. useful for the situation',
  ],
}

const numbers = ['1', '2', '3', '4', '5', '6', '7', '8']

const phones: Block[] = [
  { kind: 'image', src: `${MEDIA}/smartphone.png`, alt: 'smartphone: a phone with a big touchscreen' },
  { kind: 'image', src: `${MEDIA}/dumb-phone.png`, alt: 'dumb phone: a flip phone with buttons' },
]

/** Drops the ** marks: the guessing slide shows the same texts without bold. */
const plain = (text: string) => text.replace(/\*\*/g, '')

export const areWeTiredOfSmartphones: Lesson = {
  id: 'are-we-tired-of-smartphones',
  title: 'Are we tired of smartphones?',
  date: '2026-12-21',
  collection: 'ESL Brains',
  ipa,
  vocabulary: [
    {
      text: 'screen time',
      vi: 'thời gian nhìn màn hình',
      example: 'I use it to send emails and search the Internet a lot, so my screen time is quite high.',
    },
    {
      text: 'distracting',
      vi: 'gây xao nhãng',
      example: "It's also a little bit distracting, because I use it even when I have to do other things.",
    },
    {
      text: 'practical',
      vi: 'tiện dụng, thiết thực',
      example: "I can use it to take photos, so it's super practical because I don't have to carry a camera or a backpack with me.",
    },
    {
      text: 'convenient',
      vi: 'tiện lợi, dễ dùng',
      example: "Also, it's really convenient because it sends the photos directly to my phone!",
    },
    {
      text: 'scrolling through',
      vi: 'lướt (xem) trên màn hình',
      example: 'She uses it for many things such as scrolling through photos and playing games.',
    },
    {
      text: 'put it away',
      vi: 'cất đi, cất vào chỗ cũ',
      example: "We always put it away in the evening so that she doesn't use it too much.",
    },
    {
      text: 'addicted to',
      vi: 'nghiện',
      example: 'I used to be addicted to this device when I was a teenager.',
    },
    {
      text: 'grab',
      vi: 'chộp lấy, cầm vội',
      example: 'Every day after school I liked to grab it and go for a walk while listening to my favourite songs.',
    },
    {
      text: 'dumb phone',
      vi: 'điện thoại "cục gạch" (chỉ nghe gọi, nhắn tin)',
      example:
        'A dumb phone is a mobile phone that only provides basic functions, like texting and calling, unlike a smartphone, which offers many advanced features.',
    },
    {
      text: 'refreshed',
      vi: 'tỉnh táo, sảng khoái',
      example: 'The woman in the video said that she felt refreshed after this experiment.',
    },
  ],
  slides: [
    {
      id: 'title',
      heading: 'Are we tired of smartphones?',
      layout: 'cover',
      blocks: [],
    },
    {
      id: 'vocabulary',
      heading: "Let's work with some vocabulary!",
      layout: 'section',
      blocks: [],
    },
    {
      id: 'match-1',
      heading: 'Match the words',
      part: '1/2',
      instruction: 'Read the descriptions of two devices (A–B) and match the words and phrases in bold with their definitions (1–8).',
      blocks: [
        { kind: 'text', text: `${textA}\n\n${textB}` },
        definitions,
        {
          kind: 'categorize',
          categories: numbers,
          items: [
            { text: 'screen time', answer: '7' },
            { text: 'distracting', answer: '4' },
            { text: 'practical', answer: '8' },
            { text: 'convenient', answer: '6' },
          ],
        },
      ],
    },
    {
      id: 'match-2',
      heading: 'Match the words',
      part: '2/2',
      instruction: 'Read the descriptions of two devices (C–D) and match the words and phrases in bold with their definitions (1–8).',
      blocks: [
        { kind: 'text', text: `${textC}\n\n${textD}` },
        definitions,
        {
          kind: 'categorize',
          categories: numbers,
          items: [
            { text: 'scrolling through', answer: '5' },
            { text: 'put it away', answer: '3' },
            { text: 'addicted to', answer: '2' },
            { text: 'grab', answer: '1' },
          ],
        },
      ],
    },
    {
      id: 'guess',
      heading: 'Guess the device',
      instruction: 'Guess which device each text is describing. None of the devices is a smartphone.',
      blocks: [
        {
          kind: 'questions',
          items: [
            { text: plain(textA), answer: 'laptop' },
            { text: plain(textB), answer: 'digital camera' },
            { text: plain(textC), answer: 'tablet' },
            { text: plain(textD), answer: 'MP3 player' },
          ],
        },
      ],
    },
    {
      id: 'warm-up',
      heading: "Let's get started with a warm-up",
      instruction: 'Look at the different activities you can do on your smartphone and say how often you do them. Share more details.',
      blocks: [
        { kind: 'text', text: '**EXAMPLE:** I hardly ever take photos with my smartphone. I only do this during important events.' },
        {
          kind: 'list',
          items: ['making phone calls', 'sending messages', 'shopping online', 'taking photos', 'using social media', 'watching videos'],
        },
        {
          kind: 'speak',
          prompts: [
            {
              id: 'how-often',
              text: 'Look at the different activities you can do on your smartphone and say how often you do them. Share more details.',
            },
          ],
          targets: ['making phone calls', 'sending messages', 'shopping online', 'taking photos', 'using social media', 'watching videos'],
        },
      ],
    },
    {
      id: 'talk',
      heading: "Let's talk!",
      instruction: 'Say which of the sentences below are true for you. Give reasons.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            { id: 'notifications', text: 'I get too many notifications on my phone.' },
            { id: 'text-back', text: 'I always feel that I need to text people back immediately.' },
            { id: 'first-thing', text: 'The first thing I do in the morning is check my phone.' },
            { id: 'before-bed', text: 'I try not to use my phone before I go to bed.' },
            { id: 'work-and-fun', text: 'I use my mobile phone for both work and fun.' },
            { id: 'leave-the-house', text: "I can't leave the house without my phone." },
            { id: 'invention', text: 'I think that smartphones are the most important invention of the 21st century.' },
          ],
        },
      ],
    },
    {
      id: 'dumb-phone',
      heading: "Let's think!",
      instruction: "Look at the pictures of two types of mobile phones and explain why the name 'dumb phone' is used.",
      blocks: [
        ...phones,
        {
          kind: 'questions',
          items: [
            {
              text: "Let's see a possible answer.",
              answer:
                'A dumb phone is a mobile phone that only provides basic functions, like texting and calling, unlike a smartphone, which offers many advanced features.',
            },
          ],
        },
      ],
    },
    {
      id: 'compare',
      heading: "Let's think!",
      instruction: 'Name three similarities and three differences between the phones.',
      blocks: [
        ...phones,
        {
          kind: 'questions',
          items: [
            {
              text: 'Similarities:',
              answer: 'both phones can send messages; both phones can make phone calls; you can carry both of them around with you.',
            },
            {
              text: 'Differences:',
              answer: 'smartphones have touchscreens; they have more applications; you can make video calls on them.',
            },
          ],
        },
      ],
    },
    {
      id: 'video-intro',
      heading: "In a moment, you'll watch a video about:",
      layout: 'section',
      blocks: [{ kind: 'text', text: 'a woman who did something with her smartphone' }],
    },
    {
      id: 'watch',
      heading: 'Watch the video',
      instruction: 'Watch the video about a woman who did something with her smartphone. Then, say if you want to try something like this.',
      blocks: [
        { kind: 'video', youtubeId: VIDEO },
        {
          kind: 'speak',
          prompts: [{ id: 'try-it', text: 'Say if you want to try something like this.' }],
        },
      ],
    },
    {
      id: 'discuss',
      heading: "Let's discuss!",
      instruction: 'Discuss the questions.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            { id: 'had-dumb-phone', text: 'Have you ever had a dumb phone? If not, would you consider having one?' },
            {
              id: 'refreshed',
              text: 'The woman in the video said that she felt refreshed after this experiment. Why do you think this is?',
            },
            { id: 'most-difficult', text: 'What would you find most difficult about living without your smartphone?' },
            { id: 'young-people', text: 'Why do you think more and more young people are using dumb phones?' },
            { id: 'more-popular', text: 'Do you think dumb phones will become more popular in the future? Why/Why not?' },
            {
              id: 'free-time',
              text: "Do you think you would have more free time if you didn't have a smartphone? If yes, how would you spend it?",
            },
          ],
        },
        { kind: 'text', text: '**refreshed (adj):** feeling less tired and having more energy' },
      ],
    },
    {
      id: 'homework',
      heading: 'Homework',
      instruction:
        'Read the profiles of people who want to switch to using a dumb phone for a month. Then, choose three and do the tasks below.',
      blocks: [
        {
          kind: 'list',
          items: [
            'a teenager who spends 7–8 hours a day on social media',
            'a retired person who relies on their smartphone for shopping, banking and staying in touch with family',
            'a travel blogger who posts daily content and has a lot of followers',
            'a language learner who uses apps, videos and podcasts to study',
            'a businessperson who uses their phone for work emails and often makes phone calls',
            'a parent who uses parenting apps and always shops online',
          ],
        },
        {
          kind: 'speak',
          prompts: [
            { id: 'homework-lifestyle', text: 'A. Discuss what they would need to change in their lifestyle.' },
            { id: 'homework-difficulties', text: 'B. Say what difficulties they might face and what benefits they will get as a result.' },
            { id: 'homework-benefit-most', text: 'C. Decide which person would benefit the most from the experiment.' },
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
