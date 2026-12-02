import type { GrammarTopic } from '../types'
import { ipa } from './relative-clauses-advanced.ipa'

export const relativeClausesAdvanced: GrammarTopic = {
  id: 'relative-clauses-advanced',
  summary:
    'Mệnh đề quan hệ không xác định (có dấu phẩy) thêm thông tin phụ; which có thể chỉ cả mệnh đề trước; mệnh đề rút gọn dùng V-ing hoặc V3 thay cho who / which + động từ.',
  theory: [
    {
      heading: 'Mệnh đề không xác định: thông tin thêm, có dấu phẩy',
      text: 'Mệnh đề quan hệ **không xác định** (non-defining) chỉ **thêm thông tin** về một người hay vật mà người nghe **đã biết là ai, là cái gì**. Bỏ nó đi, câu vẫn đủ nghĩa.\n\nTrong văn viết, mệnh đề này nằm **giữa hai dấu phẩy** (hoặc giữa dấu phẩy và dấu chấm): **My brother, who lives in Hanoi, is a doctor.** (tôi chỉ có một anh trai; "sống ở Hà Nội" là thông tin thêm).\n\nSo sánh với mệnh đề **xác định** (bài 27), không có dấu phẩy: **My brother who lives in Hanoi is a doctor.** = người anh sống ở Hà Nội (tôi có nhiều anh, đây là người nào).',
      table: {
        columns: ['', 'Xác định (bài 27)', 'Không xác định'],
        rows: [
          ['Vai trò', 'cho biết người / vật nào', 'thêm thông tin'],
          ['Dấu phẩy', 'không', 'có'],
          ['Dùng that', 'được', 'không'],
          ['Bỏ who / which', 'được khi làm tân ngữ', 'không bao giờ'],
        ],
      },
      examples: [
        {
          en: 'My brother, who lives in Hanoi, is a doctor.',
          vi: 'Anh trai tôi, người sống ở Hà Nội, là bác sĩ.',
          note: 'Tôi chỉ có một anh trai; mệnh đề chỉ thêm thông tin.',
        },
        {
          en: 'Our new house, which we bought last year, is near the river.',
          vi: 'Ngôi nhà mới của chúng tôi, căn mà chúng tôi mua năm ngoái, ở gần sông.',
        },
        {
          en: 'Paris, where my sister lives, is very expensive.',
          vi: 'Paris, nơi em gái tôi sống, rất đắt đỏ.',
        },
      ],
    },
    {
      heading: 'Quy tắc của mệnh đề không xác định',
      text: '- **Không dùng that**: _My car, that is old, …_ là sai; phải là **My car, which is old, …**\n- **Không bỏ who / which**, kể cả khi nó là tân ngữ: **This book, which I read last summer, is great.**\n- Dùng **whose** cho sở hữu và **where / when** cho nơi chốn, thời gian như mệnh đề xác định: **My neighbor, whose dog barks all night, never says sorry.**\n- Với tân ngữ chỉ người, văn trang trọng dùng **whom**, nhất là sau giới từ: **Mr. Brown, to whom I sent the letter, never replied.** Khi nói, **who** vẫn thường dùng (**Mr. Brown, who I sent the letter to, …**).\n- Sau từ chỉ số lượng, dùng **of whom / of which**: **I have two sisters, both of whom are teachers.**',
      examples: [
        {
          en: 'This book, which I read last summer, is great.',
          vi: 'Cuốn sách này, cuốn tôi đọc mùa hè năm ngoái, rất hay.',
          note: '"Which" là tân ngữ nhưng không bỏ được.',
        },
        {
          en: 'My neighbor, whose dog barks all night, never says sorry.',
          vi: 'Người hàng xóm của tôi, người có con chó sủa suốt đêm, không bao giờ xin lỗi.',
        },
        {
          en: 'I have two sisters, both of whom are teachers.',
          vi: 'Tôi có hai chị gái, cả hai đều là giáo viên.',
        },
      ],
    },
    {
      heading: 'Which chỉ cả mệnh đề phía trước',
      text: "**Which** có thể chỉ **cả một ý** (cả mệnh đề) đứng trước nó, không chỉ một danh từ. Luôn có dấu phẩy trước **which**, và chỉ dùng **which** (không dùng _what_ hay _that_).\n\n**He didn't call me, which made me angry.** = Việc anh ấy không gọi làm tôi giận.\n\nCách này rất hay dùng khi nói để **nhận xét** về điều vừa kể: **The train was late, which was annoying.**\n\nNgười Việt hay dịch _điều đó_ thành **what** hoặc **that**: _He was late, what was rude._ là sai.",
      examples: [
        { en: "He didn't call me, which made me angry.", vi: 'Anh ấy không gọi cho tôi, điều đó làm tôi giận.' },
        { en: 'The train was late, which was annoying.', vi: 'Tàu đến muộn, thật là phiền.' },
        {
          en: 'She passed all her exams, which surprised everyone.',
          vi: 'Cô ấy đỗ tất cả các kỳ thi, điều đó làm mọi người ngạc nhiên.',
          note: '"Which" chỉ cả việc cô ấy thi đỗ.',
        },
      ],
    },
    {
      heading: 'Mệnh đề rút gọn: V-ing và V3',
      text: 'Khi đại từ quan hệ là **chủ ngữ**, ta có thể **bỏ who / which / that và be**, chỉ giữ:\n\n- **V-ing** cho nghĩa **chủ động** (người / vật **đang làm** hoặc thường làm việc đó): **The man sitting by the window is my uncle.** (= who is sitting)\n- **V3** cho nghĩa **bị động** (người / vật **được / bị** làm): **The cars made in this factory are sold abroad.** (= which are made)\n\nKhông dùng V-ing cho một hành động **xảy ra một lần trong quá khứ**: _The man stealing my bag was arrested_ nên là **The man who stole my bag was arrested.**\n\nCũng không trộn **who** với dạng rút gọn: _the man who sitting there_ là sai.',
      table: {
        columns: ['Mệnh đề đầy đủ', 'Mệnh đề rút gọn', 'Nghĩa'],
        rows: [
          ['the man who is sitting by the window', 'the man sitting by the window', 'chủ động: V-ing'],
          ['people who live near the airport', 'people living near the airport', 'chủ động: V-ing'],
          ['the cars which are made in this factory', 'the cars made in this factory', 'bị động: V3'],
          ['a book which was written by a nurse', 'a book written by a nurse', 'bị động: V3'],
        ],
      },
      examples: [
        { en: 'The man sitting by the window is my uncle.', vi: 'Người đàn ông ngồi cạnh cửa sổ là chú tôi.' },
        { en: 'People living near the airport often complain about the noise.', vi: 'Người sống gần sân bay hay phàn nàn về tiếng ồn.' },
        {
          en: 'The cars made in this factory are sold abroad.',
          vi: 'Những chiếc xe được sản xuất ở nhà máy này được bán ra nước ngoài.',
          note: 'Bị động: made = which are made.',
        },
      ],
    },
  ],
  examples: [
    { en: 'My brother, who lives in Hanoi, is a doctor.', vi: 'Anh trai tôi, người sống ở Hà Nội, là bác sĩ.' },
    {
      en: 'Our new house, which we bought last year, is near the river.',
      vi: 'Ngôi nhà mới của chúng tôi, căn mà chúng tôi mua năm ngoái, ở gần sông.',
    },
    { en: 'Paris, where my sister lives, is very expensive.', vi: 'Paris, nơi em gái tôi sống, rất đắt đỏ.' },
    {
      en: 'My neighbor, whose dog barks all night, never says sorry.',
      vi: 'Người hàng xóm của tôi, người có con chó sủa suốt đêm, không bao giờ xin lỗi.',
    },
    { en: 'I have two sisters, both of whom are teachers.', vi: 'Tôi có hai chị gái, cả hai đều là giáo viên.' },
    { en: "He didn't call me, which made me angry.", vi: 'Anh ấy không gọi cho tôi, điều đó làm tôi giận.' },
    { en: 'The train was late, which was annoying.', vi: 'Tàu đến muộn, thật là phiền.' },
    { en: 'The man sitting by the window is my uncle.', vi: 'Người đàn ông ngồi cạnh cửa sổ là chú tôi.' },
    {
      en: 'The cars made in this factory are sold abroad.',
      vi: 'Những chiếc xe được sản xuất ở nhà máy này được bán ra nước ngoài.',
    },
    {
      en: 'Anyone wanting to join the club should talk to Anna.',
      vi: 'Ai muốn tham gia câu lạc bộ thì nên nói chuyện với Anna.',
      note: '"Wanting" = who wants.',
    },
  ],
  mistakes: [
    {
      wrong: 'My car, that is very old, still runs well.',
      right: 'My car, which is very old, still runs well.',
      why: 'Mệnh đề có dấu phẩy không dùng "that"; dùng "which" cho vật.',
    },
    {
      wrong: 'This book, I read last summer, is great.',
      right: 'This book, which I read last summer, is great.',
      why: 'Mệnh đề không xác định không được bỏ "which", kể cả khi nó là tân ngữ.',
    },
    {
      wrong: 'He was late again, what made the teacher angry.',
      right: 'He was late again, which made the teacher angry.',
      why: 'Chỉ cả ý phía trước phải dùng "which", không dùng "what".',
    },
    {
      wrong: 'The man who sitting next to me was very friendly.',
      right: 'The man sitting next to me was very friendly.',
      why: 'Mệnh đề rút gọn bỏ cả "who" và "be"; hoặc viết đầy đủ "who was sitting".',
    },
    {
      wrong: 'The bridge building many years ago is still strong.',
      right: 'The bridge built many years ago is still strong.',
      why: 'Cây cầu được xây (bị động) nên rút gọn bằng V3 "built", không dùng V-ing.',
    },
    {
      wrong: 'My mother who is a nurse works at night.',
      right: 'My mother, who is a nurse, works at night.',
      why: 'Mỗi người chỉ có một mẹ, nên mệnh đề là thông tin thêm và cần dấu phẩy.',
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
          text: 'My father, ___ is sixty, still plays soccer.',
          options: ['that', 'who', 'which'],
          answer: 1,
          explain: 'Mệnh đề có dấu phẩy, chỉ người: who (không dùng that).',
        },
        {
          text: 'The museum, ___ opened last year, is free on Sundays.',
          options: ['that', 'which', 'what'],
          answer: 1,
          explain: 'Mệnh đề có dấu phẩy, chỉ vật: which.',
        },
        {
          text: 'She lost her keys, ___ meant she had to wait outside.',
          options: ['which', 'what', 'that'],
          answer: 0,
          explain: 'Chỉ cả ý phía trước: which.',
        },
        {
          text: 'My friend Tom, ___ wife is a chef, cooks very badly.',
          options: ['who', 'whose', "who's"],
          answer: 1,
          explain: 'Sở hữu (vợ của Tom): whose.',
        },
        {
          text: 'The girl ___ next to Anna is her cousin.',
          options: ['standing', 'stood', 'who standing'],
          answer: 0,
          explain: 'Rút gọn chủ động (đang đứng): standing.',
        },
        {
          text: 'Most of the food ___ in this shop comes from local farms.',
          options: ['selling', 'sold', 'which selling'],
          answer: 1,
          explain: 'Đồ ăn được bán (bị động): sold.',
        },
        {
          text: 'I have three brothers, all of ___ live abroad.',
          options: ['them', 'who', 'whom'],
          answer: 2,
          explain: 'Sau "all of" trong mệnh đề quan hệ: whom.',
        },
        {
          text: 'Thành phố Huế, nơi tôi sinh ra, rất đẹp.',
          options: ['Hue, where I was born, is beautiful.', 'Hue, that I was born, is beautiful.', 'Hue where I was born is beautiful.'],
          answer: 0,
          explain: 'Thông tin thêm về một nơi đã biết: dấu phẩy + where.',
        },
      ],
    },
    {
      id: 'gap-word',
      title: 'Complete the sentence',
      instruction: 'Điền who, which, whose, where, whom, hoặc dạng V-ing / V3 của động từ trong ngoặc.',
      kind: 'gap',
      items: [
        {
          text: 'My grandmother, [who] is ninety, still lives alone.',
          explain: 'Người, mệnh đề có dấu phẩy: who.',
        },
        {
          text: 'Our old car, [which] we sold last month, was very slow.',
          explain: 'Vật, mệnh đề có dấu phẩy: which (không bỏ được).',
        },
        {
          text: 'We stayed at the beach hotel, [where] we had our first vacation.',
          explain: 'Nơi chốn: where.',
        },
        {
          text: 'The heavy rain stopped at noon, [which] was good news for the farmers.',
          explain: 'Chỉ cả ý phía trước: which.',
        },
        {
          text: 'I met two students, neither of [whom] spoke English.',
          explain: 'Sau "neither of" chỉ người: whom.',
        },
        {
          text: 'The woman [working] at the front desk was very helpful.',
          cue: '(work)',
          explain: 'Rút gọn chủ động: working (= who was working).',
        },
        {
          text: 'The letters [written] by my grandfather are in this box.',
          cue: '(write)',
          explain: 'Rút gọn bị động: written (= which were written).',
        },
        {
          text: 'Children [living] in the city often miss nature.',
          cue: '(live)',
          explain: 'Rút gọn chủ động: living (= who live).',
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
          wrong: 'My laptop, that I bought last year, is already slow.',
          answers: ['My laptop, which I bought last year, is already slow.'],
          explain: 'Mệnh đề có dấu phẩy không dùng "that".',
        },
        {
          wrong: 'This song, I heard on the radio, is very popular.',
          answers: ['This song, which I heard on the radio, is very popular.'],
          explain: 'Mệnh đề không xác định không bỏ được "which".',
        },
        {
          wrong: 'He forgot my birthday, what made me sad.',
          answers: ['He forgot my birthday, which made me sad.'],
          explain: 'Chỉ cả ý phía trước: which.',
        },
        {
          wrong: 'The woman who sitting next to me was a doctor.',
          answers: ['The woman sitting next to me was a doctor.', 'The woman who was sitting next to me was a doctor.'],
          explain: 'Rút gọn thì bỏ cả "who"; hoặc viết đầy đủ "who was sitting".',
        },
        {
          wrong: 'The houses building near the river are very expensive.',
          answers: ['The houses built near the river are very expensive.'],
          explain: 'Nhà được xây (bị động): built.',
        },
        {
          wrong: 'I have two cousins, both of them live in Canada.',
          answers: ['I have two cousins, both of whom live in Canada.'],
          explain: 'Nối hai mệnh đề bằng "both of whom", không dùng "both of them" sau dấu phẩy.',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại theo gợi ý: nối hai câu, hoặc rút gọn mệnh đề quan hệ.',
      kind: 'transform',
      items: [
        {
          text: 'My uncle is a pilot. He lives in Da Nang.',
          cue: 'My uncle, who …',
          answers: ['My uncle, who lives in Da Nang, is a pilot.'],
          commas: true,
          explain: 'Thông tin thêm về "my uncle": dấu phẩy + who.',
        },
        {
          text: 'This phone was very cheap. I bought it online.',
          cue: 'This phone, which …',
          answers: ['This phone, which I bought online, was very cheap.'],
          commas: true,
          explain: 'Dấu phẩy + which, không bỏ "which".',
        },
        {
          text: 'It rained all weekend. This ruined our plans.',
          cue: '…, which …',
          answers: ['It rained all weekend, which ruined our plans.'],
          commas: true,
          explain: '"Which" chỉ cả việc trời mưa cả cuối tuần.',
        },
        {
          text: 'The boy who is talking to Mary is her brother.',
          cue: 'rút gọn',
          answers: ['The boy talking to Mary is her brother.'],
          explain: 'Bỏ "who is", giữ V-ing: talking.',
        },
        {
          text: 'The rice which is grown in this area is famous.',
          cue: 'rút gọn',
          answers: ['The rice grown in this area is famous.'],
          explain: 'Bị động: bỏ "which is", giữ V3: grown.',
        },
        {
          text: 'People who work at night often feel tired.',
          cue: 'rút gọn',
          answers: ['People working at night often feel tired.'],
          explain: 'Chủ động: bỏ "who", đổi "work" thành "working".',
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
          id: 'my-people-places',
          task: 'Viết 3 câu giới thiệu người thân hoặc nơi bạn biết, mỗi câu có một mệnh đề không xác định (có dấu phẩy) với who, which hoặc where.',
          target: 'non-defining relative clauses with commas',
          model:
            'My mother, who is a teacher, gets up very early. Our town, which is near the sea, is quiet in winter. Hoi An, where we go every summer, is my favorite place.',
        },
        {
          id: 'comment-reduced',
          task: 'Viết 2 câu nhận xét bằng ", which …" về một việc đã xảy ra, và 1 câu có mệnh đề rút gọn (V-ing hoặc V3).',
          target: 'which for a whole clause and reduced relative clauses',
          model:
            'The bus broke down on the way, which made us late. The traffic was terrible, which was no surprise. The man driving the bus was very calm.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Relative clauses: defining and non-defining',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/relative-clauses-defining-and-non-defining',
    },
    {
      label: 'Cambridge Dictionary — Relative clauses referring to a whole sentence',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/relative-clauses-referring-to-a-whole-sentence',
    },
    {
      label: 'Cambridge Dictionary — Relative clauses',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/relative-clauses_2',
    },
  ],
  ipa,
}
