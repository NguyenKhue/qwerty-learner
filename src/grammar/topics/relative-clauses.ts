import type { GrammarTopic } from '../types'
import { ipa } from './relative-clauses.ipa'

export const relativeClauses: GrammarTopic = {
  id: 'relative-clauses',
  summary:
    'Mệnh đề quan hệ xác định (không có dấu phẩy) đứng sau danh từ để nói rõ là người hay vật nào, mở đầu bằng who, which, that, whose, where hoặc when.',
  theory: [
    {
      heading: 'Mệnh đề quan hệ xác định là gì?',
      text: 'Mệnh đề quan hệ (relative clause) là một mệnh đề đứng **sau danh từ** để nói rõ **người hay vật nào** đang được nhắc tới. Đây là mệnh đề **xác định** (defining): bỏ nó đi thì người nghe không còn biết chính xác là ai, là cái gì.\n\nMệnh đề xác định **không có dấu phẩy**. **The woman who lives next door is a doctor.** — người phụ nữ nào? Người sống ở nhà bên cạnh. Chỉ nói **The woman is a doctor** thì không rõ là ai.\n\nĐại từ quan hệ (relative pronoun) **thay cho** danh từ đã nhắc tới, nên trong mệnh đề **không lặp lại** đại từ đó: **the man who I met**, không phải _the man who I met him_. Nó đứng **ngay sau** danh từ mà nó bổ nghĩa. Mệnh đề có dấu phẩy (non-defining) và mệnh đề rút gọn thuộc bài 36.',
      table: {
        columns: ['Đại từ', 'Dùng cho', 'Ví dụ'],
        rows: [
          ['who', 'người', 'the woman who lives next door'],
          ['which', 'vật, sự việc', 'the phone which I bought'],
          ['that', 'người hoặc vật', 'the book that I read'],
          ['whose', 'sở hữu (+ danh từ)', 'the boy whose bike was stolen'],
          ['where', 'nơi chốn', 'the cafe where we met'],
          ['when', 'thời gian', 'the day when we arrived'],
        ],
      },
      examples: [
        { en: 'The woman who lives next door is a doctor.', vi: 'Người phụ nữ sống ở nhà bên cạnh là bác sĩ.' },
        {
          en: 'I like the phone which I bought last month.',
          vi: 'Tôi thích chiếc điện thoại mà tôi mua tháng trước.',
          note: '"which" thay cho "the phone", nên không nhắc lại "it".',
        },
        { en: 'The cafe where we met is closed now.', vi: 'Quán cà phê nơi chúng tôi gặp nhau giờ đã đóng cửa.' },
      ],
    },
    {
      heading: 'who, which và that',
      text: '**Who** dùng cho **người**: **the man who called you**. **Which** dùng cho **vật, con vật hoặc sự việc**: **the car which he drives**.\n\n**That** dùng được cho **cả người và vật**. Trong tiếng Anh Mỹ, **that** thường tự nhiên hơn **which** khi nói về vật: **the phone that I bought**. Cả hai đều đúng.\n\nKhông dùng **who** cho vật và không dùng **which** cho người. **What** không phải đại từ quan hệ ở đây: không nói _the thing what I need_.',
      examples: [
        { en: 'The man who called you is my uncle.', vi: 'Người đàn ông gọi cho bạn là chú tôi.' },
        {
          en: 'This is the car that she wants to buy.',
          vi: 'Đây là chiếc xe mà cô ấy muốn mua.',
          note: 'Vật: dùng "that" (thường gặp trong tiếng Anh Mỹ) hoặc "which".',
        },
        { en: 'The dog which lives next door barks all night.', vi: 'Con chó sống ở nhà bên cạnh sủa cả đêm.' },
      ],
    },
    {
      heading: 'whose, where và when',
      text: '**Whose** nghĩa là "của người đó, của vật đó" và luôn đứng trước một **danh từ**: **the boy whose bike was stolen**. Không viết _who\'s_ cho nghĩa này, vì _who\'s_ = _who is_ hoặc _who has_.\n\n**Where** dùng cho **nơi chốn**, thay cho _in / at / to + which_: **the cafe where we met**. **When** dùng cho **thời gian**: **the day when we arrived**. Khi nói thân mật, có thể bỏ **when**: **the day we arrived**. Muốn bỏ **where** thì phải thêm giới từ ở cuối: **the cafe we met at**.\n\n**Why** chỉ dùng sau **the reason** (**the reason why he left**) — chỉ cần nhận ra, không cần dùng nhiều.',
      examples: [
        { en: 'The boy whose bike was stolen lives on my street.', vi: 'Cậu bé có chiếc xe đạp bị trộm sống cùng phố với tôi.' },
        { en: 'This is the cafe where we met last year.', vi: 'Đây là quán cà phê nơi chúng tôi gặp nhau năm ngoái.' },
        { en: 'I still remember the day when we arrived.', vi: 'Tôi vẫn nhớ ngày mà chúng tôi đến.' },
      ],
    },
    {
      heading: 'Khi nào bỏ được who, which, that?',
      text: 'Đại từ quan hệ làm **tân ngữ** (object) trong mệnh đề thì **bỏ được**: **the film (that) we watched**. Sau khi bỏ, mệnh đề vẫn có chủ ngữ riêng (**we**).\n\nĐại từ làm **chủ ngữ** (subject) thì **không bỏ được**: **the girl who won the prize**, không phải _the girl won the prize_, vì **won** sẽ không còn chủ ngữ.\n\nKhi đại từ là tân ngữ của một **giới từ**, tiếng Anh hằng ngày để giới từ ở **cuối câu**: **the house (that) I grew up in**. Dạng trang trọng _the house in which I grew up_ và đại từ _whom_ (**the man to whom I spoke**) chỉ cần nhận ra.',
      table: {
        columns: ['Vai trò trong mệnh đề', 'Bỏ được?', 'Ví dụ'],
        rows: [
          ['Chủ ngữ (subject)', 'Không', 'the girl who won the prize'],
          ['Tân ngữ (object)', 'Được', 'the film (that) we watched'],
          ['Tân ngữ của giới từ', 'Được, giới từ ở cuối', 'the house (that) I grew up in'],
        ],
      },
      examples: [
        {
          en: 'The film that we watched was very long.',
          vi: 'Bộ phim mà chúng tôi xem rất dài.',
          note: '"that" là tân ngữ, nên có thể bỏ: "The film we watched was very long."',
        },
        {
          en: 'The girl who won the prize is my sister.',
          vi: 'Cô gái giành giải thưởng là em gái tôi.',
          note: '"who" là chủ ngữ, không bỏ được.',
        },
        {
          en: 'This is the house that I grew up in.',
          vi: 'Đây là ngôi nhà mà tôi lớn lên.',
          note: 'Giới từ "in" đứng cuối câu.',
        },
      ],
    },
    {
      heading: 'Nối hai câu thành một',
      text: 'Một mệnh đề quan hệ thường được tạo ra bằng cách **gộp hai câu** có cùng một danh từ. Giữ danh từ chung ở câu đầu, thay danh từ lặp lại ở câu sau bằng **who / which / that**, rồi đặt mệnh đề mới **ngay sau** danh từ đó.\n\n**I have a friend. He plays the guitar.** → **I have a friend who plays the guitar.**\n\nNhớ bỏ đại từ bị thay thế: không viết _a friend who he plays the guitar_.',
      examples: [
        { en: 'I have a friend who plays the guitar.', vi: 'Tôi có một người bạn chơi ghi-ta.' },
        { en: 'She bought a dress that fits her well.', vi: 'Cô ấy mua một chiếc váy vừa với cô ấy.' },
      ],
    },
  ],
  examples: [
    { en: 'The woman who lives next door is a doctor.', vi: 'Người phụ nữ sống ở nhà bên cạnh là bác sĩ.' },
    {
      en: 'I bought the phone that you wanted.',
      vi: 'Tôi đã mua chiếc điện thoại mà bạn muốn.',
      note: 'Vật: "that" (hoặc "which") sau danh từ.',
    },
    { en: 'The boy whose bike was stolen lives on my street.', vi: 'Cậu bé có chiếc xe đạp bị trộm sống cùng phố với tôi.' },
    { en: 'This is the cafe where we met last year.', vi: 'Đây là quán cà phê nơi chúng tôi gặp nhau năm ngoái.' },
    { en: 'I still remember the day when we arrived.', vi: 'Tôi vẫn nhớ ngày mà chúng tôi đến.' },
    {
      en: 'The film that we watched was very long.',
      vi: 'Bộ phim mà chúng tôi xem rất dài.',
      note: '"that" là tân ngữ nên có thể bỏ.',
    },
    {
      en: 'The girl who won the prize is my sister.',
      vi: 'Cô gái giành giải thưởng là em gái tôi.',
      note: '"who" là chủ ngữ nên không bỏ được.',
    },
    { en: 'This is the house that I grew up in.', vi: 'Đây là ngôi nhà mà tôi lớn lên.' },
    { en: 'The man who called you is my uncle.', vi: 'Người đàn ông gọi cho bạn là chú tôi.' },
    { en: 'I have a friend who plays the guitar.', vi: 'Tôi có một người bạn chơi ghi-ta.' },
  ],
  mistakes: [
    {
      wrong: 'The book which I read it was boring.',
      right: 'The book which I read was boring.',
      why: '"which" đã thay cho "the book"; thêm "it" là lặp tân ngữ — lỗi rất phổ biến vì tiếng Việt nói "mà ... nó".',
    },
    {
      wrong: 'The man which lives next door is a doctor.',
      right: 'The man who lives next door is a doctor.',
      why: 'Người phải dùng "who" hoặc "that"; "which" chỉ dùng cho vật.',
    },
    {
      wrong: 'The thing what I need is a quiet room.',
      right: 'The thing that I need is a quiet room.',
      why: '"what" không làm đại từ quan hệ; dùng "that" hoặc "which", hoặc bỏ hẳn.',
    },
    {
      wrong: 'The man lives here is a doctor.',
      right: 'The man who lives here is a doctor.',
      why: 'Tiếng Việt có thể nói "người đàn ông sống ở đây", nhưng tiếng Anh cần đại từ chủ ngữ "who" hoặc "that".',
    },
    {
      wrong: "The boy who's bike was stolen is my neighbor.",
      right: 'The boy whose bike was stolen is my neighbor.',
      why: '"whose" chỉ sở hữu; "who\'s" là "who is" hoặc "who has".',
    },
    {
      wrong: 'The city where I visited was beautiful.',
      right: 'The city that I visited was beautiful.',
      why: '"visit" cần tân ngữ, nên dùng "that/which"; "where" chỉ thay cho nơi chốn làm trạng ngữ.',
    },
  ],
  exercises: [
    {
      id: 'choose-pronoun',
      title: 'Choose the right pronoun',
      instruction: 'Chọn từ đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: 'The woman ___ lives next door is a doctor.',
          options: ['which', 'who', 'whose'],
          answer: 1,
          explain: 'Chủ ngữ chỉ người → "who".',
        },
        {
          text: 'The phone ___ I bought last week is already broken.',
          options: ['who', 'whose', 'that'],
          answer: 2,
          explain: 'Vật → "that" (hoặc "which"), không dùng "who".',
        },
        {
          text: 'The song ___ she sang was beautiful.',
          options: ['who', 'which', 'whose'],
          answer: 1,
          explain: 'Vật → "which" (hoặc "that"), không dùng "who".',
        },
        {
          text: 'The boy ___ bike was stolen is my neighbor.',
          options: ['who', 'whose', 'which'],
          answer: 1,
          explain: 'Sở hữu → "whose" + danh từ "bike".',
        },
        {
          text: 'This is the cafe ___ we met last year.',
          options: ['which', 'where', 'who'],
          answer: 1,
          explain: 'Nơi chốn → "where".',
        },
        {
          text: 'I still remember the day ___ we arrived.',
          options: ['when', 'where', 'which'],
          answer: 0,
          explain: 'Thời gian → "when".',
        },
        {
          text: 'The film ___ we watched was very long.',
          options: ['who', 'what', 'that'],
          answer: 2,
          explain: '"that" làm tân ngữ cho "watched"; "what" không dùng ở đây.',
        },
        {
          text: 'The girl ___ won the prize is my sister.',
          options: ['who', 'which', 'whose'],
          answer: 0,
          explain: 'Chủ ngữ chỉ người → "who"; đại từ này không bỏ được.',
        },
      ],
    },
    {
      id: 'fill-pronoun',
      title: 'Fill in the relative pronoun',
      instruction: 'Điền đại từ quan hệ thích hợp vào chỗ trống.',
      kind: 'gap',
      items: [
        {
          text: 'The man [who|that] called you is my uncle.',
          cue: '(a person)',
          explain: 'Chủ ngữ chỉ người → "who" (hoặc "that").',
        },
        {
          text: 'The car [that|which] she bought is very old.',
          cue: '(a thing)',
          explain: 'Vật → "that" hoặc "which".',
        },
        {
          text: 'The woman [whose] son plays soccer is my teacher.',
          cue: '(possession)',
          explain: 'Sở hữu → "whose" + danh từ "son".',
        },
        {
          text: 'This is the park [where] we play soccer.',
          cue: '(a place)',
          explain: 'Nơi chốn → "where".',
        },
        {
          text: 'I remember the morning [when] we first met.',
          cue: '(a time)',
          explain: 'Thời gian → "when".',
        },
        {
          text: 'The book [that|which] I read was boring.',
          cue: '(a thing)',
          explain: 'Vật, đại từ làm tân ngữ → "that/which", cũng có thể bỏ.',
        },
        {
          text: 'The dog [that|which] lives next door barks all night.',
          cue: '(an animal)',
          explain: 'Con vật → "that/which"; ở đây nó là chủ ngữ nên không bỏ.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về mệnh đề quan hệ. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'The book which I read it was boring.',
          answers: ['The book which I read was boring.', 'The book that I read was boring.', 'The book I read was boring.'],
          explain: 'Bỏ "it": "which" đã thay cho "the book".',
        },
        {
          wrong: 'The man which lives next door is a doctor.',
          answers: ['The man who lives next door is a doctor.', 'The man that lives next door is a doctor.'],
          explain: 'Người dùng "who" hoặc "that", không dùng "which".',
        },
        {
          wrong: 'The thing what I need is a quiet room.',
          answers: [
            'The thing that I need is a quiet room.',
            'The thing which I need is a quiet room.',
            'The thing I need is a quiet room.',
          ],
          explain: '"what" không làm đại từ quan hệ; dùng "that/which" hoặc bỏ.',
        },
        {
          wrong: 'The man lives here is a doctor.',
          answers: ['The man who lives here is a doctor.', 'The man that lives here is a doctor.'],
          explain: 'Thiếu đại từ chủ ngữ "who/that" sau "The man".',
        },
        {
          wrong: "The boy who's bike was stolen is my neighbor.",
          answers: ['The boy whose bike was stolen is my neighbor.'],
          explain: 'Sở hữu dùng "whose"; "who\'s" là "who is" hoặc "who has".',
        },
        {
          wrong: 'The city where I visited was beautiful.',
          answers: [
            'The city that I visited was beautiful.',
            'The city which I visited was beautiful.',
            'The city I visited was beautiful.',
          ],
          explain: '"visit" cần tân ngữ, nên dùng "that/which"; "where" không thay được tân ngữ.',
        },
      ],
    },
    {
      id: 'join-sentences',
      title: 'Join the sentences',
      instruction: 'Nối hai câu thành một câu có mệnh đề quan hệ, theo từ gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'I have a friend. He plays the guitar.',
          cue: 'Nối bằng "who"',
          answers: ['I have a friend who plays the guitar.', 'I have a friend that plays the guitar.'],
          explain: 'Thay "he" bằng "who", đặt ngay sau "a friend".',
        },
        {
          text: 'The woman is a doctor. She lives next door.',
          cue: 'Nối bằng "who"',
          answers: ['The woman who lives next door is a doctor.', 'The woman that lives next door is a doctor.'],
          explain: 'Mệnh đề quan hệ đứng ngay sau "The woman".',
        },
        {
          text: 'The film was very long. We watched it.',
          cue: 'Nối thành một câu, bỏ đại từ khi có thể',
          answers: [
            'The film we watched was very long.',
            'The film that we watched was very long.',
            'The film which we watched was very long.',
          ],
          explain: '"it" biến mất; "that/which" là tân ngữ nên bỏ được.',
        },
        {
          text: 'That is the house. I grew up in it.',
          cue: 'Nối thành một câu, giới từ ở cuối',
          answers: ['That is the house I grew up in.', 'That is the house that I grew up in.', 'That is the house which I grew up in.'],
          explain: 'Giới từ "in" đứng cuối câu.',
        },
        {
          text: 'The boy is my neighbor. His bike was stolen.',
          cue: 'Nối bằng "whose"',
          answers: ['The boy whose bike was stolen is my neighbor.'],
          explain: '"his" → "whose" + danh từ "bike".',
        },
        {
          text: 'This is the cafe. We met there last year.',
          cue: 'Nối bằng "where"',
          answers: ['This is the cafe where we met last year.'],
          explain: '"there" → "where", đứng ngay sau "the cafe".',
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
          id: 'people-i-know',
          task: 'Viết 2–3 câu về hai người bạn hoặc người trong gia đình. Dùng mệnh đề quan hệ xác định với who và whose, không có dấu phẩy.',
          target: 'defining relative clauses with who and whose',
          model:
            'I have a friend who lives near my school. She has a brother whose name is Tom. My uncle is the man who fixes cars on my street.',
        },
        {
          id: 'a-place-and-a-thing',
          task: 'Viết 2–3 câu về một nơi và một vật quan trọng với bạn. Dùng where và which/that, và bỏ đại từ ở một câu.',
          target: 'defining relative clauses with where and which, with one pronoun left out',
          model:
            'My favorite cafe is a small place where I study on Sundays. I always sit at the table that my grandfather made. The music they play is quiet and slow.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Relative pronouns',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/relative-pronouns',
    },
    {
      label: 'Cambridge Dictionary — Relative clauses: defining and non-defining',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/relative-clauses-defining-and-non-defining',
    },
    {
      label: 'Cambridge Dictionary — Whose',
      url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/whose',
    },
  ],
  ipa,
}
