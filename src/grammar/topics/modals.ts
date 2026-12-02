import type { GrammarTopic } from '../types'
import { ipa } from './modals.ipa'

export const modals: GrammarTopic = {
  id: 'modals',
  summary:
    "Động từ khuyết thiếu đứng trước động từ nguyên mẫu, không chia và không cần trợ động từ; mustn't là 'không được', còn don't have to là 'không cần'.",
  theory: [
    {
      heading: 'Hình thức: modal + động từ nguyên mẫu',
      text: "Động từ khuyết thiếu (modal verb) — **can, could, must, should** — đứng ngay trước **động từ nguyên mẫu không có to**: **can swim**, **must go**, **should rest**.\n\nBa điều cần nhớ:\n\n- **Không thêm -s** với he/she/it: **She can swim.** (không phải _She cans swim._)\n- **Không dùng do/does** trong câu hỏi và phủ định: **Can you help me?**, **You shouldn't worry.** (không phải _Do you can help me?_)\n- **Không có to** sau modal: **I can swim.** (không phải _I can to swim._)\n\n**Have to** không phải modal thật: nó chia theo chủ ngữ và thì (**has to**, **had to**, **will have to**) và dùng do/does/did trong câu hỏi, phủ định.",
      table: {
        columns: ['Dạng câu', 'can', 'must', 'should'],
        rows: [
          ['Khẳng định', 'She can swim.', 'She must work.', 'She should rest.'],
          ['Phủ định', "She can't swim.", "She mustn't smoke.", "She shouldn't worry."],
          ['Câu hỏi', 'Can she swim?', 'Does she have to work? (Must she…? rất hiếm)', 'Should she rest?'],
        ],
      },
      examples: [
        { en: 'She can swim very well.', vi: 'Cô ấy bơi rất giỏi.' },
        { en: "He can't come today.", vi: 'Hôm nay anh ấy không thể đến.' },
        { en: 'Can you help me?', vi: 'Bạn giúp tôi được không?', note: 'Đảo "can" lên trước chủ ngữ, không dùng "do".' },
      ],
    },
    {
      heading: "can / can't: khả năng; could: khả năng trong quá khứ",
      text: "**Can** nói về khả năng: biết làm gì, hoặc việc gì đó có thể xảy ra.\n\n- **Khả năng của người**: **I can speak English.** — **I can't drive.**\n- **Khả năng chung của sự vật, hiện tượng**: **This road can be dangerous at night.**\n\n**Could** là dạng quá khứ của can khi nói về khả năng đã có trong quá khứ: **I could swim when I was five.** Khi nói chung về khả năng cũ, could là đủ; với một việc cụ thể làm được trong quá khứ, người Mỹ hay nói **was able to**.\n\nCan cho khả năng chung; may/might cho khả năng cụ thể sẽ học ở bài khác.",
      examples: [
        { en: 'I can speak English.', vi: 'Tôi biết nói tiếng Anh.' },
        { en: "She can't drive.", vi: 'Cô ấy không biết lái xe.' },
        { en: 'I could swim when I was five.', vi: 'Tôi biết bơi từ khi lên năm.', note: 'Khả năng trong quá khứ dùng "could".' },
      ],
    },
    {
      heading: 'can / could: xin phép và nhờ vả',
      text: "Dùng **can** và **could** để xin phép và nhờ vả. **Could** lịch sự hơn **can**, nhưng ở đây nó **không** phải thì quá khứ.\n\n- **Xin phép**: **Can I open the window?** / **Could I use your phone?**\n- **Nhờ ai làm gì**: **Can you help me?** / **Could you help me?**\n\nTrả lời ngắn: **Yes, you can.** / **No, you can't.** Với **Could I...?**, người ta vẫn trả lời bằng **can**: **Yes, you can.**",
      examples: [
        { en: 'Can I borrow your pen?', vi: 'Tôi mượn bút của bạn được không?' },
        { en: 'Could you help me?', vi: 'Bạn giúp tôi được không?', note: 'Lịch sự hơn "Can you help me?".' },
        { en: 'Could I use your phone?', vi: 'Tôi dùng điện thoại của bạn được không?' },
      ],
    },
    {
      heading: 'must và have to: nghĩa vụ',
      text: "**Must** và **have to** đều là 'phải', nhưng khác nguồn gốc nghĩa vụ.\n\n- **Must**: nghĩa vụ mạnh do **người nói** cảm thấy, hoặc quy định được **viết ra** (biển báo, nội quy): **I must call my mother.**, **Visitors must wear a badge.**\n- **Have to / has to**: nghĩa vụ đến **từ bên ngoài** — luật lệ, công việc, hoàn cảnh: **I have to work on Saturdays.**, **She has to wear a uniform.**\n\n**Must không có dạng quá khứ hay tương lai.** Thay vào đó dùng **had to** và **will have to**: **I had to wait an hour.**, **You will have to work late tomorrow.**\n\nMust cũng dùng để phỏng đoán (She must be tired.) — đó là bài riêng.",
      table: {
        columns: ['Dạng', 'must', 'have to'],
        rows: [
          ['Hiện tại', 'You must wear a badge.', 'You have to wear a badge.'],
          ['Hiện tại với he/she/it', 'She must wear a badge.', 'She has to wear a badge.'],
          ['Quá khứ', 'không có dạng này', 'I had to wait an hour.'],
          ['Tương lai', 'không có dạng này', 'You will have to wait.'],
        ],
      },
      examples: [
        { en: 'I must call my mother.', vi: 'Tôi phải gọi cho mẹ.' },
        { en: 'Visitors must wear a badge.', vi: 'Khách phải đeo thẻ.', note: 'Quy định viết ra: dùng "must".' },
        { en: 'I had to walk home last night.', vi: 'Tối qua tôi phải đi bộ về nhà.', note: 'Quá khứ của "have to" là "had to".' },
      ],
    },
    {
      heading: "mustn't và don't have to; should / shouldn't",
      text: "**Mustn't** và **don't have to** trông giống nhau nhưng nghĩa ngược hẳn:\n\n- **mustn't (must not)** = **không được phép**: **You mustn't smoke here.**\n- **don't have to (do not have to)** = **không cần thiết**, làm cũng được, không làm cũng được: **You don't have to come.**\n\nNgười Mỹ ít nói **mustn't**; họ hay viết đầy đủ **must not** hoặc nói **can't** / **aren't allowed to**: **You can't smoke here.** Trong lời nói hằng ngày, người Mỹ cũng dùng **have to** nhiều hơn **must**.\n\n**Should / shouldn't** dùng để khuyên, đưa ý kiến: **You should see a doctor.**, **You shouldn't worry.** Should nhẹ hơn must: must là bắt buộc, should chỉ là lời khuyên.\n\nMột dòng cho các từ gần nghĩa: **ought to** gần nghĩa should, **need** là 'cần', và dạng nói **have got to** = have to.",
      table: {
        columns: ['Dạng', 'Nghĩa', 'Ví dụ'],
        rows: [
          ["mustn't", 'không được phép', "You mustn't smoke here."],
          ["don't have to", 'không cần thiết', "You don't have to come."],
          ["should / shouldn't", 'lời khuyên, ý kiến', 'You should see a doctor.'],
        ],
      },
      examples: [
        { en: "You mustn't smoke here.", vi: 'Bạn không được hút thuốc ở đây.' },
        { en: "You don't have to come.", vi: 'Bạn không cần phải đến.', note: 'Không cần, nhưng đến cũng được.' },
        { en: 'You should see a doctor.', vi: 'Bạn nên đi khám bác sĩ.' },
      ],
    },
  ],
  examples: [
    { en: 'I can speak English and Spanish.', vi: 'Tôi biết nói tiếng Anh và tiếng Tây Ban Nha.' },
    { en: 'He could run very fast when he was young.', vi: 'Hồi trẻ anh ấy chạy rất nhanh.', note: 'Khả năng trong quá khứ: "could".' },
    { en: 'Could you help me with this bag?', vi: 'Bạn giúp tôi xách cái túi này được không?' },
    { en: 'I must finish this report today.', vi: 'Hôm nay tôi phải xong báo cáo này.' },
    { en: 'She has to get up early every day.', vi: 'Cô ấy phải dậy sớm mỗi ngày.', note: '"She" đi với "has to".' },
    { en: 'I had to wait an hour for the bus.', vi: 'Tôi phải đợi xe buýt một tiếng.' },
    { en: "You mustn't smoke in here.", vi: 'Bạn không được hút thuốc trong này.' },
    {
      en: "You don't have to come if you are busy.",
      vi: 'Nếu bận thì bạn không cần phải đến.',
      note: '"Don\'t have to" = không cần, khác "mustn\'t".',
    },
    { en: 'You should drink more water.', vi: 'Bạn nên uống nhiều nước hơn.' },
    {
      en: "He shouldn't work so hard.",
      vi: 'Anh ấy không nên làm việc vất vả như vậy.',
      note: '"Shouldn\'t" + động từ nguyên mẫu: lời khuyên.',
    },
  ],
  mistakes: [
    {
      wrong: 'She cans swim very well.',
      right: 'She can swim very well.',
      why: 'Modal không bao giờ thêm -s, kể cả với he/she/it: "can", không phải "cans".',
    },
    {
      wrong: 'I can to play the guitar.',
      right: 'I can play the guitar.',
      why: 'Sau modal dùng động từ nguyên mẫu không có "to".',
    },
    {
      wrong: 'Do you can help me?',
      right: 'Can you help me?',
      why: 'Câu hỏi với modal chỉ cần đảo modal lên trước chủ ngữ, không dùng "do".',
    },
    {
      wrong: 'He musts wear a badge at work.',
      right: 'He must wear a badge at work.',
      why: '"Must" không chia, không thêm -s với he/she/it.',
    },
    {
      wrong: 'I musted wait an hour.',
      right: 'I had to wait an hour.',
      why: '"Must" không có dạng quá khứ; nghĩa vụ trong quá khứ dùng "had to".',
    },
    {
      wrong: "You mustn't come if you are busy.",
      right: "You don't have to come if you are busy.",
      why: '"Mustn\'t" là không được phép; "don\'t have to" mới là không cần thiết.',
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
          text: 'She ___ swim very well.',
          options: ['can', 'cans', 'can to'],
          answer: 0,
          explain: 'Sau "she", modal "can" không thêm -s và đi với động từ nguyên mẫu "swim".',
        },
        {
          text: '___ you help me with this box?',
          options: ['Can', 'Do can', 'Are'],
          answer: 0,
          explain: 'Câu hỏi với modal: đảo "can" lên trước chủ ngữ, không dùng "do".',
        },
        {
          text: '___ you open the window, please?',
          options: ['Could', 'Do could', 'Are'],
          answer: 0,
          explain: '"Could you...?" là cách nhờ lịch sự; không cần "do".',
        },
        {
          text: 'You ___ smoke in the hospital. It is against the rules.',
          options: ["mustn't", "don't have to", 'not must'],
          answer: 0,
          explain: '"Mustn\'t" = không được phép; "don\'t have to" = không cần, sai nghĩa ở đây.',
        },
        {
          text: 'I ___ work on Saturdays. It is in my contract.',
          options: ['have to', 'has to', 'must to'],
          answer: 0,
          explain: 'Chủ ngữ "I" đi với "have to"; nghĩa vụ từ hợp đồng nên dùng "have to".',
        },
        {
          text: 'When I was five, I ___ swim.',
          options: ['could', 'can', 'must'],
          answer: 0,
          explain: 'Khả năng trong quá khứ dùng "could".',
        },
        {
          text: 'Cô ấy phải dậy sớm mỗi ngày.',
          options: ['She has to get up early every day.', 'She have to get up early every day.', 'She musts get up early every day.'],
          answer: 0,
          explain: '"She" đi với "has to"; "must" không thêm -s.',
        },
        {
          text: 'Bạn không cần phải đến.',
          options: ["You don't have to come.", "You mustn't come.", "You don't must come."],
          answer: 0,
          explain: '"Don\'t have to" = không cần thiết; "mustn\'t" = không được phép.',
        },
      ],
    },
    {
      id: 'gap-modal',
      title: 'Complete the sentence',
      instruction: 'Điền modal hoặc dạng đúng của "have to" vào chỗ trống.',
      kind: 'gap',
      items: [
        {
          text: 'She [can] speak three languages.',
          cue: '(present ability)',
          explain: '"Can" đứng trước động từ nguyên mẫu "speak", không thêm -s.',
        },
        {
          text: "He [can't|cannot] come to the party.",
          cue: '(not can)',
          explain: 'Phủ định của "can" là "can\'t" hoặc "cannot".',
        },
        {
          text: 'When I was young, I [could] run very fast.',
          cue: '(past of can)',
          explain: 'Khả năng trong quá khứ: "could" + động từ nguyên mẫu.',
        },
        {
          text: 'You [should] see a doctor.',
          cue: '(advice)',
          explain: '"Should" + động từ nguyên mẫu để khuyên.',
        },
        {
          text: 'She [has to] work on Saturdays.',
          cue: '(have to)',
          explain: '"She" đi với "has to".',
        },
        {
          text: 'I [had to] wait an hour for the bus.',
          cue: '(past of have to)',
          explain: 'Quá khứ của "have to" là "had to".',
        },
        {
          text: "You [don't have to|do not have to] come if you are busy.",
          cue: '(not necessary)',
          explain: '"Don\'t have to" = không cần thiết.',
        },
        {
          text: "You [mustn't|must not] smoke here.",
          cue: '(not allowed)',
          explain: '"Mustn\'t" = không được phép.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về modal. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'She cans swim very well.',
          answers: ['She can swim very well.'],
          explain: 'Modal không thêm -s: "can", không phải "cans".',
        },
        {
          wrong: 'I can to play the guitar.',
          answers: ['I can play the guitar.'],
          explain: 'Sau modal dùng động từ nguyên mẫu không "to".',
        },
        {
          wrong: 'Do you can help me?',
          answers: ['Can you help me?'],
          explain: 'Câu hỏi với modal đảo "can" lên trước chủ ngữ, không dùng "do".',
        },
        {
          wrong: 'He musts wear a badge at work.',
          answers: ['He must wear a badge at work.'],
          explain: '"Must" không bao giờ thêm -s.',
        },
        {
          wrong: 'She have to work on Saturdays.',
          answers: ['She has to work on Saturdays.'],
          explain: '"She" đi với "has to".',
        },
        {
          wrong: 'I musted wait an hour.',
          answers: ['I had to wait an hour.'],
          explain: '"Must" không có dạng quá khứ; dùng "had to".',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu theo gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'She can swim.',
          cue: 'phủ định',
          answers: ["She can't swim.", 'She cannot swim.'],
          explain: 'Thêm "not" sau "can": "cannot" hoặc "can\'t".',
        },
        {
          text: 'He can speak English.',
          cue: 'câu hỏi',
          answers: ['Can he speak English?'],
          explain: 'Đảo "can" lên trước chủ ngữ "he".',
        },
        {
          text: 'I have to work on Saturday.',
          cue: 'phủ định',
          answers: ["I don't have to work on Saturday.", 'I do not have to work on Saturday.'],
          explain: '"Have to" dùng trợ động từ "do": "don\'t have to".',
        },
        {
          text: 'She has to get up early.',
          cue: 'quá khứ',
          answers: ['She had to get up early.'],
          explain: 'Quá khứ của "has to" là "had to".',
        },
        {
          text: 'He should work late tonight.',
          cue: 'phủ định',
          answers: ["He shouldn't work late tonight.", 'He should not work late tonight.'],
          explain: 'Thêm "not" sau "should": "shouldn\'t".',
        },
        {
          text: 'They must wear a badge.',
          cue: 'tương lai (have to)',
          answers: ['They will have to wear a badge.'],
          explain: '"Must" không có dạng tương lai; dùng "will have to".',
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
          id: 'my-abilities',
          task: "Viết 2–3 câu về những việc bạn biết làm và không biết làm, và một việc bạn biết làm khi còn nhỏ. Dùng can, can't và could.",
          target: "can / can't for ability; could for past ability",
          model: "I can swim and I can cook. I can't drive, but I could ride a bike when I was six.",
        },
        {
          id: 'rules-and-advice',
          task: "Viết 3–4 câu về nội quy ở trường hoặc nơi làm việc, và lời khuyên cho một người bạn. Dùng must, mustn't, don't have to và should.",
          target: "must / mustn't / don't have to / should",
          model:
            "Students must arrive on time. We mustn't use our phones in class. We don't have to wear a uniform, but we should be neat.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Modal verbs and modality',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/modal-verbs-and-modality',
    },
    {
      label: 'Cambridge Dictionary — Must',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/must',
    },
    {
      label: 'Cambridge Dictionary — Have got to and have to',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/have-got-to-and-have-to',
    },
  ],
  ipa,
}
