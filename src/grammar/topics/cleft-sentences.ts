import type { GrammarTopic } from '../types'
import { ipa } from './cleft-sentences.ipa'

export const cleftSentences: GrammarTopic = {
  id: 'cleft-sentences',
  summary: 'Câu chẻ tách một câu làm hai để nhấn mạnh một phần: It is/was … that/who … và What … is/was ….',
  theory: [
    {
      heading: 'Câu chẻ là gì?',
      text: 'Câu chẻ (cleft sentence) **tách một câu thành hai vế** để **nhấn mạnh** một phần, thường là phần **thông tin mới** hoặc phần ta muốn **sửa lại**.\n\nCâu thường: **Tom broke the window.**\n- Nhấn mạnh người làm: **It was Tom who broke the window.** (chính Tom, không phải ai khác)\n- Nhấn mạnh vật: **It was the window that Tom broke.**\n\nTiếng Việt hay nói _chính … mà_, _chính là …_; tiếng Anh dùng **It is / It was … that / who …**.',
      examples: [
        {
          en: 'It was Tom who broke the window.',
          vi: 'Chính Tom là người làm vỡ cửa sổ.',
          note: 'Nhấn mạnh "Tom".',
        },
        { en: 'It was the window that Tom broke.', vi: 'Thứ mà Tom làm vỡ là cái cửa sổ.' },
        { en: 'It is my sister who lives in Canada, not my brother.', vi: 'Người sống ở Canada là chị tôi, không phải anh tôi.' },
      ],
    },
    {
      heading: 'It is / It was … that / who …',
      text: "Công thức: **It + is / was + phần nhấn mạnh + that / who + phần còn lại**.\n\n- **is** khi nói về hiện tại, **was** khi nói về quá khứ: **It was in June that we got married.**\n- Phần nhấn mạnh là **người**: dùng **who** hoặc **that**: **It was Anna who called you.**\n- Phần nhấn mạnh là **vật, thời gian, nơi chốn**: dùng **that**: **It was in this cafe that we first met.**, **It's the noise that I hate.**\n\nĐộng từ sau **It** luôn là **is / was** (số ít), kể cả khi phần nhấn mạnh là số nhiều: **It was my parents who paid for the trip.** Động từ trong vế sau hợp với phần nhấn mạnh: **It is my parents who are worried.**",
      table: {
        columns: ['Nhấn mạnh', 'Câu chẻ'],
        rows: [
          ['người', 'It was Anna who called you.'],
          ['vật', "It's the noise that I hate."],
          ['thời gian', 'It was in June that we got married.'],
          ['nơi chốn', 'It was in this cafe that we first met.'],
        ],
      },
      examples: [
        { en: 'It was Anna who called you.', vi: 'Chính Anna là người gọi cho bạn.' },
        { en: 'It was in June that we got married.', vi: 'Chúng tôi cưới nhau vào tháng Sáu.', note: 'Nhấn mạnh thời gian.' },
        {
          en: 'It was my parents who paid for the trip.',
          vi: 'Chính bố mẹ tôi đã trả tiền cho chuyến đi.',
          note: '"It was" giữ số ít dù "my parents" là số nhiều.',
        },
      ],
    },
    {
      heading: 'What … is / was …',
      text: 'Kiểu thứ hai bắt đầu bằng **What** (= the thing that, điều mà): **What + mệnh đề + is / was + phần nhấn mạnh**.\n\n**I need a long vacation.** → **What I need is a long vacation.**\n**She loves the quiet.** → **What she loves is the quiet.**\n\nVế **What** chứa điều người nghe đã biết hoặc đoán được; phần sau **is / was** là thông tin mới, được nhấn mạnh.\n\nKhi nhấn mạnh một **hành động**, dùng **What + S + do / did + is / was + (to) V**: **What I did was call the police.**, **What you should do is talk to her.**',
      examples: [
        { en: 'What I need is a long vacation.', vi: 'Điều tôi cần là một kỳ nghỉ dài.' },
        { en: 'What she loves about the city is the food.', vi: 'Điều cô ấy thích ở thành phố này là đồ ăn.' },
        {
          en: 'What I did was call the police.',
          vi: 'Việc tôi đã làm là gọi cảnh sát.',
          note: 'Nhấn mạnh hành động: What … did was + V.',
        },
      ],
    },
    {
      heading: 'Các dạng khác và lỗi hay gặp',
      text: 'Có thể đảo hai vế của câu với **What**: **A long vacation is what I need.**\n\nMột số cụm tương tự: **All I want is …** (tất cả những gì tôi muốn là), **The reason why … is that …**, **The place where … is …**: **All I want is some sleep.**, **The reason why I called is that I need your help.**\n\nLỗi hay gặp:\n- Thiếu **that / who**: _It was Tom broke the window._\n- Dùng **which** cho người hoặc **what** sau It: _It was Tom what broke it._\n- Đổi **It was** thành _They were_ khi phần nhấn mạnh là số nhiều.\n- Thêm **it** thừa sau What: _What I need it is a vacation._',
      examples: [
        { en: 'A long vacation is what I need.', vi: 'Một kỳ nghỉ dài là điều tôi cần.' },
        { en: 'All I want is some sleep.', vi: 'Tất cả những gì tôi muốn là được ngủ một chút.' },
        {
          en: 'The reason why I called is that I need your help.',
          vi: 'Lý do tôi gọi là tôi cần bạn giúp.',
        },
      ],
    },
  ],
  examples: [
    { en: 'It was Tom who broke the window.', vi: 'Chính Tom là người làm vỡ cửa sổ.' },
    { en: 'It was Anna who called you.', vi: 'Chính Anna là người gọi cho bạn.' },
    { en: 'It was in June that we got married.', vi: 'Chúng tôi cưới nhau vào tháng Sáu.' },
    { en: "It's the noise that I hate, not the heat.", vi: 'Cái tôi ghét là tiếng ồn, không phải cái nóng.' },
    { en: 'It was my parents who paid for the trip.', vi: 'Chính bố mẹ tôi đã trả tiền cho chuyến đi.' },
    { en: 'What I need is a long vacation.', vi: 'Điều tôi cần là một kỳ nghỉ dài.' },
    { en: 'What she loves about the city is the food.', vi: 'Điều cô ấy thích ở thành phố này là đồ ăn.' },
    { en: 'What I did was call the police.', vi: 'Việc tôi đã làm là gọi cảnh sát.' },
    { en: 'All I want is some sleep.', vi: 'Tất cả những gì tôi muốn là được ngủ một chút.' },
    { en: 'The reason why I called is that I need your help.', vi: 'Lý do tôi gọi là tôi cần bạn giúp.' },
  ],
  mistakes: [
    {
      wrong: 'It was Tom broke the window.',
      right: 'It was Tom who broke the window.',
      why: 'Câu chẻ cần "who" hoặc "that" nối hai vế.',
    },
    {
      wrong: 'It was Anna what told me the news.',
      right: 'It was Anna who told me the news.',
      why: 'Sau "It was + người" dùng "who" hoặc "that", không dùng "what".',
    },
    {
      wrong: 'They were my parents who paid for the trip.',
      right: 'It was my parents who paid for the trip.',
      why: 'Câu chẻ luôn bắt đầu bằng "It is / It was", kể cả khi phần nhấn mạnh là số nhiều.',
    },
    {
      wrong: 'What I need it is more time.',
      right: 'What I need is more time.',
      why: '"What I need" đã là chủ ngữ; không thêm "it".',
    },
    {
      wrong: 'The thing what I like most is the weather.',
      right: 'What I like most is the weather.',
      why: '"What" đã nghĩa là "the thing that"; dùng một trong hai: "What I like" hoặc "The thing that I like".',
    },
    {
      wrong: 'What I did was I called the police.',
      right: 'What I did was call the police.',
      why: 'Sau "What … did was" dùng động từ nguyên mẫu (có hoặc không "to"), không lặp lại chủ ngữ.',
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
          text: 'It was my brother ___ fixed the computer.',
          options: ['who', 'which', 'what'],
          answer: 0,
          explain: 'Nhấn mạnh người: who (hoặc that).',
        },
        {
          text: 'It was in Hanoi ___ I met my wife.',
          options: ['where it', 'that', 'what'],
          answer: 1,
          explain: 'Nhấn mạnh nơi chốn: that.',
        },
        {
          text: '___ I need is a cup of coffee.',
          options: ['That', 'What', 'Which'],
          answer: 1,
          explain: '"What" = điều mà: What I need is …',
        },
        {
          text: '___ my friends who organized the party.',
          options: ['They were', 'It was', 'There was'],
          answer: 1,
          explain: 'Câu chẻ luôn bắt đầu bằng "It was", kể cả với danh từ số nhiều.',
        },
        {
          text: 'What I did ___ call my mom.',
          options: ['was', 'did', 'is to'],
          answer: 0,
          explain: 'Chuyện đã làm trong quá khứ: What I did was + V.',
        },
        {
          text: "It's the price ___ worries me, not the size.",
          options: ['who', 'that', 'what'],
          answer: 1,
          explain: 'Nhấn mạnh vật: that.',
        },
        {
          text: 'All I want ___ a quiet weekend.',
          options: ['is', 'are', 'it is'],
          answer: 0,
          explain: '"All I want is …".',
        },
        {
          text: 'Chính chị tôi là người dạy tôi nấu ăn.',
          options: [
            'It was my sister who taught me to cook.',
            'It was my sister taught me to cook.',
            'It was my sister what taught me to cook.',
          ],
          answer: 0,
          explain: 'It was + người + who + phần còn lại.',
        },
      ],
    },
    {
      id: 'gap-word',
      title: 'Complete the sentence',
      instruction: 'Điền một hoặc hai từ còn thiếu: it, was, is, who, that, what, did.',
      kind: 'gap',
      items: [
        {
          text: '[It] was John who sent me these flowers.',
          explain: 'Câu chẻ bắt đầu bằng "It".',
        },
        {
          text: 'It was last summer [that] we visited Japan.',
          explain: 'Nhấn mạnh thời gian: that.',
        },
        {
          text: 'It is the teacher [who|that] decides the grades.',
          explain: 'Nhấn mạnh người: who hoặc that.',
        },
        {
          text: '[What] surprised me was the size of the house.',
          explain: '"What" = điều mà.',
        },
        {
          text: 'What I want to do [is] travel around the world.',
          explain: 'Nói về hiện tại / mong muốn: is.',
        },
        {
          text: 'What he [did] was leave without saying goodbye.',
          explain: 'Nhấn mạnh hành động trong quá khứ: What he did was + V.',
        },
        {
          text: 'It [was] my grandmother who taught me this song.',
          explain: 'Việc trong quá khứ: It was.',
        },
        {
          text: "A good night's sleep is [what] you need.",
          explain: 'Đảo hai vế: … is what you need.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về câu chẻ. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'It was Mary took my umbrella.',
          answers: ['It was Mary who took my umbrella.', 'It was Mary that took my umbrella.'],
          explain: 'Thiếu "who / that".',
        },
        {
          wrong: 'It was my uncle what built this house.',
          answers: ['It was my uncle who built this house.', 'It was my uncle that built this house.'],
          explain: 'Dùng "who / that", không dùng "what".',
        },
        {
          wrong: 'They were the students who cleaned the classroom.',
          answers: ['It was the students who cleaned the classroom.', 'It was the students that cleaned the classroom.'],
          explain: 'Câu chẻ bắt đầu bằng "It was".',
        },
        {
          wrong: 'What I need it is a new phone.',
          answers: ['What I need is a new phone.'],
          explain: 'Bỏ "it" thừa.',
        },
        {
          wrong: 'What she did was she cried.',
          answers: ['What she did was cry.', 'What she did was to cry.'],
          explain: 'Sau "What … did was" là động từ nguyên mẫu.',
        },
        {
          wrong: 'The thing what I hate is waiting.',
          answers: ['What I hate is waiting.', 'The thing that I hate is waiting.', 'The thing I hate is waiting.'],
          explain: 'Dùng "What I hate" hoặc "The thing that I hate".',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu thành câu chẻ, bắt đầu như gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'Anna found my wallet.',
          cue: 'It was Anna …',
          answers: ['It was Anna who found my wallet.', 'It was Anna that found my wallet.'],
          explain: 'Nhấn mạnh người: It was Anna who …',
        },
        {
          text: 'We met in Paris.',
          cue: 'It was in Paris …',
          answers: ['It was in Paris that we met.'],
          explain: 'Nhấn mạnh nơi chốn: It was in Paris that …',
        },
        {
          text: 'I need more time.',
          cue: 'What …',
          answers: ['What I need is more time.'],
          explain: 'What I need is …',
        },
        {
          text: 'She loves the beaches in Vietnam.',
          cue: 'What she loves …',
          answers: ['What she loves in Vietnam is the beaches.', 'What she loves is the beaches in Vietnam.'],
          explain: 'What she loves … is + phần nhấn mạnh.',
        },
        {
          text: 'He opened the window.',
          cue: 'What he did …',
          answers: ['What he did was open the window.', 'What he did was to open the window.'],
          explain: 'Nhấn mạnh hành động: What he did was + V.',
        },
        {
          text: 'My parents gave me this watch.',
          cue: 'It was …',
          answers: ['It was my parents who gave me this watch.', 'It was my parents that gave me this watch.'],
          explain: '"It was" giữ số ít; who / that cho người.',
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
          id: 'correct-it',
          task: 'Một người bạn nhớ sai vài chi tiết về một chuyến đi của bạn. Viết 2–3 câu sửa lại, dùng It was … that / who ….',
          target: 'it-cleft sentences for correcting information',
          model: 'No, it was my sister who came with me, not my brother. It was in July that we went there, not in August.',
        },
        {
          id: 'what-i-need',
          task: 'Viết 2–3 câu về điều bạn cần hoặc thích nhất lúc này, dùng What I need is … và What I love about … is ….',
          target: 'wh-cleft sentences with what',
          model: 'What I need right now is a long sleep. What I love about my job is the people. What I did last night was watch a movie.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Cleft sentences',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/cleft-sentences-it-was-in-june-we-got-married',
    },
    {
      label: 'Cambridge Dictionary — Word order: structures',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/word-order-structures',
    },
    { label: 'Cambridge Dictionary — It', url: 'https://dictionary.cambridge.org/grammar/british-grammar/it' },
  ],
  ipa,
}
