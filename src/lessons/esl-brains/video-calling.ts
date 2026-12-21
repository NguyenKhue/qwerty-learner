import type { Lesson } from '../types'
import { ipa } from './video-calling.ipa'

const ARTICLE_LABEL = 'Article: Skype is shutting down after two decades (CNN)'
const ARTICLE_URL = 'https://edition.cnn.com/2025/02/28/tech/skype-microsoft-shutdown'

const clues = ['May 2025', 'Skype', 'Microsoft Teams']

export const videoCalling: Lesson = {
  id: 'video-calling',
  title: 'Video calling',
  date: '2026-12-19',
  collection: 'ESL Brains',
  ipa,
  vocabulary: [
    {
      text: 'video call',
      vi: 'cuộc gọi video',
      example: 'Do you remember your first (or one of your first) video calls? How did you feel?',
    },
    {
      text: 'videoconference',
      vi: 'hội nghị truyền hình, họp qua video',
      example: 'video call: videoconference; teleconference',
    },
    {
      text: 'teleconference',
      vi: 'cuộc họp từ xa (qua điện thoại hoặc video)',
      example: 'video call: videoconference; teleconference',
    },
    {
      text: 'video-calling platform',
      vi: 'nền tảng gọi video',
      example: 'someone explained how setting up a video call on a video-calling platform works',
    },
    {
      text: 'shut down',
      vi: 'tắt (máy, ứng dụng); đóng cửa, ngừng hoạt động',
      example: 'a time when you accidentally shut down an app or a device during a video call',
    },
    {
      text: 'hung up',
      vi: 'cúp máy, gác máy (quá khứ của hang up)',
      example: 'a time when you wanted to say something important on a video call, but it was too late because someone had already hung up',
    },
    {
      text: 'setting up',
      vi: 'thiết lập, cài đặt (set up)',
      example: 'someone explained how setting up a video call on a video-calling platform works',
    },
    {
      text: 'breaking up',
      vi: 'tiếng bị ngắt quãng, rè (break up, khi gọi điện)',
      example: "a time when you couldn't continue a call with someone because they kept breaking up",
    },
    {
      text: 'muted',
      vi: 'tắt tiếng micro (quá khứ của mute)',
      example: "a meeting in which you muted yourself and didn't speak for the entire call",
    },
    {
      text: 'froze',
      vi: 'bị đơ, đứng hình (quá khứ của freeze)',
      example: 'a video call in which your screen froze, leaving your image stuck with a funny face',
    },
  ],
  slides: [
    {
      id: 'title',
      heading: 'Video calling',
      layout: 'cover',
      blocks: [
        { kind: 'text', text: 'Critical Reading Club' },
        { kind: 'link', label: ARTICLE_LABEL, url: ARTICLE_URL },
      ],
    },
    {
      id: 'warm-up',
      heading: "Let's get started with a warm-up",
      instruction: 'Say what the article you read at home was about using the clues below.',
      blocks: [
        { kind: 'list', items: clues },
        {
          kind: 'speak',
          prompts: [{ id: 'article-clues', text: 'What was the article about?' }],
          targets: clues,
        },
        {
          kind: 'questions',
          items: [
            {
              text: "Let's check the answer.",
              answer:
                'The article is about the news that in May 2025, Microsoft shut down Skype. Microsoft customers can use the platform Microsoft Teams instead of Skype.',
            },
          ],
        },
      ],
    },
    {
      id: 'article',
      heading: 'The article in brief',
      instruction: 'A summary of the article. Open the link to read the whole article.',
      blocks: [
        {
          kind: 'text',
          text: 'Microsoft is closing Skype, the internet phone and video service that most people used to stay in touch about twenty years ago. It stops working in May, and Skype users can sign in to the free version of Microsoft Teams with their Skype login.\n\nSkype started in Estonia in 2003. It became popular very quickly because people could call anywhere in the world for free, at a time when international phone calls were expensive. eBay bought it in 2005 and sold most of it in 2009. Then, in 2011, Microsoft bought it for eight and a half billion dollars, its biggest purchase at the time.\n\nIn recent years, fewer people used Skype. Even during the pandemic, people chose Zoom, Google Meet and Webex instead, and apps like FaceTime and WhatsApp took many of its users. Microsoft also put its money into Teams, which does most of the same things.',
        },
        { kind: 'link', label: ARTICLE_LABEL, url: ARTICLE_URL },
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
            {
              id: 'used-skype',
              text: 'Did you use Skype? If so, do you remember any important, fun or special calls you had over Skype?',
            },
            { id: 'skype-shutdown', text: 'Were you, or was your work, affected by the Skype shutdown? If so, how?' },
            { id: 'skype-popular', text: 'Why do you think Skype stopped being popular?' },
            {
              id: 'first-video-call',
              text: 'Do you remember your first (or one of your first) video calls? How did you feel?',
            },
            { id: 'video-calls-now', text: 'How often do you make video calls now (using your phone, laptop, etc.)?' },
            { id: 'who-you-call', text: 'Who do you usually call: family, friends or colleagues?' },
            {
              id: 'other-platforms',
              text: 'What are some other video-calling platforms or apps apart from Skype and Microsoft Teams?',
            },
            { id: 'video-or-phone', text: 'Do you prefer video calls or phone calls? Why?' },
          ],
        },
        { kind: 'text', text: 'video call: videoconference; teleconference' },
      ],
    },
    {
      id: 'vocabulary',
      heading: "Let's work with some vocabulary!",
      layout: 'section',
      blocks: [],
    },
    {
      id: 'gaps-1',
      heading: 'Complete the gaps',
      part: '1/2',
      instruction: 'Complete the gaps with the verbs in the boxes. In each set (A–B), one verb is not used.',
      blocks: [
        { kind: 'text', text: 'A.' },
        {
          kind: 'gap-text',
          bank: ['hung up', 'shut down', 'took off'],
          text: '1. a time when you accidentally [shut down] an app or a device during a video call\n\n2. a time when you wanted to say something important on a video call, but it was too late because someone had already [hung up]',
        },
        { kind: 'text', text: 'B.' },
        {
          kind: 'gap-text',
          bank: ['breaking up', 'cleaning up', 'setting up'],
          text: "1. someone explained how [setting up] a video call on a video-calling platform works\n\n2. a time when you couldn't continue a call with someone because they kept [breaking up]",
        },
      ],
    },
    {
      id: 'gaps-2',
      heading: 'Complete the gaps',
      part: '2/2',
      instruction: 'Complete the gaps with the verbs in the boxes. One verb in the set is not used.',
      blocks: [
        { kind: 'text', text: 'C.' },
        {
          kind: 'gap-text',
          bank: ['froze', 'melted', 'muted'],
          text: "1. a meeting in which you [muted] yourself and didn't speak for the entire call\n\n2. a video call in which your screen [froze], leaving your image stuck with a funny face",
        },
      ],
    },
    {
      id: 'situations',
      heading: "Let's discuss!",
      instruction: 'Choose three of the situations below and provide some details.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            {
              id: 'shut-down-app',
              text: 'a time when you accidentally shut down an app or a device during a video call',
            },
            {
              id: 'already-hung-up',
              text: 'a time when you wanted to say something important on a video call, but it was too late because someone had already hung up',
            },
            {
              id: 'setting-up-call',
              text: 'someone explained how setting up a video call using a video-calling platform works',
            },
            {
              id: 'kept-breaking-up',
              text: "a time when you couldn't continue a call with someone because they kept breaking up",
            },
            { id: 'muted-yourself', text: "a meeting in which you muted yourself and didn't speak for the entire call" },
            {
              id: 'screen-froze',
              text: 'a video call in which your screen froze, leaving your image stuck with a funny face',
            },
          ],
        },
      ],
    },
    {
      id: 'true-for-you',
      heading: "Let's think!",
      instruction: 'Say if the statements are true for you. Add details.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            {
              id: 'calls-in-cafes',
              text: "I can't understand people who take work video calls in cafés or other public places.",
            },
            { id: 'more-than-pandemic', text: 'I make more video calls now than I did during the pandemic.' },
            {
              id: 'excellent-connection',
              text: "I would never make or answer a video call if I wasn't sure my internet connection was excellent.",
            },
            {
              id: 'more-options',
              text: 'I prefer video-calling platforms and apps that offer more options than just calling, even if that means paying for them.',
            },
            {
              id: 'job-interview',
              text: 'I prefer to be interviewed for a job by video call rather than in person.',
            },
          ],
        },
      ],
    },
    {
      id: 'talk',
      heading: "Let's talk!",
      instruction:
        'Say which form of communication you would choose in each situation below: video call, phone call or meeting in person. Explain why. You must choose each form of communication at least once!',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            { id: 'interview-candidate', text: "You're going to interview a candidate for a new job." },
            {
              id: 'medical-results',
              text: "You're a patient who needs to discuss important medical test results with your doctor.",
            },
            { id: 'fire-employee', text: "You're a manager and you have to fire an employee." },
            { id: 'customer-service', text: "You're reporting a problem to customer service." },
            { id: 'train-employee', text: "You're training a new employee on how to use company software." },
            { id: 'family-news', text: 'You want to share important news with your family.' },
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
