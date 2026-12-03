import type { Lesson } from '../types'
import { ipa } from './working-around-the-world.ipa'

export const workingAroundTheWorld: Lesson = {
  id: 'working-around-the-world',
  title: 'Working around the world',
  date: '2026-11-30',
  collection: 'ESL Brains',
  ipa,
  vocabulary: [
    {
      text: 'competitive environment',
      vi: 'môi trường cạnh tranh',
      example: 'Many workplaces in this country have a competitive environment, where employees try to reach their goals and get promoted.',
    },
    {
      text: 'share feedback',
      vi: 'chia sẻ phản hồi',
      example: 'Employees expect managers to share feedback that helps them succeed in their role and careers.',
    },
    {
      text: 'deal with conflict',
      vi: 'giải quyết xung đột',
      example:
        "When there's a disagreement, workers deal with conflict through open communication and conversations with managers or colleagues.",
    },
    {
      text: 'flexible schedule',
      vi: 'lịch làm việc linh hoạt',
      example: 'Some companies also offer a flexible schedule, allowing employees more freedom in deciding when and where they work.',
    },
    {
      text: 'strict rules',
      vi: 'quy định nghiêm ngặt',
      example: 'Many companies have strict rules about how employees should behave, communicate and dress at work.',
    },
    {
      text: 'show respect',
      vi: 'thể hiện sự tôn trọng',
      example: 'Employees are expected to show respect to their managers and older colleagues.',
    },
    {
      text: 'disrespectful',
      vi: 'thiếu tôn trọng',
      example: 'For example, using informal language when speaking to a manager can be seen as disrespectful.',
    },
    {
      text: 'feel offended',
      vi: 'cảm thấy bị xúc phạm',
      example: "People may avoid saying exactly what they think because they don't want others to feel offended.",
    },
    {
      text: 'misunderstandings',
      vi: 'những hiểu lầm',
      example:
        'Communication can be indirect, so employees need to pay attention to the situation and how people react to avoid misunderstandings.',
    },
  ],
  slides: [
    {
      id: 'title',
      heading: 'Working around the world',
      layout: 'cover',
      blocks: [],
    },
    {
      id: 'warm-up',
      heading: "Let's get started with a warm-up",
      blocks: [
        {
          kind: 'speak',
          prompts: [
            {
              id: 'work-abroad',
              text: 'Talk about your experience working with people from other countries. If you have no experience, discuss whether you would like to work with people from other countries and why.',
            },
          ],
        },
      ],
    },
    {
      id: 'video-intro',
      heading: "In a moment, you'll watch a video about",
      layout: 'section',
      blocks: [{ kind: 'text', text: 'working in South Korea and the US' }],
    },
    {
      id: 'video',
      heading: 'Watch the video',
      instruction: 'Watch the video and tick the points that the speakers discuss.',
      blocks: [
        { kind: 'video', youtubeId: 'i-pJAOPVeAM' },
        {
          kind: 'tick',
          items: [
            { text: 'A. working on projects', correct: true },
            { text: 'B. dress code', correct: false },
            { text: 'C. starting and finishing work', correct: true },
            { text: 'D. having meals at work', correct: true },
            { text: 'E. relationships with colleagues', correct: false },
          ],
        },
      ],
    },
    {
      id: 'choose-statement',
      heading: 'Choose the statement',
      instruction:
        'Watch the video again. In each point (A-C), choose the statement (1-3) that describes South Korea and the one that describes the US. One statement in each point is not mentioned in the video.',
      blocks: [
        {
          kind: 'categorize',
          categories: ['South Korea', 'the US', 'not mentioned'],
          items: [
            { text: '1. Big projects are finished as fast and as well as possible.', answer: 'the US' },
            { text: '2. All employees help to finish a big project.', answer: 'South Korea' },
            { text: '3. The manager decides who finishes the project.', answer: 'not mentioned' },
            { text: '1. If employees take a longer break, they must stay late that day.', answer: 'not mentioned' },
            { text: '2. Employees can leave earlier during quieter periods such as Christmas.', answer: 'the US' },
            { text: '3. Employees must start and finish work at specific times.', answer: 'South Korea' },
            { text: '1. Employees have lunch by themselves in the office.', answer: 'the US' },
            { text: '2. Employees have lunch together in the office kitchen.', answer: 'not mentioned' },
            { text: '3. Employees go out to have lunch.', answer: 'South Korea' },
          ],
          groups: [
            { label: 'A', items: [0, 1, 2] },
            { label: 'B', items: [3, 4, 5] },
            { label: 'C', items: [6, 7, 8] },
          ],
        },
      ],
    },
    {
      id: 'talk-statements',
      heading: "Let's talk!",
      instruction:
        'Look at the statements again. In each point (A-C), say which one best reflects work culture in your country. Then, say which you would feel most comfortable with personally.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            { id: 'work-culture-fit', text: 'Which statement in each point best reflects work culture in your country?' },
            { id: 'work-culture-comfort', text: 'Which would you feel most comfortable with personally?' },
          ],
        },
      ],
    },
    {
      id: 'reading-1',
      heading: "It's reading time!",
      part: '1/2',
      instruction:
        'Read the texts and say which one describes the work culture in the US and which one describes the work culture in South Korea.',
      blocks: [
        {
          kind: 'text',
          text: "A. Many workplaces in this country have a **competitive environment**, where employees try to reach their goals and get promoted. Employees expect managers to **share feedback** that helps them succeed in their role and careers. When there's a disagreement, workers **deal with conflict** through open communication and conversations with managers or colleagues.",
        },
        {
          kind: 'text',
          text: 'Some companies also offer a **flexible schedule**, allowing employees more freedom in deciding when and where they work.',
        },
      ],
    },
    {
      id: 'reading-2',
      heading: "It's reading time!",
      part: '2/2',
      instruction:
        'Read the texts and say which one describes the work culture in the US and which one describes the work culture in South Korea.',
      blocks: [
        {
          kind: 'text',
          text: 'B. Work culture in this country is often formal and focused on teamwork. Many companies have **strict rules** about how employees should behave, communicate and dress at work. Employees are expected to **show respect** to their managers and older colleagues. For example, using informal language when speaking to a manager can be seen as **disrespectful**.',
        },
        {
          kind: 'text',
          text: "People may avoid saying exactly what they think because they don't want others to **feel offended**. Communication can be indirect, so employees need to pay attention to the situation and how people react to avoid **misunderstandings**.",
        },
        {
          kind: 'categorize',
          categories: ['the US', 'South Korea'],
          items: [
            { text: 'Text A', answer: 'the US' },
            { text: 'Text B', answer: 'South Korea' },
          ],
        },
      ],
    },
    {
      id: 'vocabulary',
      heading: "Let's work with some vocabulary!",
      instruction: "Look at the words and phrases in bold from the previous exercise and answer the questions 'Yes' or 'No'.",
      blocks: [
        {
          kind: 'text',
          text: "A. Many workplaces in this country have a **competitive environment**, where employees try to reach their goals and get promoted. Employees expect managers to **share feedback** that helps them succeed in their role and careers. When there's a disagreement, workers **deal with conflict** through open communication and conversations with managers or colleagues.",
        },
        {
          kind: 'text',
          text: 'Some companies also offer a **flexible schedule**, allowing employees more freedom in deciding when and where they work.',
        },
        {
          kind: 'text',
          text: 'B. Work culture in this country is often formal and focused on teamwork. Many companies have **strict rules** about how employees should behave, communicate and dress at work. Employees are expected to **show respect** to their managers and older colleagues. For example, using informal language when speaking to a manager can be seen as **disrespectful**.',
        },
        {
          kind: 'text',
          text: "People may avoid saying exactly what they think because they don't want others to **feel offended**. Communication can be indirect, so employees need to pay attention to the situation and how people react to avoid **misunderstandings**.",
        },
        {
          kind: 'yes-no',
          items: [
            { text: "A. When people feel offended, do they feel upset and hurt by someone's behaviour?", answer: true },
            {
              text: 'B. When you have a flexible schedule, do you have to start and finish work at the same time every day?',
              answer: false,
            },
            { text: "C. When there's a misunderstanding, do two people understand each other correctly?", answer: false },
            { text: 'D. Are workers trying to do better than each other in a competitive environment?', answer: true },
            {
              text: 'E. When you show respect, are you trying to be polite to people and listen to their opinions?',
              answer: true,
            },
            { text: 'F. If the rules are strict, can employees choose not to follow them?', answer: false },
            {
              text: 'G. When someone is disrespectful, do they treat others politely and consider their feelings?',
              answer: false,
            },
            { text: 'H. When you share feedback, do you tell someone what you think about their work?', answer: true },
            { text: 'I. When you deal with conflict, do you try to solve a disagreement?', answer: true },
          ],
        },
      ],
    },
    {
      id: 'think',
      heading: "Let's think!",
      instruction: 'Do the tasks.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            {
              id: 'preferred-culture',
              text: 'Choose one culture you would prefer to work in, South Korean or American, and explain your choice.',
            },
            {
              id: 'culture-mix',
              text: 'Imagine people from these two cultures have to work together. Think of three examples of situations that might cause misunderstanding and say how you would fix them as a manager.',
            },
          ],
        },
      ],
    },
    {
      id: 'practice-1',
      heading: "Now, we'll put it into practice!",
      part: '1/2',
      instruction: 'Complete the gaps with one word each. The first letters are provided.',
      blocks: [
        {
          kind: 'gap-text',
          firstLetters: true,
          text: "A. In Spain, workers can have a [flexible] [schedule], with some workplaces allowing longer lunch breaks and later working hours.\n\nB. In China, professional and personal networks are important as they might help people succeed in a [competitive] [environment].\n\nC. In Denmark, people tend to [share] [feedback] openly, even when they disagree with someone.\n\nD. In Japan, 'yes' can mean 'I understand' rather than 'I agree', which can sometimes cause [misunderstandings].\n\nE. In Brazil, colleagues focus on building personal relationships at work that can help them [deal] [with] [conflict] in the future.",
        },
      ],
    },
    {
      id: 'practice-2',
      heading: "Now, we'll put it into practice!",
      part: '2/2',
      instruction: 'Complete the gaps with one word each. The first letters are provided.',
      blocks: [
        {
          kind: 'gap-text',
          firstLetters: true,
          text: "F. In Germany, companies have [strict] [rules] about punctuality, so employees are expected to arrive on time for meetings.\n\nG. In India, workers [show] [respect] to superiors by addressing them as 'Sir' and 'Madam'.\n\nH. In South Korea, refusing to join after-work dinners with colleagues and managers can be seen as [disrespectful].\n\nI. In the United States, people often share personal stories at work, but they are careful not to make others [feel] [offended] by anything they say.",
        },
      ],
    },
    {
      id: 'discuss',
      heading: "Let's discuss!",
      instruction: 'Look at the workplace behaviours from the previous exercise again and discuss the questions.',
      blocks: [
        {
          kind: 'text',
          text: "A. In Spain, workers can have a flexible schedule, with some workplaces allowing longer lunch breaks and later working hours.\n\nB. In China, professional and personal networks are important as they might help people succeed in a competitive environment.\n\nC. In Denmark, people tend to share feedback openly, even when they disagree with someone.\n\nD. In Japan, 'yes' can mean 'I understand' rather than 'I agree', which can sometimes cause misunderstandings.\n\nE. In Brazil, colleagues focus on building personal relationships at work that can help them deal with conflict in the future.\n\nF. In Germany, companies have strict rules about punctuality, so employees are expected to arrive on time for meetings.\n\nG. In India, workers show respect to superiors by addressing them as 'Sir' and 'Madam'.\n\nH. In South Korea, refusing to join after-work dinners with colleagues and managers can be seen as disrespectful.\n\nI. In the United States, people often share personal stories at work, but they are careful not to make others feel offended by anything they say.",
        },
        {
          kind: 'speak',
          prompts: [
            { id: 'similar-behaviours', text: 'Which are similar to those in your culture?' },
            { id: 'difficult-behaviours', text: 'Which would you find difficult to accept? Why?' },
            { id: 'adopt-behaviours', text: 'Which would you like to adopt in your own workplace?' },
          ],
        },
      ],
    },
    {
      id: 'talk',
      heading: "Let's talk!",
      instruction:
        'Discuss the pros and cons of working in an international team. Consider the perspectives of an employee and an employer.',
      blocks: [
        {
          kind: 'table',
          columns: ['', 'PROS OF WORKING IN AN INTERNATIONAL TEAM', 'CONS OF WORKING IN AN INTERNATIONAL TEAM'],
          rows: ["EMPLOYEE'S PERSPECTIVE", "EMPLOYER'S PERSPECTIVE"],
        },
        {
          kind: 'speak',
          prompts: [
            {
              id: 'pros-cons-employee',
              text: "What are the pros and cons of working in an international team from an employee's perspective?",
            },
            {
              id: 'pros-cons-employer',
              text: "What are the pros and cons of working in an international team from an employer's perspective?",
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
