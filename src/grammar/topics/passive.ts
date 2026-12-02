import type { GrammarTopic } from '../types'
import { ipa } from './passive.ipa'

export const passive: GrammarTopic = {
  id: 'passive',
  summary:
    'Câu bị động dùng be + quá khứ phân từ để đưa người hoặc vật chịu tác động lên làm chủ ngữ, khi người làm không rõ, không quan trọng hoặc không cần nêu.',
  theory: [
    {
      heading: 'Bị động là gì: be + quá khứ phân từ',
      text: 'Câu chủ động (active) đặt **người làm hành động** lên đầu: **Someone cleaned the room.** Câu bị động (passive) đặt **người hoặc vật chịu tác động** lên đầu: **The room was cleaned.**\n\nCông thức chung: **chủ ngữ + be + quá khứ phân từ (past participle)**. **Be** chia theo thì và theo chủ ngữ; quá khứ phân từ giữ nguyên: **is cleaned**, **was cleaned**, **has been cleaned**.\n\nQuá khứ phân từ là dạng thứ ba của động từ (V3): **clean → cleaned**, **build → built**, **write → written**, **sell → sold**. Động từ có quy tắc thêm **-ed**; động từ bất quy tắc phải học riêng, không lấy dạng quá khứ đơn thay vào.',
      table: {
        columns: ['Câu chủ động', 'Câu bị động'],
        rows: [
          ['Someone cleans the room every day.', 'The room is cleaned every day.'],
          ['They built the bridge many years ago.', 'The bridge was built many years ago.'],
          ['Someone has sold my bike.', 'My bike has been sold.'],
        ],
      },
      examples: [
        {
          en: 'The room is cleaned every day.',
          vi: 'Căn phòng được dọn mỗi ngày.',
          note: '"is cleaned" = be + quá khứ phân từ.',
        },
        {
          en: 'The bridge was built many years ago.',
          vi: 'Cây cầu được xây từ nhiều năm trước.',
          note: '"was" chia ở quá khứ, "built" là quá khứ phân từ.',
        },
        {
          en: 'My bike has been sold.',
          vi: 'Xe đạp của tôi đã được bán.',
          note: 'Hiện tại hoàn thành: has been + sold.',
        },
      ],
    },
    {
      heading: 'Khi nào dùng bị động',
      text: 'Dùng bị động khi:\n\n- **Người làm không rõ**: **My bike was stolen.**\n- **Người làm quá rõ nên không cần nói**: **He was arrested.**\n- **Người làm không quan trọng**, còn việc hoặc kết quả mới là điều cần nói: **English is spoken here.**, **The road is being repaired.**\n\nChỉ thêm **by + người làm** khi người đó là **thông tin mới hoặc quan trọng**: **The book was written by a teacher.** Nếu người làm không rõ, không quan trọng, hoặc ai cũng biết, hãy bỏ "by": **The letters were delivered this morning.** (không cần _by someone_).',
      examples: [
        {
          en: 'My bike was stolen.',
          vi: 'Xe đạp của tôi bị trộm.',
          note: 'Không biết ai lấy, nên không nêu người làm.',
        },
        {
          en: 'English is spoken here.',
          vi: 'Ở đây người ta nói tiếng Anh.',
          note: 'Điều quan trọng là ngôn ngữ, không phải ai nói.',
        },
        {
          en: 'The book was written by a teacher.',
          vi: 'Cuốn sách được viết bởi một giáo viên.',
          note: 'Người viết là thông tin mới, nên dùng "by".',
        },
      ],
    },
    {
      heading: 'Bị động ở các thì thường gặp',
      text: '**Be** đổi theo thì, còn **quá khứ phân từ không đổi**. Bảng dưới là những dạng hay dùng nhất.\n\nCâu phủ định thêm **not** vào trợ động từ đầu tiên: **is not cleaned**, **has not been sold**, **will not be finished**, **must not be signed**. Câu hỏi đưa trợ động từ đó lên trước chủ ngữ: **Is the room cleaned?**, **Has the money been stolen?**, **Must the form be signed?**',
      table: {
        columns: ['Thì', 'Công thức', 'Ví dụ'],
        rows: [
          ['Hiện tại đơn (present simple)', 'am/is/are + V3', 'The room is cleaned every day.'],
          ['Quá khứ đơn (past simple)', 'was/were + V3', 'The bridge was built many years ago.'],
          ['Hiện tại tiếp diễn (present continuous)', 'am/is/are being + V3', 'The road is being repaired today.'],
          ['Hiện tại hoàn thành (present perfect)', 'have/has been + V3', 'The tickets have been sold.'],
          ['Tương lai với will', 'will be + V3', 'The work will be finished tomorrow.'],
          ['Động từ khuyết thiếu (can, must…)', 'modal + be + V3', 'The form must be signed.'],
          ['be going to', 'am/is/are going to be + V3', 'Dinner is going to be served at seven.'],
        ],
      },
      examples: [
        {
          en: 'The road is being repaired today.',
          vi: 'Hôm nay con đường đang được sửa.',
          note: 'Hiện tại tiếp diễn: is being + repaired.',
        },
        {
          en: 'The tickets have been sold.',
          vi: 'Vé đã được bán.',
          note: 'Hiện tại hoàn thành: have been + sold.',
        },
        {
          en: 'The form must be signed.',
          vi: 'Mẫu đơn phải được ký.',
          note: 'Sau "must" dùng "be" + quá khứ phân từ.',
        },
      ],
    },
    {
      heading: 'Đổi câu chủ động sang bị động',
      text: 'Ba bước:\n\n1. **Tân ngữ của câu chủ động thành chủ ngữ** của câu bị động.\n2. **Be chia theo thì của động từ chính** trong câu chủ động.\n3. **Động từ chính đổi thành quá khứ phân từ**.\n\nVí dụ: **Someone cleaned the room.** → **The room was cleaned.** ("cleaned" ở quá khứ nên dùng "was"). **They have sold the tickets.** → **The tickets have been sold.**\n\nVới câu hỏi và phủ định, be (hoặc trợ động từ) là phần đổi vị trí: **Was it made in Vietnam?**, **It wasn\'t damaged.**',
      table: {
        columns: ['Loại câu', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'S + be + V3', 'The room was cleaned.'],
          ['Phủ định', 'S + be + not + V3', "The room wasn't cleaned."],
          ['Câu hỏi yes/no', 'Be + S + V3?', 'Was the room cleaned?'],
        ],
      },
      examples: [
        {
          en: 'Was it made in Vietnam?',
          vi: 'Có phải nó được sản xuất ở Việt Nam không?',
          note: 'Câu hỏi: đưa "was" lên trước chủ ngữ.',
        },
        {
          en: "It wasn't damaged.",
          vi: 'Nó không bị hỏng.',
          note: 'Phủ định: "not" đứng sau "was".',
        },
        {
          en: 'The room was cleaned before we arrived.',
          vi: 'Căn phòng đã được dọn trước khi chúng tôi đến.',
        },
      ],
    },
    {
      heading: 'Nội động từ không có bị động; born',
      text: 'Chỉ **ngoại động từ (transitive verb)** — động từ có tân ngữ — mới có bị động. **Nội động từ (intransitive verb)** như **happen**, **die**, **arrive**, **seem** không có tân ngữ nên **không có dạng bị động**: **The accident happened last night.** (không phải _was happened_), **He died many years ago.** (không phải _was died_).\n\n**Born** gần như luôn đứng ở dạng bị động, và dùng **was/were** khi kể việc mình sinh ra: **I was born in a small town.** Không nói _I am born in a small town_ cho một việc đã xảy ra trong quá khứ.\n\nCác dạng nâng cao như **get** + V3, **have something done**, **It is said that…**, bị động với hai tân ngữ và với động từ nguyên mẫu hay V-ing thuộc bài 35 và các bài sau.',
      examples: [
        {
          en: 'The accident happened last night.',
          vi: 'Vụ tai nạn xảy ra tối qua.',
          note: '"Happen" là nội động từ: không có bị động.',
        },
        {
          en: 'I was born in a small town.',
          vi: 'Tôi sinh ra ở một thị trấn nhỏ.',
          note: 'Dùng "was born" cho việc đã xảy ra.',
        },
        {
          en: 'The train arrived on time.',
          vi: 'Tàu đến đúng giờ.',
          note: '"Arrive" không có bị động.',
        },
      ],
    },
  ],
  examples: [
    { en: 'The room is cleaned every morning.', vi: 'Căn phòng được dọn mỗi sáng.' },
    { en: 'The bridge was built many years ago.', vi: 'Cây cầu được xây từ nhiều năm trước.' },
    {
      en: 'My bike was stolen last night.',
      vi: 'Xe đạp của tôi bị trộm tối qua.',
      note: 'Không biết ai lấy, nên dùng bị động.',
    },
    { en: 'English is spoken in many countries.', vi: 'Tiếng Anh được nói ở nhiều nước.' },
    { en: 'The road is being repaired this week.', vi: 'Tuần này con đường đang được sửa.' },
    { en: 'The tickets have been sold.', vi: 'Vé đã được bán.' },
    { en: 'The work will be finished tomorrow.', vi: 'Công việc sẽ được hoàn thành vào ngày mai.' },
    { en: 'The form must be signed here.', vi: 'Mẫu đơn phải được ký ở đây.' },
    { en: 'Was it made in Vietnam?', vi: 'Có phải nó được sản xuất ở Việt Nam không?' },
    { en: 'I was born in a small town.', vi: 'Tôi sinh ra ở một thị trấn nhỏ.' },
  ],
  mistakes: [
    {
      wrong: 'The car made in Japan last year.',
      right: 'The car was made in Japan last year.',
      why: 'Thiếu "be". Bị động luôn cần be + quá khứ phân từ; tiếng Việt chỉ nói "được/bị" nên người học hay bỏ be.',
    },
    {
      wrong: 'The bridge was build many years ago.',
      right: 'The bridge was built many years ago.',
      why: 'Sau "be" phải là quá khứ phân từ "built", không dùng nguyên mẫu "build".',
    },
    {
      wrong: 'The letter has been wrote.',
      right: 'The letter has been written.',
      why: 'Quá khứ phân từ của "write" là "written", không phải "wrote" (dạng quá khứ đơn).',
    },
    {
      wrong: 'The accident was happened last night.',
      right: 'The accident happened last night.',
      why: '"Happen" là nội động từ, không có tân ngữ nên không có bị động.',
    },
    {
      wrong: 'I am born in a small town.',
      right: 'I was born in a small town.',
      why: 'Khi kể việc mình sinh ra (đã xảy ra), dùng "was born"; không dùng hiện tại "am born".',
    },
    {
      wrong: 'The letters were delivered by someone.',
      right: 'The letters were delivered.',
      why: 'Không cần "by someone" khi người làm không rõ hoặc không quan trọng; chỉ dùng "by" khi người làm là thông tin mới, quan trọng.',
    },
  ],
  exercises: [
    {
      id: 'choose-form',
      title: 'Choose the right form',
      instruction: 'Chọn dạng đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: 'The room ___ every day.',
          options: ['is cleaned', 'cleans', 'is cleaning'],
          answer: 0,
          explain: 'Căn phòng không tự dọn; dùng bị động hiện tại đơn: is cleaned.',
        },
        {
          text: 'The bridge ___ many years ago.',
          options: ['built', 'was built', 'was building'],
          answer: 1,
          explain: '"Many years ago" chỉ quá khứ, cây cầu được xây: was built.',
        },
        {
          text: 'My bike ___ last night.',
          options: ['stole', 'was stealing', 'was stolen'],
          answer: 2,
          explain: 'Xe đạp bị trộm, không biết ai: was stolen.',
        },
        {
          text: 'English ___ in many countries.',
          options: ['speaks', 'is spoken', 'is speaking'],
          answer: 1,
          explain: 'Tiếng Anh được nói, không tự nói: is spoken.',
        },
        {
          text: 'The car ___ at the moment.',
          options: ['is repairing', 'repairs', 'is being repaired'],
          answer: 2,
          explain: 'Hiện tại tiếp diễn bị động: is being repaired.',
        },
        {
          text: 'The window ___ by the storm.',
          options: ['has damaged', 'has been damaged', 'has being damaged'],
          answer: 1,
          explain: 'Hiện tại hoàn thành bị động: has been + damaged.',
        },
        {
          text: 'The form ___ by Friday.',
          options: ['must be signed', 'must sign', 'must be sign'],
          answer: 0,
          explain: 'Sau "must" dùng be + quá khứ phân từ: must be signed.',
        },
        {
          text: 'I ___ in a small town.',
          options: ['born', 'am born', 'was born'],
          answer: 2,
          explain: 'Việc sinh ra đã xảy ra: I was born.',
        },
      ],
    },
    {
      id: 'gap-passive',
      title: 'Complete with the passive',
      instruction: 'Điền dạng bị động đúng của động từ trong ngoặc.',
      kind: 'gap',
      items: [
        {
          text: 'The room [is cleaned] every morning, so it is always tidy.',
          cue: '(clean)',
          explain: 'Hiện tại đơn bị động: is + cleaned.',
        },
        {
          text: 'This song [was written] by John many years ago.',
          cue: '(write)',
          explain: 'Quá khứ đơn bị động: was + written.',
        },
        {
          text: 'The road [is being repaired] right now.',
          cue: '(repair)',
          explain: 'Hiện tại tiếp diễn bị động: is being + repaired.',
        },
        {
          text: 'Three letters have [been sent] so far.',
          cue: '(send)',
          explain: 'Hiện tại hoàn thành bị động: have been + sent.',
        },
        {
          text: 'The work will be [finished] tomorrow.',
          cue: '(finish)',
          explain: 'Sau "will be" dùng quá khứ phân từ "finished".',
        },
        {
          text: 'The letter can be [sent] by email.',
          cue: '(send)',
          explain: 'Sau "can be" dùng quá khứ phân từ "sent".',
        },
        {
          text: 'Dinner is [going to be served] at seven.',
          cue: '(serve – be going to)',
          explain: 'be going to bị động: is going to be + served.',
        },
        {
          text: "The window [wasn't damaged|was not damaged] in the storm last night.",
          cue: '(not damage)',
          explain: 'Phủ định quá khứ bị động: was not + damaged.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về câu bị động. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'My phone stolen yesterday.',
          answers: ['My phone was stolen yesterday.'],
          explain: 'Thiếu "be": bị động cần was + stolen.',
        },
        {
          wrong: 'The bridge was build many years ago.',
          answers: ['The bridge was built many years ago.'],
          explain: 'Sau "be" dùng quá khứ phân từ "built".',
        },
        {
          wrong: 'The letter has been wrote.',
          answers: ['The letter has been written.'],
          explain: 'Quá khứ phân từ của "write" là "written".',
        },
        {
          wrong: 'The accident was happened last night.',
          answers: ['The accident happened last night.'],
          explain: '"Happen" là nội động từ, không có bị động.',
        },
        {
          wrong: 'I am born in a small town.',
          answers: ['I was born in a small town.'],
          explain: 'Việc sinh ra trong quá khứ: "was born".',
        },
        {
          wrong: 'English is speak in many countries.',
          answers: ['English is spoken in many countries.'],
          explain: 'Sau "is" dùng quá khứ phân từ "spoken".',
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
          text: 'Someone cleans the room every day.',
          cue: 'bị động',
          answers: ['The room is cleaned every day.', 'Every day the room is cleaned.'],
          explain: 'Tân ngữ "the room" thành chủ ngữ; be chia hiện tại đơn: is cleaned.',
        },
        {
          text: 'Someone stole my bike last night.',
          cue: 'bị động',
          answers: ['My bike was stolen last night.', 'Last night my bike was stolen.'],
          explain: 'Tân ngữ "my bike" thành chủ ngữ; quá khứ đơn: was stolen.',
        },
        {
          text: 'Someone is repairing the road.',
          cue: 'bị động',
          answers: ['The road is being repaired.'],
          explain: 'Hiện tại tiếp diễn bị động: is being + repaired.',
        },
        {
          text: 'They have sold the tickets.',
          cue: 'bị động',
          answers: ['The tickets have been sold.'],
          explain: 'Hiện tại hoàn thành bị động: have been + sold.',
        },
        {
          text: 'The window was damaged.',
          cue: 'phủ định',
          answers: ["The window wasn't damaged.", 'The window was not damaged.'],
          explain: 'Thêm "not" sau "was": was not / wasn\'t damaged.',
        },
        {
          text: 'It was made in Vietnam.',
          cue: 'câu hỏi',
          answers: ['Was it made in Vietnam?'],
          explain: 'Câu hỏi: đưa "was" lên trước chủ ngữ "it".',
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
          id: 'my-town',
          task: 'Viết 3–4 câu về nơi bạn sống. Dùng câu bị động ở hiện tại đơn và quá khứ đơn (ví dụ: The streets are cleaned every morning.).',
          target: 'present simple and past simple passive',
          model: 'My town is quiet. The streets are cleaned every morning, and the old market was built many years ago.',
        },
        {
          id: 'something-lost',
          task: 'Viết 2–3 câu về một việc bạn không rõ ai làm (ví dụ: mất xe, hỏng cửa). Dùng câu bị động; chỉ thêm by + người làm khi thật sự cần.',
          target: 'passive when the doer is unknown or unimportant',
          model: 'My bike was stolen last week. The front door was damaged, too. Nobody knows who did it.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Passive: forms',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/passive-forms',
    },
    {
      label: 'Cambridge Dictionary — Passive: uses',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/passive-uses',
    },
    {
      label: 'Cambridge Dictionary — Passive: typical errors',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/passive-typical-errors',
    },
  ],
  ipa,
}
