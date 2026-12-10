import type { Lesson } from '../types'
import { ipa } from './office-software.ipa'

const collocations = [
  'analyze data/results/problems/charts and graphs',
  'calculate the cost/the number of…/how much…',
  'create charts and graphs/content/reports/slides',
  'edit tables/lists/files/texts',
  'insert tables/images/text boxes/rows and columns',
  'manage projects/time/schedules/teams',
]

const doActivities = 'Do the activities below. Use some of the collocations in the box.'

export const officeSoftware: Lesson = {
  id: 'office-software',
  title: 'Office software',
  date: '2026-12-10',
  collection: 'ESL Brains',
  ipa,
  vocabulary: [
    {
      text: 'spreadsheet',
      vi: 'bảng tính',
      example:
        'I keep customer data organized in a spreadsheet, so I often insert extra rows and columns, add extra sections or create different categories for the data.',
    },
    {
      text: 'word processor',
      vi: 'phần mềm soạn thảo văn bản',
      example: 'Think of a word processor and a piece of presentation software you have used and say what tasks you have done using them.',
    },
    {
      text: 'presentation software',
      vi: 'phần mềm trình chiếu',
      example:
        'Choose some scenarios from a–f and give examples of how a spreadsheet, a word processor, a piece of presentation software or other tools can be useful in each.',
    },
    {
      text: 'online battles',
      vi: 'các trận đấu trực tuyến',
      example:
        'He competed in online battles, which were played using spreadsheets, to get to the Microsoft Excel World Championship in Las Vegas.',
    },
    {
      text: 'learn constantly',
      vi: 'học hỏi liên tục',
      example:
        'He says that many new features are added to Microsoft Excel so if you want to win the championship, you have to learn constantly.',
    },
    {
      text: 'analyze sales data',
      vi: 'phân tích dữ liệu bán hàng',
      example: 'I work in finance and one of my monthly tasks is to analyze sales data and write reports based on the data.',
    },
    {
      text: 'calculate the cost',
      vi: 'tính chi phí',
      example:
        "We weren't sure how much money we needed for the trip, so we decided to calculate the cost of plane tickets and accommodation first.",
    },
    {
      text: 'manage employee schedules',
      vi: 'quản lý lịch làm việc của nhân viên',
      example: 'Part of my job as a team leader is to create and manage employee schedules.',
    },
    {
      text: 'create charts and graphs',
      vi: 'tạo biểu đồ',
      example: 'Our customers have to understand trends, so we use data to create charts and graphs for them.',
    },
    {
      text: 'insert extra rows and columns',
      vi: 'chèn thêm hàng và cột',
      example:
        'I keep customer data organized in a spreadsheet, so I often insert extra rows and columns, add extra sections or create different categories for the data.',
    },
    {
      text: 'to-do list',
      vi: 'danh sách việc cần làm',
      example: 'I use the same to-do list every week, but sometimes I edit it if there are some unusual tasks I need to do.',
    },
  ],
  slides: [
    {
      id: 'title',
      heading: 'Office software',
      layout: 'cover',
      blocks: [
        { kind: 'text', text: 'Critical Reading Club' },
        {
          kind: 'link',
          label: "Article: 'I knew I was good at Excel' - World champion finalist (BBC)",
          url: 'https://web.archive.org/web/20250915191737/https://www.bbc.com/news/articles/c78w4nxx8wdo',
        },
      ],
    },
    {
      id: 'warm-up',
      heading: "Let's get started with a warm-up",
      instruction: 'Name some examples of software from each category.',
      blocks: [
        {
          kind: 'questions',
          items: [
            { text: 'spreadsheets:', answer: 'Microsoft Excel, Google Sheets, Apple iWork Numbers, LibreOffice Calc' },
            { text: 'word processors:', answer: 'Microsoft Word, Google Docs, Apple iWork Pages, LibreOffice Writer' },
            { text: 'presentation software:', answer: 'Microsoft PowerPoint, Google Slides, Prezi' },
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
          text: "Harry Watson, 25, is a senior systems analyst in Sudbury, Suffolk, in the east of England. In December, he reached the final of the Microsoft Excel World Championship in Las Vegas.\n\nA friend introduced him to spreadsheet competitions a couple of years ago, and he soon found out that he was good at them. He first noticed his talent at school in Colchester, Essex, where he used spreadsheets far better than his classmates.\n\nTo get to the final, players compete in online battles during the year: they solve unusual game tasks in a spreadsheet that test logical thinking. After play-off rounds, the best players meet in Las Vegas.\n\nIt was Harry's first visit to Nevada, and he found it unlike any other place. Few people have this hobby, so the players are very excited about it: a three-day spreadsheet event sounds crazy, but they take it very seriously. Competitive Excel began around 2013, and this championship started in 2021.\n\nLast time, Harry was fifth in the UK and number 52 in the world, and he wants to reach the final stage next time. That is hard, because the players get much better every year, and new Excel features keep changing the way people compete. He works hard to keep up, and he feels it is like a race that never stops.\n\nIn his free time, Harry plays croquet at the Sudbury Croquet Club, but not at a world level: some members practise five or six times a week, and he does not have that much time.",
        },
        {
          kind: 'link',
          label: "Article: 'I knew I was good at Excel' - World champion finalist (BBC)",
          url: 'https://web.archive.org/web/20250915191737/https://www.bbc.com/news/articles/c78w4nxx8wdo',
        },
      ],
    },
    {
      id: 'remember-article',
      heading: "Let's think!",
      instruction: 'Use the phrases in the box to say what you remember from the article.',
      blocks: [
        {
          kind: 'list',
          items: [
            'great at using spreadsheets',
            'compete in online battles',
            'Microsoft Excel World Championship in Las Vegas',
            'new features added to Microsoft Excel',
          ],
        },
        {
          kind: 'speak',
          prompts: [{ id: 'remember-article', text: 'What do you remember from the article?' }],
          targets: [
            'great at using spreadsheets',
            'compete in online battles',
            'Microsoft Excel World Championship in Las Vegas',
            'new features added to Microsoft Excel',
          ],
        },
        {
          kind: 'questions',
          items: [
            {
              text: "Let's see a possible answer.",
              answer:
                'The article is about a British man who works in IT and is great at using spreadsheets. He competed in online battles, which were played using spreadsheets, to get to the Microsoft Excel World Championship in Las Vegas. He says that many new features are added to Microsoft Excel so if you want to win the championship, you have to learn constantly.',
            },
          ],
        },
      ],
    },
    {
      id: 'talk-spreadsheets',
      heading: "Let's talk!",
      instruction: 'Discuss the questions.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            {
              id: 'spreadsheet-championship',
              text: 'Would you like to take part in a spreadsheet championship like the man in the article? Why/Why not?',
            },
            {
              id: 'spreadsheets-at-work',
              text: 'How important is it to be good at spreadsheets in your job or field? Would you like to be better at using them?',
            },
            { id: 'spreadsheet-tasks', text: 'What are some tasks people do using a spreadsheet?' },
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
      id: 'match',
      heading: 'Match the sentence halves',
      blocks: [
        {
          kind: 'list',
          items: [
            '1. employee schedules.',
            '2. the cost of plane tickets and accommodation first.',
            '3. charts and graphs for them.',
            '4. it if there are some unusual tasks I need to do.',
            '5. sales data and write reports based on the data.',
            '6. extra rows and columns, add extra sections or create different categories for the data.',
          ],
        },
        {
          kind: 'categorize',
          categories: ['1', '2', '3', '4', '5', '6'],
          items: [
            { text: 'A. I work in finance and one of my monthly tasks is to analyze', answer: '5' },
            { text: "B. We weren't sure how much money we needed for the trip, so we decided to calculate", answer: '2' },
            { text: 'C. Part of my job as a team leader is to create and manage', answer: '1' },
            { text: 'D. Our customers have to understand trends, so we use data to create', answer: '3' },
            { text: 'E. I keep customer data organized in a spreadsheet, so I often insert', answer: '6' },
            { text: 'F. I use the same to-do list every week, but sometimes I edit', answer: '4' },
          ],
        },
      ],
    },
    {
      id: 'discuss-tasks',
      heading: "Let's discuss!",
      instruction: 'Look at the tasks again. Then, provide some details about the points below.',
      blocks: [
        {
          kind: 'list',
          items: [
            'I work in finance and one of my monthly tasks is to analyze sales data and write reports based on the data.',
            "We weren't sure how much money we needed for the trip, so we decided to calculate the cost of plane tickets and accommodation first.",
            'Part of my job as a team leader is to create and manage employee schedules.',
            'Our customers have to understand trends, so we use data to create charts and graphs for them.',
            'I keep customer data organized in a spreadsheet, so I often insert extra rows and columns, add extra sections or create different categories for the data.',
            'I use the same to-do list every week, but sometimes I edit it if there are some unusual tasks I need to do.',
          ],
        },
        {
          kind: 'speak',
          prompts: [
            { id: 'tasks-done', text: 'Say which tasks you have done.' },
            { id: 'tasks-not-done', text: "Say which tasks you haven't done." },
            { id: 'tasks-easy', text: 'Say which tasks you find easy.' },
            { id: 'tasks-difficult', text: 'Say which tasks you find difficult.' },
            { id: 'tasks-need-spreadsheet', text: "Say which tasks you can't do without a spreadsheet." },
          ],
        },
      ],
    },
    {
      id: 'collocations-1',
      heading: "Let's think!",
      part: '1/3',
      instruction: doActivities,
      blocks: [
        { kind: 'list', items: collocations },
        {
          kind: 'speak',
          prompts: [
            {
              id: 'word-processor-tasks',
              text: 'A. Think of a word processor and a piece of presentation software you have used and say what tasks you have done using them. Give some details.',
            },
          ],
        },
      ],
    },
    {
      id: 'collocations-2',
      heading: "Let's think!",
      part: '2/3',
      instruction: doActivities,
      blocks: [
        { kind: 'list', items: collocations },
        {
          kind: 'list',
          ordered: 'letters',
          items: [
            'an online shop is analyzing a customer satisfaction survey',
            'a writer is creating an article about successful companies',
            'a wedding planner is organizing a wedding',
            "a financial manager is analyzing a company's financial performance",
            'a marketing team is preparing a new campaign for social media',
            'a project manager is creating a budget for building a new office',
          ],
        },
        {
          kind: 'speak',
          prompts: [
            {
              id: 'tools-in-scenarios',
              text: 'B. Choose some scenarios from a–f and give examples of how a spreadsheet, a word processor, a piece of presentation software or other tools can be useful in each.',
            },
          ],
        },
      ],
    },
    {
      id: 'collocations-3',
      heading: "Let's think!",
      part: '3/3',
      instruction: doActivities,
      blocks: [
        { kind: 'list', items: collocations },
        {
          kind: 'speak',
          prompts: [{ id: 'other-office-software', text: 'C. Say what other office software you use at work and what you use it for.' }],
        },
      ],
    },
    {
      id: 'talk-ai-tools',
      heading: "Let's talk!",
      instruction: 'Look at the tools and say which one in each pair you would prefer to use, and why.',
      blocks: [
        {
          kind: 'speak',
          prompts: [
            {
              id: 'writing-or-meeting-assistant',
              text: 'an AI writing assistant that helps users improve grammar and clarity of texts OR an AI assistant that joins meetings, takes notes and creates to-do lists for teams',
            },
            {
              id: 'workspace-or-email-assistant',
              text: 'an all-in-one online workspace that allows teams to communicate, manage tasks and work with data together OR an AI email assistant that helps you organize, write and send your emails',
            },
            {
              id: 'translation-or-knowledge-assistant',
              text: "a real-time AI language translation tool that is used in meetings where participants speak different languages OR an AI knowledge management assistant that analyzes company documents and provides answers to employees' questions",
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
