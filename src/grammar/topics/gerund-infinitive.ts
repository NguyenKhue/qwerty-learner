import type { GrammarTopic } from '../types'
import { ipa } from './gerund-infinitive.ipa'

export const gerundInfinitive: GrammarTopic = {
  id: 'gerund-infinitive',
  summary:
    'Có động từ đi với V-ing, có động từ đi với to + động từ nguyên mẫu; vài động từ dùng được cả hai, còn stop, remember, forget, try thì đổi nghĩa theo dạng.',
  theory: [
    {
      heading: 'Động từ + V-ing: enjoy, finish, mind, avoid…',
      text: "Một số động từ luôn theo sau là **V-ing (gerund)**, không phải to + động từ. Nhóm hay gặp: **enjoy, finish, mind, avoid, keep, suggest, practice, miss, imagine, can't stand**.\n\nCông thức: **subject + động từ + V-ing**. Ví dụ: **I enjoy reading.**, **She finished writing the report.** **Mind** và **suggest** cũng đi với V-ing: **Do you mind opening the window?**, **He suggested going to the beach.**\n\nLưu ý: **suggest** đi với **V-ing** hoặc **suggest that + chủ ngữ + động từ nguyên mẫu**, không đi với _suggest + tân ngữ + to + verb_.",
      table: {
        columns: ['Thể', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'subject + verb + V-ing', 'I enjoy reading.'],
          ['Phủ định', 'subject + do/does/did not + verb + V-ing', "I don't enjoy reading."],
          ['Câu hỏi', 'Do/Does/Did + subject + verb + V-ing?', 'Do you enjoy reading?'],
        ],
      },
      examples: [
        { en: 'I enjoy reading.', vi: 'Tôi thích đọc sách.' },
        { en: 'She finished writing the report.', vi: 'Cô ấy đã viết xong báo cáo.' },
        { en: 'He suggested going to the beach.', vi: 'Anh ấy gợi ý đi biển.', note: 'Sau "suggest" là V-ing.' },
      ],
    },
    {
      heading: 'Động từ + to + động từ nguyên mẫu',
      text: 'Nhóm động từ thứ hai đi với **to + động từ nguyên mẫu (base verb)**: **want, need, decide, hope, plan, agree, promise, refuse, learn, would like**.\n\nCông thức: **subject + động từ + to + base verb**. Ví dụ: **I decided to leave.**, **She promised to call me tonight.**\n\nCấu trúc **động từ + tân ngữ + to + base verb** dùng khi người làm việc thứ hai khác chủ ngữ: **I want you to help me.**, **She asked me to wait.** Tiếng Việt nói "tôi muốn bạn giúp tôi", nhưng tiếng Anh không dùng "that" ở đây: không nói _I want that you help me_.\n\n**To + base verb** cũng diễn tả **mục đích (purpose)**: **I went to the store to buy milk.** (không nói _for to buy_). Riêng **make** và **let** + tân ngữ + động từ nguyên mẫu thì **không có to**: **My mom made me clean my room.**',
      examples: [
        { en: 'I decided to leave.', vi: 'Tôi quyết định rời đi.' },
        { en: 'I want you to help me.', vi: 'Tôi muốn bạn giúp tôi.', note: 'want + tân ngữ + to + động từ.' },
        { en: 'I went to the store to buy milk.', vi: 'Tôi đến cửa hàng để mua sữa.', note: '"To buy" chỉ mục đích.' },
      ],
    },
    {
      heading: 'like, love, hate, start, begin, continue: hai dạng đều đúng',
      text: 'Với **like, love, hate, start, begin, continue**, cả **V-ing** và **to + base verb** đều đúng và nghĩa gần như nhau: **I like swimming.** = **I like to swim.**, **She started crying.** = **She started to cry.**\n\nVới **like, love, hate**, khác biệt rất nhỏ: **V-ing** nhấn vào bản thân hoạt động, **to + verb** nhấn vào thói quen hoặc lựa chọn. Trong câu giao tiếp hằng ngày, hai dạng dùng thay nhau được.\n\nNgoại lệ quan trọng: **would like** và **would love** chỉ đi với **to + base verb**: **I would like to go home.** (không nói _I would like going home_). **Would like** là cách nói lịch sự của "muốn".',
      examples: [
        { en: 'I love cooking.', vi: 'Tôi thích nấu ăn.' },
        { en: 'She started to cry.', vi: 'Cô ấy bắt đầu khóc.', note: 'Cũng đúng: "She started crying."' },
        { en: 'I would like to go home.', vi: 'Tôi muốn về nhà.', note: '"Would like" chỉ đi với to + động từ.' },
      ],
    },
    {
      heading: 'stop, remember, forget, try: nghĩa đổi theo dạng',
      text: 'Bốn động từ này đổi nghĩa tùy theo V-ing hay to + verb. Đây là chỗ dễ sai nhất.\n\n- **stop + V-ing** = dừng hẳn việc đó: **I stopped smoking.** (tôi bỏ thuốc)\n- **stop + to + verb** = dừng lại để làm việc khác: **I stopped to smoke.** (tôi dừng lại để hút một điếu)\n- **remember + V-ing** = nhớ là mình đã làm: **I remember locking the door.**\n- **remember + to + verb** = nhớ phải làm: **Remember to lock the door.**\n- **forget + to + verb** = quên làm: **I forgot to lock the door.**\n- **try + V-ing** = thử cách gì: **Try restarting the computer.**\n- **try + to + verb** = cố gắng làm: **I tried to open the door.**',
      table: {
        columns: ['Động từ', '+ V-ing', '+ to + verb'],
        rows: [
          ['stop', 'dừng hẳn: I stopped smoking.', 'dừng lại để làm: I stopped to smoke.'],
          ['remember', 'nhớ đã làm: I remember locking the door.', 'nhớ phải làm: Remember to lock the door.'],
          ['forget', "quên đã làm (ít dùng): I'll never forget meeting her.", 'quên làm: I forgot to lock the door.'],
          ['try', 'thử: Try restarting the computer.', 'cố gắng: I tried to open the door.'],
        ],
      },
      examples: [
        { en: 'I stopped smoking.', vi: 'Tôi đã bỏ thuốc.', note: 'stop + V-ing = dừng hẳn.' },
        { en: 'I stopped to smoke.', vi: 'Tôi dừng lại để hút thuốc.', note: 'stop + to + verb = dừng lại để làm việc khác.' },
        { en: 'Remember to lock the door.', vi: 'Nhớ khóa cửa nhé.', note: 'remember + to + verb = nhớ phải làm.' },
      ],
    },
    {
      heading: 'V-ing sau giới từ và V-ing làm chủ ngữ',
      text: 'Sau **giới từ (preposition)** luôn là **V-ing**: **interested in learning**, **good at cooking**, **before leaving**, **thank you for helping**. Cụm **look forward to** cũng có **to là giới từ**, nên sau đó là V-ing: **I look forward to seeing you.** (không nói _to see_). Tương tự, **be used to + V-ing** (quen với) ở bài used to cũng theo quy tắc này.\n\n**V-ing** có thể làm **chủ ngữ (subject)** của câu: **Swimming is good exercise.**, **Reading helps me relax.** Không dùng động từ nguyên mẫu: không nói _Swim is good exercise_.\n\nCòn **to + base verb** sau **want**, **decide** không phải giới từ, nên đừng lẫn hai loại "to".',
      examples: [
        { en: "I'm interested in learning Japanese.", vi: 'Tôi quan tâm đến việc học tiếng Nhật.', note: 'Sau giới từ "in" là V-ing.' },
        { en: 'She is good at cooking.', vi: 'Cô ấy nấu ăn giỏi.', note: 'Sau giới từ "at" là V-ing.' },
        { en: 'Swimming is good exercise.', vi: 'Bơi là một bài tập tốt.', note: 'V-ing làm chủ ngữ.' },
      ],
    },
  ],
  examples: [
    { en: 'I enjoy reading before bed.', vi: 'Tôi thích đọc sách trước khi ngủ.' },
    { en: 'Do you mind opening the window?', vi: 'Bạn có phiền mở cửa sổ không?', note: 'Sau "mind" là V-ing.' },
    { en: 'I decided to leave early.', vi: 'Tôi quyết định rời đi sớm.' },
    { en: 'I want you to help me with this.', vi: 'Tôi muốn bạn giúp tôi việc này.', note: 'want + tân ngữ + to + động từ.' },
    { en: 'I went to the store to buy milk.', vi: 'Tôi đến cửa hàng để mua sữa.', note: '"To buy" chỉ mục đích.' },
    { en: 'I stopped smoking last year.', vi: 'Năm ngoái tôi bỏ thuốc.', note: 'stop + V-ing = dừng hẳn việc đó.' },
    { en: 'Remember to lock the door.', vi: 'Nhớ khóa cửa nhé.', note: 'remember + to + verb = nhớ phải làm.' },
    { en: "I'm interested in learning Japanese.", vi: 'Tôi quan tâm đến việc học tiếng Nhật.' },
    {
      en: 'I look forward to seeing you.',
      vi: 'Tôi mong được gặp bạn.',
      note: '"To" ở đây là giới từ, nên sau đó là V-ing.',
    },
    { en: 'Swimming is good exercise.', vi: 'Bơi là một bài tập tốt.', note: 'V-ing làm chủ ngữ.' },
  ],
  mistakes: [
    {
      wrong: 'I enjoy to read.',
      right: 'I enjoy reading.',
      why: 'Sau "enjoy" dùng V-ing, không dùng to + động từ.',
    },
    {
      wrong: 'I want going home.',
      right: 'I want to go home.',
      why: 'Sau "want" dùng to + động từ nguyên mẫu, không dùng V-ing.',
    },
    {
      wrong: 'I want that you help me.',
      right: 'I want you to help me.',
      why: 'Tiếng Anh không dùng "want that". Dùng want + tân ngữ + to + động từ.',
    },
    {
      wrong: "I'm interested in learn English.",
      right: "I'm interested in learning English.",
      why: 'Sau giới từ "in" phải là V-ing.',
    },
    {
      wrong: 'I look forward to see you.',
      right: 'I look forward to seeing you.',
      why: '"To" trong "look forward to" là giới từ, nên sau đó là V-ing.',
    },
    {
      wrong: 'Swim is good exercise.',
      right: 'Swimming is good exercise.',
      why: 'Khi V-ing làm chủ ngữ, phải dùng dạng -ing, không dùng động từ nguyên mẫu.',
    },
  ],
  exercises: [
    {
      id: 'choose-form',
      title: 'Choose the right form',
      instruction: 'Chọn từ hoặc câu tiếng Anh đúng.',
      kind: 'choose',
      items: [
        {
          text: 'Tôi thích đọc sách trước khi ngủ.',
          options: ['I enjoy to read before bed.', 'I enjoy reading before bed.', 'I enjoy read before bed.'],
          answer: 1,
          explain: 'Sau "enjoy" dùng V-ing: enjoy reading.',
        },
        {
          text: 'Cô ấy quyết định rời đi sớm.',
          options: ['She decided leaving early.', 'She decided to leave early.', 'She decided leave early.'],
          answer: 1,
          explain: 'Sau "decide" dùng to + động từ nguyên mẫu.',
        },
        {
          text: 'I want ___ me with this.',
          options: ['you to help', 'you help', 'that you help'],
          answer: 0,
          explain: 'want + tân ngữ + to + động từ: want you to help.',
        },
        {
          text: "I'm interested in ___ Japanese.",
          options: ['learn', 'to learn', 'learning'],
          answer: 2,
          explain: 'Sau giới từ "in" dùng V-ing.',
        },
        {
          text: '___ is good exercise.',
          options: ['Swim', 'Swimming', 'To swimming'],
          answer: 1,
          explain: 'V-ing làm chủ ngữ: Swimming is good exercise.',
        },
        {
          text: "I stopped ___ last year. Now I don't smoke.",
          options: ['to smoke', 'smoking', 'smoke'],
          answer: 1,
          explain: 'stop + V-ing = dừng hẳn việc đó; ở đây là bỏ thuốc.',
        },
        {
          text: 'She suggested ___ to the beach.',
          options: ['to go', 'going', 'go'],
          answer: 1,
          explain: 'suggest + V-ing; không dùng suggest + tân ngữ + to + verb.',
        },
        {
          text: 'I would like ___ home now.',
          options: ['going', 'to go', 'go'],
          answer: 1,
          explain: 'would like + to + động từ nguyên mẫu, không dùng V-ing.',
        },
      ],
    },
    {
      id: 'gap-form',
      title: 'Complete the sentence',
      instruction: 'Điền dạng đúng của động từ trong ngoặc.',
      kind: 'gap',
      items: [
        {
          text: 'She enjoys [cooking] dinner for her family.',
          cue: '(cook)',
          explain: 'Sau "enjoy" dùng V-ing.',
        },
        {
          text: 'I need [to study] for the test tonight.',
          cue: '(study)',
          explain: 'Sau "need" dùng to + động từ nguyên mẫu.',
        },
        {
          text: 'Do you mind [waiting] a few minutes?',
          cue: '(wait)',
          explain: 'Sau "mind" dùng V-ing.',
        },
        {
          text: 'He promised [to help] us.',
          cue: '(help)',
          explain: 'Sau "promise" dùng to + động từ nguyên mẫu.',
        },
        {
          text: "I'm good at [drawing].",
          cue: '(draw)',
          explain: 'Sau giới từ "at" dùng V-ing.',
        },
        {
          text: 'We plan [to leave] at seven.',
          cue: '(leave)',
          explain: 'Sau "plan" dùng to + động từ nguyên mẫu.',
        },
        {
          text: 'He kept [talking] during the movie.',
          cue: '(talk)',
          explain: 'Sau "keep" dùng V-ing.',
        },
        {
          text: 'I look forward to [seeing] you.',
          cue: '(see)',
          explain: '"To" trong "look forward to" là giới từ, nên sau đó là V-ing.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'I enjoy to read books.',
          answers: ['I enjoy reading books.'],
          explain: 'Sau "enjoy" dùng V-ing.',
        },
        {
          wrong: 'She wants going home.',
          answers: ['She wants to go home.'],
          explain: 'Sau "want" dùng to + động từ nguyên mẫu.',
        },
        {
          wrong: 'I want that you help me.',
          answers: ['I want you to help me.'],
          explain: 'Không dùng "want that"; dùng want + tân ngữ + to + động từ.',
        },
        {
          wrong: "I'm interested in learn English.",
          answers: ["I'm interested in learning English.", 'I am interested in learning English.'],
          explain: 'Sau giới từ "in" phải là V-ing.',
        },
        {
          wrong: 'I suggest you to go home.',
          answers: ['I suggest going home.', 'I suggest that you go home.', 'I suggest you go home.'],
          explain: 'suggest + V-ing hoặc suggest that + chủ ngữ + động từ nguyên mẫu.',
        },
        {
          wrong: 'I went to the store for to buy milk.',
          answers: ['I went to the store to buy milk.'],
          explain: 'Mục đích dùng to + động từ, không dùng "for to".',
        },
      ],
    },
    {
      id: 'rewrite',
      title: 'Rewrite the sentence',
      instruction: 'Viết lại câu theo từ gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'She started to cry.',
          cue: 'V-ing',
          answers: ['She started crying.'],
          explain: 'Sau "start" dùng được cả V-ing và to + động từ.',
        },
        {
          text: 'I stopped to smoke.',
          cue: 'bỏ thuốc (dừng hẳn)',
          answers: ['I stopped smoking.'],
          explain: 'stop + V-ing = dừng hẳn việc đó.',
        },
        {
          text: 'She helps me.',
          cue: 'I want ...',
          answers: ['I want her to help me.'],
          explain: 'want + tân ngữ + to + động từ.',
        },
        {
          text: 'I went to the store. I bought milk.',
          cue: 'nối thành một câu với to + động từ (mục đích)',
          answers: ['I went to the store to buy milk.'],
          explain: 'to + động từ diễn tả mục đích.',
        },
        {
          text: 'Swimming is good exercise.',
          cue: 'câu hỏi',
          answers: ['Is swimming good exercise?'],
          explain: 'V-ing làm chủ ngữ; câu hỏi đảo "is" lên trước.',
        },
        {
          text: "I'm interested in learning Japanese.",
          cue: 'phủ định',
          answers: ["I'm not interested in learning Japanese.", 'I am not interested in learning Japanese.'],
          explain: 'Thêm "not" sau "am"; sau giới từ "in" vẫn là V-ing.',
        },
      ],
    },
    {
      id: 'write',
      title: 'Write your own',
      instruction: 'Tự viết câu, rồi bấm Check with AI để được sửa, hoặc xem câu mẫu.',
      kind: 'write',
      prompts: [
        {
          id: 'my-hobbies',
          task: "Viết 2–3 câu về sở thích của bạn. Dùng ít nhất hai động từ + V-ing (enjoy, love, mind, can't stand…) và một câu với to + động từ.",
          target: 'verb + -ing and verb + to + base verb',
          model: "I enjoy reading and I love cooking. I can't stand waiting in long lines. I want to learn to play the guitar.",
        },
        {
          id: 'weekend-plan',
          task: 'Viết 2–3 câu về kế hoạch cuối tuần. Dùng to + động từ sau want, plan hoặc hope, và một câu nêu mục đích với to.',
          target: 'to + base verb for plans and purpose',
          model: "I plan to visit my parents this weekend. I hope to see my old friends. I'm going to the market to buy some fruit.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Verb patterns: verb + infinitive or verb + -ing?',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/verb-patterns-verb-infinitive-or-verb-ing',
    },
    {
      label: 'Cambridge Dictionary — Hate, like, love and prefer',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/hate-like-love-and-prefer',
    },
    {
      label: 'Cambridge Dictionary — Stop + -ing form or to-infinitive',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/stop-ing-form-or-to-infinitive',
    },
  ],
  ipa,
}
