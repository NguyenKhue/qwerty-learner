import type { Lesson } from '../types'
import { ipa } from './will-we-live-in-a-smart-city.ipa'

const VIDEO = 'XJVWQEr4Eao'

const services = [
  'A. robots that clean the streets and throw away rubbish',
  'B. app that shows traffic information and suggests the best route',
  'C. online medical advice so that you can talk to your doctor from home',
  'D. smart vehicles that pick you up and drive you to work',
  'E. free public Wi-Fi so that everyone can be connected at all times',
  'F. personal footprint information so that you can check how much fuel you are using when you drive',
  'G. opportunities to take an active role in city issues by suggesting ideas to make the city better',
  'H. mobility hubs all around the city so that you can find bikes, scooters or cars to rent and get around, all in one place',
  "I. phone charging stations so that you don't need to worry about your phone running out of battery",
]

const surveyInstruction =
  'Imagine the government wants to introduce mobility hubs in your city or town, but you must do a survey first. Do the tasks and give details if possible.'
const surveyTaskB = 'B. Choose the answer that is true for you or provide your own answer.'

const practiceInstruction =
  'For each statement, choose one of the future uses. Then, complete the gaps with the correct future forms of the verbs in brackets.'
const dialoguesInstruction = 'Complete line b in the dialogues using different future forms.'

export const willWeLiveInASmartCity: Lesson = {
  id: 'will-we-live-in-a-smart-city',
  title: 'Will we live in a smart city?',
  date: '2026-12-07',
  collection: 'ESL Brains',
  ipa,
  vocabulary: [
    {
      text: 'smart city',
      vi: 'thành phố thông minh (dùng công nghệ để vận hành)',
      example: 'Match the halves to create services a smart city can offer.',
    },
    {
      text: 'traffic jam',
      vi: 'tắc đường, kẹt xe',
      example: 'Look at the problems and choose one that is true for your city or town: traffic jams.',
    },
    {
      text: 'green spaces',
      vi: 'không gian xanh (công viên, vườn cây)',
      example: 'I think cities will have fewer green spaces in the future.',
    },
    {
      text: 'throw away rubbish',
      vi: 'vứt rác',
      example: 'robots that clean the streets and throw away rubbish',
    },
    {
      text: 'footprint',
      vi: 'dấu chân (tác động của một việc như lái xe lên môi trường)',
      example: 'personal footprint information so that you can check how much fuel you are using when you drive',
    },
    {
      text: 'pick you up',
      vi: 'đón bạn',
      example: 'smart vehicles that pick you up and drive you to work',
    },
    {
      text: 'take an active role in',
      vi: 'tham gia tích cực vào',
      example: 'opportunities to take an active role in city issues by suggesting ideas to make the city better',
    },
    {
      text: 'mobility hub',
      vi: 'trạm di chuyển (nơi thuê xe đạp, xe scooter, ô tô… ở cùng một chỗ)',
      example: 'mobility hubs all around the city so that you can find bikes, scooters or cars to rent and get around, all in one place',
    },
    {
      text: 'get around',
      vi: 'đi lại (trong thành phố)',
      example: "I think I'll get around the city more easily and quickly.",
    },
    {
      text: 'running out of battery',
      vi: 'hết pin',
      example: "phone charging stations so that you don't need to worry about your phone running out of battery",
    },
    {
      text: 'charging station',
      vi: 'trạm sạc',
      example: "Don't worry. We'll just use the charging station in the park.",
    },
    {
      text: 'going to',
      vi: 'sẽ (be going to: kế hoạch đã định; dự đoán dựa trên điều đang thấy)',
      example: "Good idea. It looks like it's going to rain soon.",
    },
    {
      text: 'future arrangement',
      vi: 'việc đã hẹn trong tương lai (có giờ cụ thể, có người khác), dùng be + V-ing',
      example: 'to talk about a future arrangement (with specific time and other people)',
    },
  ],
  slides: [
    {
      id: 'title',
      heading: 'Will we live in a smart city?',
      layout: 'cover',
      blocks: [],
    },
    {
      id: 'warm-up',
      heading: "Let's get started with a warm-up",
      instruction:
        'Look at the problems and choose one that is true for your city or town. Add more information about it and say if technology can help fix it.',
      blocks: [
        {
          kind: 'list',
          items: [
            'dirty streets',
            'not enough parking spaces',
            'not enough streetlights',
            'dangerous neighbourhoods',
            'traffic jams',
            'air/water pollution',
            'not enough green spaces',
            'not enough buses or trains',
          ],
        },
        {
          kind: 'speak',
          prompts: [
            {
              id: 'city-problem',
              text: 'Look at the problems and choose one that is true for your city or town. Add more information about it and say if technology can help fix it.',
            },
          ],
        },
      ],
    },
    {
      id: 'match',
      heading: "Let's think!",
      instruction: 'Match the halves to create services a smart city can offer.',
      blocks: [
        {
          kind: 'list',
          items: [
            '1. you can talk to your doctor from home',
            '2. suggests the best route',
            '3. you can check how much fuel you are using when you drive',
            '4. everyone can be connected at all times',
            '5. suggesting ideas to make the city better',
            '6. you can find bikes, scooters or cars to rent and get around, all in one place',
            '7. throw away rubbish',
            "8. you don't need to worry about your phone running out of battery",
            '9. drive you to work',
          ],
        },
        {
          kind: 'categorize',
          categories: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
          items: [
            { text: 'A. robots that clean the streets and', answer: '7' },
            { text: 'B. app that shows traffic information and', answer: '2' },
            { text: 'C. online medical advice so that', answer: '1' },
            { text: 'D. smart vehicles that pick you up and', answer: '9' },
            { text: 'E. free public Wi-Fi so that', answer: '4' },
            { text: 'F. personal footprint information so that', answer: '3' },
            { text: 'G. opportunities to take an active role in city issues by', answer: '5' },
            { text: 'H. mobility hubs all around the city so that', answer: '6' },
            { text: 'I. phone charging stations so that', answer: '8' },
          ],
        },
        { kind: 'text', text: '**footprint:** the impact something, such as driving, has on the environment' },
      ],
    },
    {
      id: 'video-intro',
      heading: "In a moment, you'll watch a video about:",
      layout: 'section',
      blocks: [{ kind: 'text', text: 'smart cities' }],
    },
    {
      id: 'watch',
      heading: 'Watch the video',
      instruction: 'Watch the video and say which three of the services are not mentioned.',
      blocks: [
        { kind: 'video', youtubeId: VIDEO },
        {
          kind: 'tick',
          items: services.map((text, index) => ({ text, correct: [2, 4, 8].includes(index) })),
        },
      ],
    },
    {
      id: 'verbs',
      heading: 'Complete the statements',
      instruction: 'Complete the statements from the video with the missing verbs.',
      blocks: [
        {
          kind: 'gap-text',
          text: 'A. You are brushing your teeth and at the same time the city is [cleaning] itself.\n\nB. You will find [booking] your smart vehicle as easy as ordering food.\n\nC. As you [drive] through town, you can check your personal footprint or actively participate in city issues.\n\nD. Everything is completely connected and [communicates] with everything else.\n\nE. Later tomorrow you are [working] on your next great idea while your smart city administration can optimize the city.\n\nF. Tomorrow, the air in cities will be clean and parking spaces will [become] parks.',
        },
        { kind: 'text', text: 'Watch the video again and check your answers.' },
        { kind: 'video', youtubeId: VIDEO },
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
            {
              id: 'video-opinion',
              text: 'What do you think about the video? Would you like to live in a smart city like that?',
            },
            {
              id: 'services-most',
              text: 'Which of the services from the video would you like to use the most? Which one would you not want to use?',
            },
            { id: 'other-services', text: 'What other services do you think should be available in a smart city?' },
            { id: 'available-now', text: 'Are any of the services from the video available where you live now?' },
          ],
        },
      ],
    },
    {
      id: 'survey-1',
      heading: "Let's think!",
      part: '1/4',
      instruction: surveyInstruction,
      blocks: [
        {
          kind: 'text',
          text: 'A. Put the services we are going to provide in order from 1 to 4, with 1 being the one you like the most.',
        },
        {
          kind: 'list',
          items: [
            'a. We are going to offer bikes, scooters, smart cars and electric buses.',
            'b. You are going to wait for your transport in warm and safe places.',
            'c. You are going to pay by card only.',
            'd. You are going to find traffic and transport information on our Mobility App.',
          ],
        },
        {
          kind: 'speak',
          prompts: [
            {
              id: 'survey-order',
              text: 'A. Put the services we are going to provide in order from 1 to 4, with 1 being the one you like the most.',
            },
          ],
        },
      ],
    },
    {
      id: 'survey-2',
      heading: "Let's think!",
      part: '2/4',
      instruction: surveyInstruction,
      blocks: [
        { kind: 'text', text: surveyTaskB },
        {
          kind: 'list',
          items: [
            "1. I think I'll get around the city more easily and quickly.",
            "2. I think I'll be able to travel to distant places.",
            "3. It won't mean a big change for me.",
          ],
        },
        {
          kind: 'speak',
          prompts: [{ id: 'survey-daily-life', text: 'a. How do you think the new mobility hubs will improve your daily life?' }],
        },
      ],
    },
    {
      id: 'survey-3',
      heading: "Let's think!",
      part: '3/4',
      instruction: surveyInstruction,
      blocks: [
        { kind: 'text', text: surveyTaskB },
        {
          kind: 'list',
          items: [
            "1. I'll pick the scooter. It's quick and fun.",
            "2. I'll take the car for comfort.",
            "3. I'll choose the bike to be active.",
            "4. I'll take the bus if it's cheaper.",
            '5. None of the above.',
          ],
        },
        {
          kind: 'speak',
          prompts: [{ id: 'survey-transport', text: 'b. Which type of transport will you use the most?' }],
        },
      ],
    },
    {
      id: 'survey-4',
      heading: "Let's think!",
      part: '4/4',
      instruction: surveyInstruction,
      blocks: [
        { kind: 'text', text: surveyTaskB },
        {
          kind: 'list',
          items: [
            '1. Yes. I can see from the topics that the meeting is going to be interesting.',
            "2. Sorry, I'm visiting a friend on Friday.",
            "3. Sorry, I'm not interested so I'm not going to attend.",
          ],
        },
        {
          kind: 'speak',
          prompts: [
            {
              id: 'survey-meeting',
              text: 'c. Would you like to attend a town meeting on Friday to discuss the new plans and make suggestions?',
            },
          ],
        },
      ],
    },
    {
      id: 'grammar',
      heading: "It's grammar time!",
      instruction: 'Look at the survey answers (A-E) and match them with the correct future use (1-5).',
      blocks: [
        {
          kind: 'list',
          items: [
            '1. to talk about a decision made at the moment of speaking',
            '2. to talk about a plan',
            '3. to make a prediction based on what you see or know',
            '4. to talk about a future arrangement (with specific time and other people)',
            '5. to make a prediction based on your opinion',
          ],
        },
        {
          kind: 'categorize',
          categories: ['1', '2', '3', '4', '5'],
          items: [
            { text: 'A. We are going to offer bikes, scooters, smart cars and electric buses.', answer: '2' },
            { text: "B. I think I'll be able to travel to distant places.", answer: '5' },
            { text: "C. I'll take the bus if it's cheaper.", answer: '1' },
            { text: 'D. I can see from the topics that the meeting is going to be interesting.', answer: '3' },
            { text: "E. Sorry, I'm visiting a friend on Friday.", answer: '4' },
          ],
        },
      ],
    },
    {
      id: 'practice-1',
      heading: "Let's practice!",
      part: '1/2',
      instruction: practiceInstruction,
      blocks: [
        {
          kind: 'text',
          text: 'EXAMPLE plan/future arrangement: We are going to offer (offer) better bus connections in our city.',
        },
        {
          kind: 'gap-text',
          text: "A. decision made at the moment of speaking/plan: It's started raining so I'm not sure about the bike now. I guess I [will take|'ll take] (take) the bus this time.\n\nB. prediction based on what you see or know/prediction based on your opinion: Look at those two scooters speeding. They [are going to crash|'re going to crash] (crash)!\n\nC. prediction based on what you see or know/prediction based on your opinion: I think cities [will have|'ll have] (have) fewer green spaces in the future.\n\nD. future arrangement/plan: Tomorrow at 8 p.m. Sally [is meeting|'s meeting] (meet) her neighbours to discuss a future park.",
        },
      ],
    },
    {
      id: 'practice-2',
      heading: "Let's practice!",
      part: '2/2',
      instruction: practiceInstruction,
      blocks: [
        {
          kind: 'gap-text',
          text: "E. prediction based on what you see or know/future arrangement: I need to be there very early – I [am taking|'m taking] (take) the 7:30 a.m. train.\n\nF. decision made at the moment of speaking/plan: Oh, the traffic is awful. I [will take|'ll take] (take) a different route. Let me check on the traffic app.\n\nG. future arrangement/plan: They [are going to move|'re going to move] (move) to a new city next month. His wife has got a new job there.",
        },
      ],
    },
    {
      id: 'dialogues-1',
      heading: "Let's practice!",
      part: '1/2',
      instruction: dialoguesInstruction,
      blocks: [
        {
          kind: 'text',
          text: "EXAMPLE\na: Oh no, my battery is almost dead and I need my phone tonight.\nb: Don't worry. We'll just use the charging station in the park.",
        },
        {
          kind: 'questions',
          items: [
            {
              text: "A. a: Sorry, your car isn't ready yet. We need to fix a few more things.",
              answer: "OK, thanks. I'll take the bus then.",
            },
            {
              text: "B. a: I don't know why the main street is closed tonight.",
              answer: 'The local band is performing at 9 p.m.',
            },
            {
              text: "C. a: Let's call a taxi right now or we'll get wet.",
              answer: "Good idea. It looks like it's going to rain soon.",
            },
            {
              text: 'D. a: The local government is going to put cameras all around the city.',
              answer: 'I think the city will be much safer, right?',
            },
          ],
        },
      ],
    },
    {
      id: 'dialogues-2',
      heading: "Let's practice!",
      part: '2/2',
      instruction: dialoguesInstruction,
      blocks: [
        {
          kind: 'questions',
          items: [
            {
              text: 'E. a: Look at those smart cleaning robots in the park. They are so quick.',
              answer: 'They are going to clean the park in minutes.',
            },
            {
              text: "F. a: We're late for the show and I'm not sure what route to take.",
              answer: "I'll check the app for the quickest route.",
            },
            {
              text: 'G. a: The app is down because they are working on updates.',
              answer: 'I know. They are going to add more features.',
            },
            {
              text: "H. a: Don't you agree that public transport is really good these days?",
              answer: 'True. I think there will be fewer cars on the road in the future.',
            },
            {
              text: 'I. a: Have you remembered we have plans for this evening?',
              answer: "Sorry, I forgot! I'm meeting my sister for dinner.",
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
