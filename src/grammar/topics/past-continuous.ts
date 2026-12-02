import type { GrammarTopic } from '../types'
import { ipa } from './past-continuous.ipa'

export const pastContinuous: GrammarTopic = {
  id: 'past-continuous',
  summary:
    'Thì quá khứ tiếp diễn dùng was/were + V-ing cho việc đang diễn ra tại một thời điểm trong quá khứ, cho việc dài bị việc ngắn xen vào, và cho hai việc cùng lúc.',
  theory: [
    {
      heading: 'Cấu trúc: was/were + V-ing',
      text: 'Thì quá khứ tiếp diễn (past continuous) gồm hai phần: **was/were** và **động từ thêm -ing**. Chọn was hay were theo chủ ngữ: **I / he / she / it → was**; **you / we / they → were**.\n\nTiếng Việt chỉ nói "đang" trước động từ (_Lúc tám giờ tôi đang nấu cơm_), không có trợ động từ, nên người học hay bỏ was/were (_I cooking_) hoặc bỏ -ing (_I was cook_). Tiếng Anh cần **cả hai**: **I was cooking.**\n\n**Phủ định**: thêm **not** sau was/were — **They were not listening.** = **They weren\'t listening.** **Câu hỏi**: đảo **was/were** lên trước chủ ngữ — **What were you doing?** Không mượn **did** trong câu hỏi và phủ định của thì này.',
      table: {
        columns: ['Loại câu', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'S + was/were + V-ing', 'She was working.'],
          ['Phủ định', 'S + was/were + not + V-ing', "They weren't listening."],
          ['Câu hỏi yes/no', 'Was/Were + S + V-ing?', 'Were you sleeping?'],
          ['Câu hỏi có từ để hỏi', 'Wh- + was/were + S + V-ing?', 'What were you doing?'],
          ['Trả lời ngắn', 'Yes, S + was/were. / No, S + was/were + not.', "Yes, I was. / No, I wasn't."],
        ],
      },
      examples: [
        { en: "I was cooking dinner at eight o'clock.", vi: 'Lúc tám giờ tôi đang nấu bữa tối.' },
        { en: "They weren't listening to the teacher.", vi: 'Họ không chú ý nghe giáo viên.' },
        { en: "What were you doing at ten o'clock?", vi: 'Lúc mười giờ bạn đang làm gì?' },
      ],
    },
    {
      heading: 'Việc đang diễn ra tại một thời điểm trong quá khứ',
      text: "Dùng thì này cho việc **đang diễn ra tại một thời điểm trong quá khứ**. Thời điểm đó thường được nêu rõ: **at eight o'clock last night**, **at that time**, **this time yesterday**, **all morning**.\n\nSo sánh: **I was cooking dinner at eight.** (đang nấu, chưa xong) và **I cooked dinner at eight.** (đã nấu xong). Nếu chỉ kể một việc đã xảy ra và kết thúc, dùng quá khứ đơn (past simple) — chủ đề 12 nói kỹ.",
      examples: [
        {
          en: "At eight o'clock last night, I was cooking dinner.",
          vi: 'Lúc tám giờ tối qua, tôi đang nấu bữa tối.',
          note: 'Đang nấu tại thời điểm đó, chưa nói là đã xong.',
        },
        { en: 'She was working in the garden all morning.', vi: 'Cô ấy làm vườn suốt cả buổi sáng.' },
        { en: 'This time yesterday, we were sitting on the beach.', vi: 'Giờ này hôm qua, chúng tôi đang ngồi trên bãi biển.' },
      ],
    },
    {
      heading: 'Việc dài bị việc ngắn xen vào: when và while',
      text: 'Một việc **dài đang diễn ra** dùng quá khứ tiếp diễn; một việc **ngắn xen vào** dùng quá khứ đơn.\n\n- **when** + việc ngắn: **I was walking home when it started to rain.**\n- **while** + việc dài: **While she was sleeping, someone called.**\n\nMệnh đề **when** đứng trước hay sau đều được: **When it started to rain, I was walking home.** Mệnh đề **while** thường đứng trước và có dấu phẩy. **While** không đi với việc ngắn: không nói _while it started to rain_; việc ngắn dùng **when**.',
      examples: [
        {
          en: 'I was walking home when it started to rain.',
          vi: 'Tôi đang đi bộ về nhà thì trời bắt đầu mưa.',
          note: 'when + việc ngắn (started).',
        },
        {
          en: 'While she was sleeping, someone called her.',
          vi: 'Trong khi cô ấy đang ngủ, có người gọi cho cô ấy.',
          note: 'while + việc dài (was sleeping).',
        },
        { en: 'We were waiting for the bus when we saw Mary.', vi: 'Chúng tôi đang đợi xe buýt thì thấy Mary.' },
      ],
    },
    {
      heading: 'Hai việc cùng lúc và mở đầu câu chuyện',
      text: 'Hai việc **cùng diễn ra một lúc** trong quá khứ: dùng quá khứ tiếp diễn cho cả hai, thường nối bằng **while** — **While I was cooking, my husband was watching TV.**\n\nThì này còn dùng để **mở đầu câu chuyện**, tả bối cảnh trước khi kể việc chính: **The sun was setting and the streets were quiet.** Sau đó câu chuyện chuyển sang quá khứ đơn cho việc xảy ra: **Then I heard a noise.**',
      examples: [
        {
          en: 'While I was cooking, my husband was watching TV.',
          vi: 'Trong khi tôi nấu ăn, chồng tôi đang xem TV.',
          note: 'Hai việc cùng lúc: cả hai dùng quá khứ tiếp diễn.',
        },
        {
          en: 'The sun was setting and the streets were quiet.',
          vi: 'Mặt trời đang lặn và đường phố vắng lặng.',
          note: 'Tả bối cảnh khi mở đầu câu chuyện.',
        },
        {
          en: 'It was raining, so we stayed at home.',
          vi: 'Trời đang mưa nên chúng tôi ở nhà.',
          note: 'Bối cảnh (was raining) rồi việc xảy ra (stayed).',
        },
      ],
    },
    {
      heading: 'Động từ chỉ trạng thái giữ quá khứ đơn',
      text: 'Động từ chỉ trạng thái (state verbs) như **know**, **want**, **like**, **believe**, **understand**, **need**, **remember** nói về suy nghĩ, cảm giác hay sở hữu, không phải hành động đang diễn ra. Chúng **không dùng ở dạng tiếp diễn**, kể cả ở quá khứ: **I knew the answer.**, **She wanted to go home.** — không nói _I was knowing_, _She was wanting_.\n\nVì vậy đừng dùng quá khứ tiếp diễn cho **mọi** việc trong quá khứ. Việc đã xảy ra và kết thúc, và động từ chỉ trạng thái, dùng **quá khứ đơn**: **I lost my keys yesterday.** (không phải _I was losing_).',
      examples: [
        {
          en: 'I knew the answer because I was listening carefully.',
          vi: 'Tôi biết câu trả lời vì tôi đang nghe chăm chú.',
          note: 'know là động từ chỉ trạng thái nên giữ quá khứ đơn.',
        },
        { en: 'She wanted to go home.', vi: 'Cô ấy muốn về nhà.' },
        { en: 'I lost my keys yesterday.', vi: 'Hôm qua tôi làm mất chìa khóa.', note: 'Việc đã xảy ra và kết thúc: dùng quá khứ đơn.' },
      ],
    },
  ],
  examples: [
    {
      en: "At eight o'clock last night, I was cooking dinner.",
      vi: 'Lúc tám giờ tối qua, tôi đang nấu bữa tối.',
      note: 'Việc đang diễn ra tại thời điểm đó, chưa nói đã xong.',
    },
    { en: 'She was working in the garden all morning.', vi: 'Cô ấy làm vườn suốt cả buổi sáng.' },
    { en: "They weren't listening to the teacher.", vi: 'Họ không chú ý nghe giáo viên.' },
    { en: "What were you doing at ten o'clock last night?", vi: 'Lúc mười giờ tối qua, bạn đang làm gì?' },
    {
      en: 'I was walking home when it started to rain.',
      vi: 'Tôi đang đi bộ về nhà thì trời bắt đầu mưa.',
      note: 'when + quá khứ đơn cho việc ngắn xen vào.',
    },
    {
      en: 'While she was sleeping, someone called her.',
      vi: 'Trong khi cô ấy đang ngủ, có người gọi cho cô ấy.',
      note: 'while + quá khứ tiếp diễn cho việc dài.',
    },
    {
      en: 'While I was cooking, my husband was watching TV.',
      vi: 'Trong khi tôi nấu ăn, chồng tôi đang xem TV.',
      note: 'Hai việc cùng lúc: cả hai dùng quá khứ tiếp diễn.',
    },
    {
      en: 'The sun was setting and the streets were quiet.',
      vi: 'Mặt trời đang lặn và đường phố vắng lặng.',
      note: 'Tả bối cảnh khi mở đầu câu chuyện.',
    },
    {
      en: 'I knew the answer because I was listening carefully.',
      vi: 'Tôi biết câu trả lời vì tôi đang nghe chăm chú.',
      note: 'know là động từ chỉ trạng thái nên dùng quá khứ đơn.',
    },
    { en: 'It was raining, so we stayed at home.', vi: 'Trời đang mưa nên chúng tôi ở nhà.' },
  ],
  mistakes: [
    {
      wrong: 'When I was walk home, I saw Tom.',
      right: 'When I was walking home, I saw Tom.',
      why: 'Sau was/were phải là V-ing; "walk" thiếu -ing.',
    },
    {
      wrong: "I watching TV at eight o'clock.",
      right: "I was watching TV at eight o'clock.",
      why: 'Tiếng Việt chỉ nói "đang xem", tiếng Anh phải có was/were: "I was watching".',
    },
    {
      wrong: 'They was listening to music.',
      right: 'They were listening to music.',
      why: 'Chủ ngữ "they" đi với were, không phải was.',
    },
    {
      wrong: 'I was knowing the answer.',
      right: 'I knew the answer.',
      why: 'know là động từ chỉ trạng thái, không dùng ở dạng tiếp diễn.',
    },
    {
      wrong: 'I was walking home while it started to rain.',
      right: 'I was walking home when it started to rain.',
      why: 'while đi với việc dài đang diễn ra; việc ngắn xen vào dùng when, không dùng while.',
    },
    {
      wrong: 'Did you sleeping when I called?',
      right: 'Were you sleeping when I called?',
      why: 'Câu hỏi của quá khứ tiếp diễn đảo was/were lên đầu, không mượn did: "Were you sleeping?".',
    },
  ],
  exercises: [
    {
      id: 'choose-form',
      title: 'Choose the right form',
      instruction: 'Chọn đáp án đúng cho mỗi câu.',
      kind: 'choose',
      items: [
        {
          text: "At eight o'clock yesterday evening, I ___ dinner.",
          options: ['was cooking', 'were cooking', 'was cook'],
          answer: 0,
          explain: '"I" đi với "was", sau đó là V-ing: "was cooking".',
        },
        {
          text: 'While she ___, someone knocked on the door.',
          options: ['was sleeping', 'were sleeping', 'was sleep'],
          answer: 0,
          explain: '"She" đi với "was"; sau was phải là V-ing: "was sleeping".',
        },
        {
          text: 'They ___ to music when I came in.',
          options: ['was listening', 'were listening', 'were listen'],
          answer: 1,
          explain: '"They" đi với "were", và cần V-ing: "were listening".',
        },
        {
          text: "___ you doing at ten o'clock last night?",
          options: ['What were', 'What was', 'What did'],
          answer: 0,
          explain: 'Câu hỏi đảo "were" lên trước "you", từ để hỏi đứng đầu: "What were you doing?".',
        },
        {
          text: 'I ___ the answer, so I asked the teacher.',
          options: ["wasn't knowing", "didn't know", "wasn't know"],
          answer: 1,
          explain: 'know là động từ chỉ trạng thái nên dùng quá khứ đơn: "didn\'t know".',
        },
        {
          text: 'Lúc bảy giờ tối qua, chúng tôi đang ăn tối.',
          options: [
            "At seven o'clock last night, we were having dinner.",
            "At seven o'clock last night, we was having dinner.",
            "At seven o'clock last night, we were have dinner.",
          ],
          answer: 0,
          explain: '"We" đi với "were" và động từ phải thêm -ing: "were having".',
        },
        {
          text: 'When I was walking home, it ___ to rain.',
          options: ['started', 'was start', 'were starting'],
          answer: 0,
          explain: 'Việc ngắn xen vào dùng quá khứ đơn: "started".',
        },
      ],
    },
    {
      id: 'gap-verb-form',
      title: 'Complete the sentences',
      instruction:
        'Điền dạng đúng của động từ trong ngoặc: quá khứ tiếp diễn, hoặc quá khứ đơn khi là động từ chỉ trạng thái hay việc ngắn xen vào.',
      kind: 'gap',
      items: [
        {
          text: "At nine o'clock last night, I [was studying] for my exam.",
          cue: '(study)',
          explain: 'Việc đang diễn ra tại thời điểm đó: "was studying".',
        },
        {
          text: "They [were not listening|weren't listening] to the teacher.",
          cue: '(not listen)',
          explain: 'Phủ định: were + not + V-ing.',
        },
        {
          text: 'While my mother [was cooking], I was setting the table.',
          cue: '(cook)',
          explain: 'while + việc dài đang diễn ra: "was cooking".',
        },
        {
          text: "What [were you doing] at eight o'clock yesterday morning?",
          cue: '(you / do)',
          explain: 'Câu hỏi: What + were + you + V-ing?',
        },
        {
          text: 'I [was walking] home when I saw Anna.',
          cue: '(walk)',
          explain: 'Việc dài đang diễn ra: "was walking"; việc ngắn "saw" ở quá khứ đơn.',
        },
        {
          text: 'He [knew] the answer, so he put up his hand.',
          cue: '(know)',
          explain: 'know là động từ chỉ trạng thái nên dùng quá khứ đơn: "knew".',
        },
        {
          text: 'When the rain [started], we were playing soccer.',
          cue: '(start)',
          explain: 'when + việc ngắn ở quá khứ đơn: "started".',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về thì quá khứ tiếp diễn. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'When I was walk home, I met Tom.',
          answers: ['When I was walking home, I met Tom.'],
          explain: 'Sau was phải là V-ing: "walking".',
        },
        {
          wrong: 'They was playing soccer in the park.',
          answers: ['They were playing soccer in the park.'],
          explain: '"They" đi với "were".',
        },
        {
          wrong: 'I was knowing the answer.',
          answers: ['I knew the answer.'],
          explain: 'know là động từ chỉ trạng thái, dùng quá khứ đơn: "knew".',
        },
        {
          wrong: "What you were doing at eight o'clock?",
          answers: ["What were you doing at eight o'clock?"],
          explain: 'Câu hỏi đảo "were" lên trước chủ ngữ "you".',
        },
        {
          wrong: 'I was walking home while it started to rain.',
          answers: ['I was walking home when it started to rain.', 'While I was walking home, it started to rain.'],
          explain: 'Việc ngắn "started" đi với "when"; "while" chỉ dùng với việc dài đang diễn ra.',
        },
        {
          wrong: "I was losing my keys yesterday, so I couldn't get into my apartment.",
          answers: ["I lost my keys yesterday, so I couldn't get into my apartment."],
          explain: 'Việc đã xảy ra và kết thúc dùng quá khứ đơn: "lost".',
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
          text: 'She was cooking dinner.',
          cue: 'phủ định',
          answers: ['She was not cooking dinner.', "She wasn't cooking dinner."],
          explain: 'Thêm not sau "was"; viết tắt là "wasn\'t".',
        },
        {
          text: 'They were watching TV.',
          cue: 'câu hỏi',
          answers: ['Were they watching TV?'],
          explain: 'Đảo "were" lên trước chủ ngữ "they".',
        },
        {
          text: 'I was waiting for the bus.',
          cue: 'he',
          answers: ['He was waiting for the bus.'],
          explain: 'Đổi "I" thành "he"; "was" giữ nguyên, V-ing không đổi.',
        },
        {
          text: 'She was reading a book.',
          cue: 'What ...? (hỏi về "a book")',
          answers: ['What was she reading?'],
          explain: 'Từ để hỏi đứng đầu, rồi was + she + V-ing.',
        },
        {
          text: 'I was walking home. I saw Anna.',
          cue: 'when',
          answers: ['I was walking home when I saw Anna.', 'When I was walking home, I saw Anna.', 'I saw Anna when I was walking home.'],
          explain: 'Việc dài dùng quá khứ tiếp diễn, việc ngắn dùng quá khứ đơn, nối bằng "when".',
        },
        {
          text: 'My mother was cooking. I was setting the table.',
          cue: 'while',
          answers: [
            'While my mother was cooking, I was setting the table.',
            'My mother was cooking while I was setting the table.',
            'I was setting the table while my mother was cooking.',
          ],
          explain: 'Hai việc cùng lúc: cả hai dùng quá khứ tiếp diễn, nối bằng "while".',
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
          id: 'at-eight-last-night',
          task: 'Viết 3–4 câu về việc bạn đang làm vào một thời điểm trong quá khứ (ví dụ lúc tám giờ tối qua). Dùng was/were + V-ing và ít nhất một câu phủ định.',
          target: 'past continuous: was/were + verb-ing',
          model:
            "At eight o'clock last night, I was sitting on the sofa. I was watching a movie with my sister. We were not talking much because the movie was very good.",
        },
        {
          id: 'interrupted-evening',
          task: 'Viết 3–4 câu kể một việc đang diễn ra thì bị việc khác xen vào. Dùng when hoặc while, quá khứ tiếp diễn cho việc dài, quá khứ đơn cho việc ngắn, và đặt một động từ chỉ trạng thái (know, want, like…) ở quá khứ đơn.',
          target: 'past continuous with when/while; past simple for the shorter action and state verbs',
          model:
            'I was walking home when I met an old friend. While we were talking, my phone rang. I wanted to answer it, but the bus came.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Past continuous or past simple?',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/past-continuous-or-past-simple',
    },
    {
      label: 'British Council LearnEnglish — Past continuous and past simple',
      url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/past-continuous-past-simple',
    },
  ],
  ipa,
}
