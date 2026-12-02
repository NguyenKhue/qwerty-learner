import type { GrammarTopic } from '../types'
import { ipa } from './used-to.ipa'

export const usedTo: GrammarTopic = {
  id: 'used-to',
  summary:
    'used to + động từ nguyên mẫu nói về thói quen hoặc trạng thái trong quá khứ nay không còn; phủ định và câu hỏi dùng did + use to.',
  theory: [
    {
      heading: 'Công thức: used to + động từ nguyên mẫu',
      text: '**used to** đứng trước **động từ nguyên mẫu (base verb)** và giữ nguyên với mọi chủ ngữ: **I used to**, **she used to**, **they used to**. Cấu trúc này nói về một thói quen hoặc một trạng thái trong quá khứ mà **bây giờ không còn**.\n\nDạng phủ định và câu hỏi dùng trợ động từ **did**, nên sau đó chỉ còn **use to**, không có **-d**: **I didn\'t use to like coffee.**, **Did you use to have long hair?**\n\nTrong câu nói, **used to** đọc là /ˈjustə/: âm /d/ không nghe thấy, nghe như "use to".',
      table: {
        columns: ['Thể', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'subject + used to + base verb', 'She used to live in Hanoi.'],
          ['Phủ định', "subject + did not (didn't) + use to + base verb", "I didn't use to like coffee."],
          ['Câu hỏi', 'Did + subject + use to + base verb?', 'Did you use to have long hair?'],
        ],
      },
      examples: [
        { en: 'I used to play soccer every weekend.', vi: 'Hồi đó cuối tuần nào tôi cũng chơi bóng đá.' },
        {
          en: "I didn't use to like coffee.",
          vi: 'Trước đây tôi không thích cà phê.',
          note: 'Sau "didn\'t" là "use to", không có -d.',
        },
        { en: 'Did you use to have long hair?', vi: 'Hồi đó bạn có để tóc dài không?', note: 'Câu hỏi dùng "Did … use to".' },
      ],
    },
    {
      heading: 'Thói quen và trạng thái trong quá khứ',
      text: '**Used to** dùng cho hai loại việc:\n\n- **Thói quen lặp lại**: việc làm đều đặn trước đây. **I used to play soccer every weekend.** (bây giờ không chơi nữa)\n- **Trạng thái kéo dài**: nơi ở, sở thích, ngoại hình, đồ vật sở hữu… **She used to live in Hanoi.**, **There used to be a cinema here.**\n\nĐiểm chung: điều đó **đã kết thúc**. Nếu bây giờ vẫn đúng thì không dùng **used to** mà dùng **thì hiện tại đơn (present simple)**.',
      examples: [
        { en: 'She used to live in Hanoi.', vi: 'Cô ấy từng sống ở Hà Nội.' },
        { en: 'There used to be a cinema here.', vi: 'Trước đây ở đây có một rạp chiếu phim.' },
        { en: 'We used to have a dog.', vi: 'Nhà tôi trước đây có một con chó.', note: 'Trạng thái: trước đây có, bây giờ không còn.' },
      ],
    },
    {
      heading: 'Phủ định, câu hỏi và never',
      text: "Với **did / didn't**, dùng **use to** (không có -d): **I didn't use to like coffee.**, **Did you use to have long hair?** Đây là lỗi rất hay gặp: _didn't used to_, _Did you used to_.\n\n**Never** đứng trước **used to**, câu vẫn ở dạng khẳng định: **I never used to eat breakfast.** Không nói _I didn't never use to eat breakfast._\n\n**Would** cũng kể được thói quen trong quá khứ, nhưng không dùng cho trạng thái; **used to** dùng được cho cả hai.",
      examples: [
        { en: "She didn't use to wear glasses.", vi: 'Trước đây cô ấy không đeo kính.' },
        { en: 'Did your father use to smoke?', vi: 'Hồi đó bố bạn có hút thuốc không?' },
        {
          en: 'I never used to eat breakfast.',
          vi: 'Trước đây tôi không bao giờ ăn sáng.',
          note: '"Never" + "used to", câu vẫn ở dạng khẳng định.',
        },
      ],
    },
    {
      heading: 'used to hay quá khứ đơn?',
      text: '**Used to** chỉ dùng cho việc **lặp lại nhiều lần** hoặc **trạng thái dài**, không dùng cho một việc xảy ra một lần hay một số lần cụ thể.\n\n- Một lần: **I went to Paris last year.** (không nói _I used to go to Paris last year_)\n- Một số lần cụ thể: **I visited her three times.** (không nói _I used to visit her three times_)\n- Lặp lại: **I used to go to Paris every summer.**\n\nNếu câu có **last year**, **yesterday** hay **three times**, hãy dùng **quá khứ đơn (past simple)**.',
      examples: [
        {
          en: 'I went to Paris last year.',
          vi: 'Năm ngoái tôi đi Paris.',
          note: 'Một lần, có thời gian xác định → quá khứ đơn.',
        },
        { en: 'I visited her three times.', vi: 'Tôi đã đến thăm cô ấy ba lần.', note: 'Số lần cụ thể → quá khứ đơn.' },
        {
          en: 'I used to go to Paris every summer.',
          vi: 'Hồi đó mùa hè nào tôi cũng đi Paris.',
          note: 'Lặp lại nhiều lần → dùng "used to".',
        },
      ],
    },
    {
      heading: 'be used to / get used to + V-ing: quen với',
      text: "Đừng nhầm **used to + động từ nguyên mẫu** (thói quen quá khứ) với **be used to + V-ing** (quen với việc gì).\n\n- **be used to + danh từ / V-ing** = đã quen: **I'm used to getting up early.**\n- **get used to + danh từ / V-ing** = dần quen: **She is getting used to living alone.**\n\nỞ hai cấu trúc này, **to là giới từ** nên sau nó là **V-ing**, không phải động từ nguyên mẫu. So sánh: **I used to get up early.** (trước đây dậy sớm, giờ không) và **I'm used to getting up early.** (đã quen dậy sớm).",
      examples: [
        { en: "I'm used to getting up early.", vi: 'Tôi quen với việc dậy sớm.', note: '"Be used to" + V-ing.' },
        { en: 'She is getting used to living alone.', vi: 'Cô ấy đang dần quen với việc sống một mình.' },
        { en: 'I used to get up early.', vi: 'Trước đây tôi dậy sớm.', note: 'So sánh: thói quen cũ, bây giờ không còn.' },
      ],
    },
  ],
  examples: [
    { en: 'I used to play soccer every weekend.', vi: 'Hồi đó cuối tuần nào tôi cũng chơi bóng đá.' },
    { en: 'She used to live in Hanoi.', vi: 'Cô ấy từng sống ở Hà Nội.' },
    { en: 'There used to be a cinema here.', vi: 'Trước đây ở đây có một rạp chiếu phim.' },
    { en: "I didn't use to like coffee.", vi: 'Trước đây tôi không thích cà phê.' },
    { en: 'Did you use to have long hair?', vi: 'Hồi đó bạn có để tóc dài không?' },
    { en: 'I never used to eat breakfast.', vi: 'Trước đây tôi không bao giờ ăn sáng.' },
    { en: 'My father used to walk to work.', vi: 'Bố tôi trước đây đi bộ đi làm.' },
    { en: 'We used to have a dog.', vi: 'Nhà tôi trước đây có một con chó.' },
    {
      en: 'I went to Paris last year.',
      vi: 'Năm ngoái tôi đi Paris.',
      note: 'Một lần trong quá khứ: dùng quá khứ đơn, không dùng "used to".',
    },
    { en: "I'm used to getting up early.", vi: 'Tôi quen với việc dậy sớm.', note: '"Be used to" + V-ing nghĩa là quen với.' },
  ],
  mistakes: [
    {
      wrong: 'I use to play soccer every weekend.',
      right: 'I used to play soccer every weekend.',
      why: 'Thiếu -d: dạng quá khứ là "used to", không phải "use to".',
    },
    {
      wrong: "I didn't used to like coffee.",
      right: "I didn't use to like coffee.",
      why: 'Sau "didn\'t" (did not) dùng "use to", không có -d.',
    },
    {
      wrong: 'Did you used to have long hair?',
      right: 'Did you use to have long hair?',
      why: 'Câu hỏi với "Did" cũng dùng "use to", không có -d.',
    },
    {
      wrong: 'She used to living in Hanoi.',
      right: 'She used to live in Hanoi.',
      why: 'Sau "used to" là động từ nguyên mẫu "live", không phải V-ing.',
    },
    {
      wrong: 'I used to drink coffee every morning, and I still do.',
      right: 'I drink coffee every morning.',
      why: '"Used to" nghĩa là bây giờ không còn. Nếu vẫn còn làm, dùng thì hiện tại đơn (present simple).',
    },
    {
      wrong: 'I used to go to Paris last year.',
      right: 'I went to Paris last year.',
      why: '"Last year" là một lần trong quá khứ, có thời gian xác định, nên dùng quá khứ đơn "went".',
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
          text: 'Hồi nhỏ tôi chơi bóng đá mỗi cuối tuần.',
          options: [
            'I used to play soccer every weekend.',
            'I use to play soccer every weekend.',
            'I used to playing soccer every weekend.',
          ],
          answer: 0,
          explain: 'Thói quen lặp lại trong quá khứ: "used to" + động từ nguyên mẫu "play".',
        },
        {
          text: 'Cô ấy từng sống ở Hà Nội.',
          options: ['She used to live in Hanoi.', 'She use to live in Hanoi.', 'She used to living in Hanoi.'],
          answer: 0,
          explain: 'Trạng thái trong quá khứ: "used to live", không thêm -d vào "use" và không dùng V-ing.',
        },
        {
          text: 'I ___ like coffee, but now I drink it every day.',
          options: ["didn't use to", "didn't used to", "don't use to"],
          answer: 0,
          explain: 'Phủ định quá khứ: "didn\'t" + "use to", không có -d.',
        },
        {
          text: '___ you use to have long hair?',
          options: ['Did', 'Do', 'Were'],
          answer: 0,
          explain: 'Câu hỏi về quá khứ dùng "Did"; sau đó "use to" không có -d.',
        },
        {
          text: 'Năm ngoái tôi đi Paris.',
          options: ['I used to go to Paris last year.', 'I went to Paris last year.', 'I was used to going to Paris last year.'],
          answer: 1,
          explain: 'Một lần với thời gian xác định ("last year") dùng quá khứ đơn "went", không dùng "used to".',
        },
        {
          text: 'There ___ a cinema here, but it closed years ago.',
          options: ['used to be', 'used to being', 'use to be'],
          answer: 0,
          explain: '"There used to be" = trước đây có; sau "used to" là "be".',
        },
        {
          text: "I'm ___ getting up early now.",
          options: ['used to', 'use to', 'used'],
          answer: 0,
          explain: '"Be used to + V-ing" nghĩa là quen với việc gì.',
        },
      ],
    },
    {
      id: 'gap-used-to',
      title: 'Complete the sentence',
      instruction: 'Điền dạng đúng của "use" hoặc trợ động từ vào chỗ trống.',
      kind: 'gap',
      items: [
        { text: 'She [used] to live in Hanoi.', cue: '(use)', explain: 'Trạng thái trong quá khứ: "used to live".' },
        {
          text: "I didn't [use] to like coffee, but now I love it.",
          cue: '(use)',
          explain: 'Sau "didn\'t" dùng "use to", không có -d.',
        },
        { text: '[Did] you use to have long hair?', cue: '(do)', explain: 'Câu hỏi quá khứ: "Did + chủ ngữ + use to".' },
        {
          text: 'There [used] to be a cinema on this street.',
          cue: '(use)',
          explain: '"There used to be" nói về thứ trước đây có ở đó.',
        },
        {
          text: "We [didn't|did not] use to eat out very often.",
          cue: '(not)',
          explain: 'Phủ định của "used to" là "didn\'t use to".',
        },
        {
          text: 'My father [used] to walk to work, but now he drives.',
          cue: '(use)',
          explain: 'Thói quen cũ đã kết thúc: "used to walk".',
        },
        {
          text: 'I [never used] to eat breakfast, but now I eat it every day.',
          cue: '(never + use)',
          explain: '"Never" đứng trước "used to"; câu vẫn ở dạng khẳng định.',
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
          wrong: 'I use to play soccer every weekend.',
          answers: ['I used to play soccer every weekend.'],
          explain: 'Thiếu -d: phải là "used to".',
        },
        {
          wrong: "I didn't used to like coffee.",
          answers: ["I didn't use to like coffee.", 'I did not use to like coffee.'],
          explain: 'Sau "didn\'t" (did not) dùng "use to", không có -d.',
        },
        {
          wrong: 'Did you used to have long hair?',
          answers: ['Did you use to have long hair?'],
          explain: 'Sau "Did" cũng dùng "use to".',
        },
        {
          wrong: 'She used to living in Hanoi.',
          answers: ['She used to live in Hanoi.'],
          explain: 'Sau "used to" là động từ nguyên mẫu "live".',
        },
        {
          wrong: 'I used to go to Paris last year.',
          answers: ['I went to Paris last year.'],
          explain: '"Last year" là một lần trong quá khứ, dùng quá khứ đơn "went".',
        },
        {
          wrong: 'She used to has long hair.',
          answers: ['She used to have long hair.'],
          explain: 'Sau "used to" dùng "have" (nguyên mẫu), không chia theo chủ ngữ.',
        },
      ],
    },
    {
      id: 'rewrite',
      title: 'Rewrite the sentence',
      instruction: 'Viết lại câu với từ gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'I played soccer every weekend when I was a child.',
          cue: 'used to',
          answers: ['I used to play soccer every weekend when I was a child.', 'When I was a child, I used to play soccer every weekend.'],
          explain: 'Việc lặp lại trong quá khứ: "used to play".',
        },
        {
          text: 'She lived in Hanoi.',
          cue: 'used to',
          answers: ['She used to live in Hanoi.'],
          explain: 'Trạng thái trong quá khứ: "used to live".',
        },
        {
          text: 'I liked coffee.',
          cue: 'used to (phủ định)',
          answers: ["I didn't use to like coffee.", 'I did not use to like coffee.'],
          explain: 'Phủ định của "used to" là "didn\'t use to".',
        },
        {
          text: 'You had long hair.',
          cue: 'used to (câu hỏi)',
          answers: ['Did you use to have long hair?'],
          explain: 'Câu hỏi: "Did + you + use to + have".',
        },
        {
          text: 'There was a cinema here.',
          cue: 'used to',
          answers: ['There used to be a cinema here.'],
          explain: '"There was" → "There used to be".',
        },
        {
          text: 'My brother ate vegetables.',
          cue: 'never used to',
          answers: ['My brother never used to eat vegetables.'],
          explain: '"Never" đứng trước "used to"; câu giữ dạng khẳng định.',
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
          id: 'childhood-habits',
          task: 'Viết 2–3 câu về thói quen hoặc sở thích của bạn hồi nhỏ. Dùng "used to + động từ nguyên mẫu" cho ít nhất hai việc, và thêm một câu phủ định với "didn\'t use to".',
          target: 'used to + base verb for past habits',
          model:
            "I used to play soccer every weekend. I used to walk to school with my sister. I didn't use to like vegetables, but I love them now.",
        },
        {
          id: 'life-changes',
          task: 'Viết 2–3 câu về một thay đổi trong cuộc sống của bạn: một câu với "used to" cho điều không còn đúng nữa, và một câu với "be used to + V-ing" cho điều bạn đã quen.',
          target: 'used to vs be used to + -ing',
          model:
            "I used to live in a small apartment. Now I live in a big city, and I'm still getting used to living here. I'm used to getting up early for work.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Used to',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/used-to',
    },
    {
      label: 'British Council LearnEnglish Teens — Used to',
      url: 'https://learnenglishteens.britishcouncil.org/grammar/b1-b2-grammar/used',
    },
  ],
  ipa,
}
