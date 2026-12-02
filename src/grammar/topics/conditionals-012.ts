import type { GrammarTopic } from '../types'
import { ipa } from './conditionals-012.ipa'

export const conditionals012: GrammarTopic = {
  id: 'conditionals-012',
  summary: 'Câu điều kiện loại 0 cho điều luôn đúng, loại 1 cho tương lai có thật, loại 2 cho điều tưởng tượng hoặc khó xảy ra.',
  theory: [
    {
      heading: 'Loại 0: điều luôn đúng',
      text: "Câu điều kiện loại 0 (zero conditional) nói về điều **luôn đúng**: quy luật tự nhiên, sự thật hiển nhiên, thói quen. Công thức: **If + hiện tại đơn (present simple), hiện tại đơn**.\n\nỞ loại này **if** gần nghĩa với **when** (khi): việc trong mệnh đề if (if clause) xảy ra lần nào thì việc ở mệnh đề chính (main clause) cũng xảy ra lần đó. **If you heat water to a hundred degrees Celsius, it boils.** = **When you heat water to a hundred degrees Celsius, it boils.**\n\nKhông dùng **will** trong mệnh đề if. Mệnh đề chính có thể dùng **can** khi nói khả năng: **If I drink coffee at night, I can't sleep.**",
      examples: [
        {
          en: 'If you heat water to a hundred degrees Celsius, it boils.',
          vi: 'Nếu bạn đun nước đến một trăm độ C, nó sôi.',
          note: 'Điều luôn đúng; "if" ở đây gần nghĩa với "when".',
        },
        { en: "If I drink coffee at night, I can't sleep.", vi: 'Nếu tôi uống cà phê buổi tối, tôi không ngủ được.' },
        {
          en: 'Plants die if they do not get enough water.',
          vi: 'Cây chết nếu không được tưới đủ nước.',
          note: 'Mệnh đề if đứng sau nên không có dấu phẩy.',
        },
      ],
    },
    {
      heading: 'Loại 1: tương lai có thật',
      text: "Câu điều kiện loại 1 (first conditional) dùng cho tình huống **có thật ở tương lai**, khi người nói thấy nó **có khả năng xảy ra**. Công thức: **If + hiện tại đơn, will + động từ nguyên mẫu (base verb)**.\n\nMệnh đề chính có thể dùng **can** hoặc **may** thay cho will khi nói khả năng, hoặc dùng **câu mệnh lệnh (imperative)** khi nhắc nhở, yêu cầu: **If you see Anna, tell her to call me.**\n\nMệnh đề if **không dùng will**. Tiếng Việt nói _nếu mai trời sẽ mưa_ với chữ _sẽ_ ở cả hai vế, nên người học hay viết _If it will rain_; câu đúng là **If it rains tomorrow, we'll stay home.**",
      table: {
        columns: ['Dạng', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'If + hiện tại đơn, will + động từ', "If it rains, we'll stay home."],
          ['Phủ định', "If + hiện tại đơn, will not (won't) + động từ", "If it rains, we won't go out."],
          ['Câu hỏi', 'Will + chủ ngữ + động từ + if + hiện tại đơn?', 'Will you come if it rains?'],
          ['Mệnh lệnh', 'If + hiện tại đơn, động từ nguyên mẫu', 'If you see Anna, tell her to call me.'],
        ],
      },
      examples: [
        { en: "If it rains tomorrow, we'll stay home.", vi: 'Nếu mai trời mưa, chúng tôi sẽ ở nhà.' },
        {
          en: 'If you see Anna, tell her to call me.',
          vi: 'Nếu bạn gặp Anna, bảo cô ấy gọi cho tôi.',
          note: 'Mệnh đề chính là câu mệnh lệnh: không có chủ ngữ.',
        },
        {
          en: 'She may come if she finishes work early.',
          vi: 'Cô ấy có thể đến nếu xong việc sớm.',
          note: '"may" thay cho "will" để nói khả năng.',
        },
      ],
    },
    {
      heading: 'Loại 2: điều tưởng tượng hoặc khó xảy ra',
      text: "Câu điều kiện loại 2 (second conditional) dùng cho điều **không có thật** hoặc **khó xảy ra** ở hiện tại hay tương lai, và cho điều mình chỉ **tưởng tượng**. Công thức: **If + quá khứ đơn (past simple), would + động từ nguyên mẫu**.\n\nQuá khứ đơn ở đây **không** nói về quá khứ; nó chỉ đẩy câu ra xa thực tế. Mệnh đề chính có thể dùng **could** thay would khi nói khả năng: **If we lived near the beach, we could swim every day.**\n\nVới động từ **be**, dùng **were** cho mọi ngôi, nhất là trong câu cố định **If I were you**: **If I were you, I'd take the job.** Trong lời nói, người Mỹ cũng dùng **was** với I, he, she, it (_If I was you_), nhưng khi viết nên dùng **were**.\n\nMệnh đề chính **phải** có would hoặc could: _If I had time, I help you_ là sai.",
      examples: [
        { en: 'If I had more money, I would buy a car.', vi: 'Nếu tôi có nhiều tiền hơn, tôi sẽ mua một chiếc xe.' },
        {
          en: "If I were you, I'd take the job.",
          vi: 'Nếu tôi là bạn, tôi sẽ nhận công việc đó.',
          note: '"If I were you" là câu cố định để khuyên ai đó.',
        },
        {
          en: 'If we lived near the beach, we could swim every day.',
          vi: 'Nếu chúng tôi sống gần biển, chúng tôi có thể bơi mỗi ngày.',
        },
      ],
    },
    {
      heading: 'Mệnh đề if đứng đầu hay cuối câu; unless',
      text: "Mệnh đề if có thể đứng **đầu** hoặc **cuối** câu.\n\n- Đứng **đầu** câu: có **dấu phẩy** giữa hai mệnh đề. **If you need help, ask me.**\n- Đứng **cuối** câu: **không** có dấu phẩy. **Ask me if you need help.**\n\n**Unless** nghĩa là **if not** (trừ khi, nếu không): **You'll miss the train unless you hurry.** = **You'll miss the train if you don't hurry.** Mệnh đề sau unless ở dạng **khẳng định**; _unless you don't hurry_ là sai vì thành hai lần phủ định.\n\nCác cách nói **provided that**, **as long as**, **in case** sẽ học ở bài khác.",
      examples: [
        {
          en: 'If you need help, ask me.',
          vi: 'Nếu bạn cần giúp, cứ hỏi tôi.',
          note: 'Mệnh đề if đứng đầu: có dấu phẩy.',
        },
        { en: 'Ask me if you need help.', vi: 'Cứ hỏi tôi nếu bạn cần giúp.', note: 'Mệnh đề if đứng sau: không có dấu phẩy.' },
        {
          en: "You'll miss the train unless you hurry.",
          vi: 'Bạn sẽ lỡ chuyến tàu nếu không nhanh lên.',
          note: 'unless = if not.',
        },
      ],
    },
    {
      heading: 'Chọn loại 1 hay loại 2?',
      text: "Chọn theo **mức độ chắc chắn trong đầu người nói**, không theo một sự thật khách quan.\n\n- **Loại 1**: người nói thấy việc đó **có thể xảy ra**. **If I win the lottery, I'll buy a house.** (tôi có chơi và có thể trúng)\n- **Loại 2**: người nói thấy việc đó **khó xảy ra** hoặc chỉ tưởng tượng. **If I won the lottery, I would buy a house.** (tôi không mong trúng, nói cho vui)\n\nCùng một việc, đổi loại là đổi thái độ của người nói. Đừng dùng loại 2 cho kế hoạch có thật: nếu mai bạn thật sự gặp cô ấy, hãy nói **If I see her tomorrow, I'll ask her**, không nói _If I saw her tomorrow, I would ask her_.\n\nCâu điều kiện loại 3 và hỗn hợp (điều đã không xảy ra trong quá khứ) học ở bài sau; đảo ngữ trong câu điều kiện (**Should you need help, …**) học ở bài Đảo ngữ.",
      table: {
        columns: ['Loại', 'Mệnh đề if', 'Mệnh đề chính', 'Dùng khi'],
        rows: [
          ['Loại 0', 'hiện tại đơn', 'hiện tại đơn', 'điều luôn đúng'],
          ['Loại 1', 'hiện tại đơn', 'will, can, may + động từ; hoặc câu mệnh lệnh', 'tương lai có thật, có khả năng xảy ra'],
          ['Loại 2', 'quá khứ đơn (were cho mọi ngôi)', 'would, could + động từ', 'tưởng tượng hoặc khó xảy ra'],
        ],
      },
      examples: [
        {
          en: "If I win the lottery, I'll buy a house.",
          vi: 'Nếu tôi trúng xổ số, tôi sẽ mua một căn nhà.',
          note: 'Loại 1: tôi có chơi và có thể trúng.',
        },
        {
          en: 'If I won the lottery, I would buy a house.',
          vi: 'Nếu tôi trúng xổ số, tôi sẽ mua một căn nhà.',
          note: 'Loại 2: tôi không mong trúng, chỉ tưởng tượng.',
        },
        { en: "If I see her tomorrow, I'll ask her.", vi: 'Nếu mai tôi gặp cô ấy, tôi sẽ hỏi.', note: 'Việc có thật nên dùng loại 1.' },
      ],
    },
  ],
  examples: [
    {
      en: 'If you press this button, the machine stops.',
      vi: 'Nếu bạn bấm nút này, máy dừng lại.',
      note: 'Loại 0: điều luôn đúng.',
    },
    { en: 'If you mix blue and yellow, you get green.', vi: 'Nếu bạn trộn xanh dương với vàng, bạn được màu xanh lá.' },
    {
      en: "If it rains tomorrow, we'll stay home.",
      vi: 'Nếu mai trời mưa, chúng tôi sẽ ở nhà.',
      note: 'Loại 1: mệnh đề if dùng hiện tại đơn, không dùng will.',
    },
    {
      en: 'If you see Anna, tell her to call me.',
      vi: 'Nếu bạn gặp Anna, bảo cô ấy gọi cho tôi.',
      note: 'Mệnh đề chính là câu mệnh lệnh.',
    },
    {
      en: "We'll miss the train unless we hurry.",
      vi: 'Chúng tôi sẽ lỡ chuyến tàu nếu không nhanh lên.',
      note: 'unless = if not.',
    },
    {
      en: 'If I had more time, I would learn the guitar.',
      vi: 'Nếu tôi có nhiều thời gian hơn, tôi sẽ học đàn ghi-ta.',
      note: 'Loại 2: hiện tại tôi không có nhiều thời gian.',
    },
    {
      en: "If I were you, I'd wait a few days.",
      vi: 'Nếu tôi là bạn, tôi sẽ đợi vài ngày.',
      note: 'were dùng cho mọi ngôi trong loại 2.',
    },
    {
      en: 'If I had a car, I could drive you home.',
      vi: 'Nếu tôi có xe hơi, tôi có thể đưa bạn về nhà.',
      note: 'could thay cho would khi nói khả năng.',
    },
    {
      en: "I'll call you if I get home early.",
      vi: 'Tôi sẽ gọi cho bạn nếu tôi về nhà sớm.',
      note: 'Mệnh đề if đứng sau: không có dấu phẩy.',
    },
    { en: 'If I knew her number, I would call her.', vi: 'Nếu tôi biết số của cô ấy, tôi sẽ gọi cho cô ấy.' },
  ],
  mistakes: [
    {
      wrong: 'If it will rain tomorrow, we will stay home.',
      right: 'If it rains tomorrow, we will stay home.',
      why: 'Mệnh đề if không dùng will; dùng hiện tại đơn cho cả việc ở tương lai.',
    },
    {
      wrong: 'If I would have more money, I would buy a car.',
      right: 'If I had more money, I would buy a car.',
      why: 'Mệnh đề if của loại 2 dùng quá khứ đơn, không dùng would.',
    },
    {
      wrong: 'If I am you, I would take the job.',
      right: 'If I were you, I would take the job.',
      why: 'Loại 2 dùng were cho mọi ngôi; "If I were you" là câu cố định. Tiếng Việt nói "nếu tôi là bạn" với "là" ở hiện tại, nên người học hay để nguyên "am".',
    },
    {
      wrong: 'If I had time, I help you.',
      right: 'If I had time, I would help you.',
      why: 'Mệnh đề chính của loại 2 phải có would (hoặc could) + động từ nguyên mẫu.',
    },
    {
      wrong: 'If I had money, I will buy a car.',
      right: 'If I had money, I would buy a car.',
      why: 'Không trộn will với quá khứ đơn; hai mệnh đề phải cùng một loại.',
    },
    {
      wrong: 'Tom is coming to the party tonight. If I saw him, I would tell him.',
      right: 'Tom is coming to the party tonight. If I see him, I will tell him.',
      why: 'Tom sẽ đến bữa tiệc nên việc gặp anh ấy rất có thể xảy ra: dùng loại 1. Loại 2 chỉ dùng cho điều khó xảy ra.',
    },
  ],
  exercises: [
    {
      id: 'choose-form',
      title: 'Choose the right form',
      instruction: 'Chọn đáp án đúng cho chỗ trống hoặc cho câu tiếng Việt.',
      kind: 'choose',
      items: [
        {
          text: 'If you ___ water to a hundred degrees Celsius, it boils.',
          options: ['heat', 'will heat', 'heated'],
          answer: 0,
          explain: 'Loại 0: cả hai mệnh đề dùng hiện tại đơn; không dùng will trong mệnh đề if.',
        },
        {
          text: "If it ___ tomorrow, we'll stay home.",
          options: ['rains', 'will rain', 'rained'],
          answer: 0,
          explain: 'Loại 1: mệnh đề if dùng hiện tại đơn, dù việc đó ở tương lai.',
        },
        {
          text: 'If I ___ more money, I would buy a car.',
          options: ['have', 'had', 'would have'],
          answer: 1,
          explain: 'Loại 2: mệnh đề if dùng quá khứ đơn, không dùng would.',
        },
        {
          text: "If I ___ you, I'd take the job.",
          options: ['am', 'were', 'would be'],
          answer: 1,
          explain: 'Loại 2 dùng were cho mọi ngôi; "If I were you" là câu cố định.',
        },
        {
          text: 'If you see Anna, ___ her to call me.',
          options: ['tell', 'you tell', 'will tell'],
          answer: 0,
          explain: 'Mệnh đề chính có thể là câu mệnh lệnh: động từ nguyên mẫu, không có chủ ngữ.',
        },
        {
          text: 'If I ___ the lottery, I would buy a house.',
          options: ['win', 'won', 'will win'],
          answer: 1,
          explain: 'Có "would" ở mệnh đề chính nên mệnh đề if phải ở quá khứ đơn.',
        },
        {
          text: 'Nếu bạn không nhanh lên, bạn sẽ lỡ chuyến tàu.',
          options: [
            "Unless you hurry, you'll miss the train.",
            "If you hurry, you'll miss the train.",
            "Unless you don't hurry, you'll miss the train.",
          ],
          answer: 0,
          explain: 'unless = if not, theo sau là mệnh đề khẳng định; "unless you don\'t hurry" là hai lần phủ định.',
        },
      ],
    },
    {
      id: 'gap-form',
      title: 'Fill in the gap',
      instruction: 'Điền dạng đúng của động từ vào chỗ trống. Gõ cả trợ động từ nếu cần (ví dụ: will go, had).',
      kind: 'gap',
      items: [
        {
          text: 'If you heat ice, it [melts].',
          cue: '(melt)',
          explain: 'Loại 0: mệnh đề chính cũng dùng hiện tại đơn.',
        },
        {
          text: "If I drink coffee at night, I [can't sleep|cannot sleep].",
          cue: '(can – phủ định)',
          explain: 'Điều luôn đúng với tôi, dùng loại 0; "can\'t sleep" nghĩa là không ngủ được.',
        },
        {
          text: "If it [rains] tomorrow, we'll stay home.",
          cue: '(rain)',
          explain: 'Loại 1: mệnh đề if dùng hiện tại đơn, không dùng will.',
        },
        {
          text: 'If you see Anna, [tell] her to call me.',
          cue: '(tell)',
          explain: 'Mệnh đề chính là câu mệnh lệnh nên dùng động từ nguyên mẫu.',
        },
        {
          text: 'If I [had] more time, I would learn the guitar.',
          cue: '(have)',
          explain: 'Loại 2: mệnh đề if dùng quá khứ đơn.',
        },
        {
          text: "If I [were|was] you, I'd take the job.",
          cue: '(be)',
          explain: 'Loại 2 dùng were cho mọi ngôi; trong lời nói, was cũng được chấp nhận với I.',
        },
        {
          text: 'We will miss the train [unless] we hurry.',
          cue: '(if not)',
          explain: 'unless = if not, theo sau là mệnh đề khẳng định.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về câu điều kiện. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'If it will rain tomorrow, we will stay home.',
          answers: ['If it rains tomorrow, we will stay home.'],
          explain: 'Mệnh đề if không dùng will; dùng hiện tại đơn.',
        },
        {
          wrong: 'If I would have more money, I would buy a car.',
          answers: ['If I had more money, I would buy a car.'],
          explain: 'Mệnh đề if của loại 2 dùng quá khứ đơn, không dùng would.',
        },
        {
          wrong: 'If I am you, I would take the job.',
          answers: ['If I were you, I would take the job.', 'If I was you, I would take the job.'],
          explain: 'Loại 2 dùng were cho mọi ngôi; "If I were you" là câu cố định. Trong lời nói, "If I was you" cũng được chấp nhận.',
        },
        {
          wrong: 'If I had time, I help you.',
          answers: ['If I had time, I would help you.'],
          explain: 'Mệnh đề chính của loại 2 phải có would + động từ nguyên mẫu.',
        },
        {
          wrong: 'If I had enough money, I will buy a car.',
          answers: ['If I had enough money, I would buy a car.', 'If I have enough money, I will buy a car.'],
          explain: 'Không trộn will với quá khứ đơn; sửa một vế để hai mệnh đề cùng một loại.',
        },
        {
          wrong: 'Tom is coming to the party tonight. If I saw him, I would tell him.',
          answers: ['Tom is coming to the party tonight. If I see him, I will tell him.'],
          explain: 'Việc gặp Tom rất có thể xảy ra nên dùng loại 1; loại 2 chỉ dùng cho điều khó xảy ra.',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Transform the sentence',
      instruction: 'Viết lại câu theo gợi ý trong ngoặc.',
      kind: 'transform',
      items: [
        {
          text: 'We will stay home if it rains.',
          cue: 'đưa mệnh đề if lên đầu câu',
          answers: ['If it rains, we will stay home.'],
          explain: 'Mệnh đề if đứng đầu thì có dấu phẩy giữa hai mệnh đề.',
        },
        {
          text: 'You will come to the party if Anna invites you.',
          cue: 'câu hỏi',
          answers: ['Will you come to the party if Anna invites you?'],
          explain: 'Câu hỏi đưa will lên trước chủ ngữ; mệnh đề if giữ nguyên.',
        },
        {
          text: 'If I have more money, I will buy a car.',
          cue: 'loại 2 (không có thật)',
          answers: ['If I had more money, I would buy a car.'],
          explain: 'Loại 2: mệnh đề if dùng quá khứ đơn, mệnh đề chính dùng would + động từ.',
        },
        {
          text: 'If I had a car, I would drive to work.',
          cue: 'she',
          answers: ['If she had a car, she would drive to work.'],
          explain: 'Đổi chủ ngữ sang she thì cả hai mệnh đề đều đổi chủ ngữ; dạng động từ giữ nguyên.',
        },
        {
          text: 'You will miss the train if you do not hurry.',
          cue: 'unless',
          answers: ['You will miss the train unless you hurry.'],
          explain: 'unless = if not: bỏ "do not" và dùng unless với mệnh đề khẳng định.',
        },
        {
          text: 'If I am late, my teacher will be angry.',
          cue: 'loại 2',
          answers: ['If I were late, my teacher would be angry.', 'If I was late, my teacher would be angry.'],
          explain: 'Loại 2: mệnh đề if dùng quá khứ đơn (were cho mọi ngôi), mệnh đề chính dùng would + động từ.',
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
          id: 'always-true',
          task: 'Viết 2–3 câu về những điều luôn đúng với bạn, dùng câu điều kiện loại 0 (If + hiện tại đơn, hiện tại đơn).',
          target: 'zero conditional',
          model: "If I drink coffee at night, I can't sleep. If I get up early, I feel better all day.",
        },
        {
          id: 'real-and-imagined',
          task: 'Viết 2 câu: một kế hoạch có thật cho cuối tuần (loại 1) và một điều bạn tưởng tượng nếu mình có nhiều tiền hơn (loại 2).',
          target: 'first conditional and second conditional',
          model: "If it doesn't rain on Saturday, I'll play soccer with my friends. If I had more money, I would buy a bigger apartment.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Conditionals: if',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals-if',
    },
    {
      label: 'Cambridge Dictionary — Conditionals',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals',
    },
    {
      label: 'Cambridge Dictionary — Conditionals: typical errors',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals-typical-errors',
    },
  ],
  ipa,
}
