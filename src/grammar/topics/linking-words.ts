import type { GrammarTopic } from '../types'
import { ipa } from './linking-words.ipa'

export const linkingWords: GrammarTopic = {
  id: 'linking-words',
  summary:
    'Từ nối and, but, or, so, because, although nối hai mệnh đề; tiếng Anh chỉ dùng một từ nối cho một cặp nguyên nhân – kết quả, không dùng "vì … nên" hay "mặc dù … nhưng" như tiếng Việt.',
  theory: [
    {
      heading: 'and, but, or: thêm ý, đối ý, chọn',
      text: 'Ba từ nối (linking words) đơn giản nhất nối hai **mệnh đề (clause)** hoặc hai từ cùng loại:\n\n- **and** = và, thêm một ý cùng chiều: **I called my sister and we talked for an hour.**\n- **but** = nhưng, nêu ý ngược lại: **I wanted to go out, but it was raining.**\n- **or** = hoặc, nêu một sự lựa chọn: **You can take the bus or walk to work.**\n\nTrước **but** nối hai mệnh đề dài, tiếng Anh Mỹ thường đặt **dấu phẩy**. Trước **and** và **or** thì thường không cần dấu phẩy.\n\nKhác tiếng Việt: khi hai vế có **hai chủ ngữ khác nhau**, tiếng Anh phải viết cả hai: **My brother cooks dinner and I wash the dishes.** Khi hai vế **cùng chủ ngữ**, có thể dùng chung một chủ ngữ: **I opened the window and turned on the fan.**',
      table: {
        columns: ['Từ nối', 'Nghĩa', 'Nối hai mệnh đề', 'Ví dụ'],
        rows: [
          ['and', 'và, thêm ý', 'hai ý cùng chiều', 'I called my sister and we talked.'],
          ['but', 'nhưng, đối ý', 'hai ý ngược nhau', 'I wanted to go out, but it was raining.'],
          ['or', 'hoặc, chọn một', 'hai khả năng', 'You can take the bus or walk.'],
        ],
      },
      examples: [
        {
          en: 'I bought some bread and made a sandwich.',
          vi: 'Tôi mua ít bánh mì và làm một cái bánh kẹp.',
          note: 'Hai vế cùng chủ ngữ "I", nên chỉ viết một lần.',
        },
        { en: 'I wanted to go out, but it was raining.', vi: 'Tôi muốn ra ngoài, nhưng trời đang mưa.' },
        { en: 'You can take the bus or walk to work.', vi: 'Bạn có thể đi xe buýt hoặc đi bộ đến chỗ làm.' },
      ],
    },
    {
      heading: 'so và because: kết quả và nguyên nhân',
      text: '**So** và **because** nối nguyên nhân với kết quả, nhưng đi **ngược chiều nhau**:\n\n- **Nguyên nhân + so + kết quả**: **It was late, so I went home.**\n- **Kết quả + because + nguyên nhân**: **I went home because it was late.**\n\nTrước **so** nối hai mệnh đề thường có **dấu phẩy**. Trước **because** đứng giữa câu thì **không** có dấu phẩy.\n\n**Because** cũng có thể đứng đầu câu, nhưng khi đó **mệnh đề chính phải theo sau trong cùng một câu**: **Because it was late, I went home.** Trong văn viết, không viết **Because it was late.** thành một câu riêng.\n\nSau **so** phải có **chủ ngữ**: **It was late, so I went home.** (không phải _so went home_).\n\nMột dòng cho từ gần giống: **so** đứng trước tính từ (**so tired**) chỉ mức độ, không phải từ nối — bài riêng.',
      table: {
        columns: ['Từ nối', 'Vị trí', 'Mệnh đề theo sau', 'Ví dụ'],
        rows: [
          ['so', 'sau dấu phẩy, giữa hai mệnh đề', 'kết quả', 'It was late, so I went home.'],
          ['because', 'giữa hai mệnh đề', 'nguyên nhân', 'I went home because it was late.'],
          ['because', 'đầu câu, sau đó có dấu phẩy', 'nguyên nhân', 'Because it was late, I went home.'],
        ],
      },
      examples: [
        { en: 'It was late, so I went home.', vi: 'Đã muộn, nên tôi về nhà.' },
        { en: 'I went home because it was late.', vi: 'Tôi về nhà vì đã muộn.', note: 'Kết quả trước, nguyên nhân sau "because".' },
        { en: 'Because it was late, I went home.', vi: 'Vì đã muộn nên tôi về nhà.', note: 'Mệnh đề chính theo sau trong cùng một câu.' },
      ],
    },
    {
      heading: 'because + mệnh đề, because of + danh từ',
      text: '**Because** đi với một **mệnh đề**: có chủ ngữ và động từ chia. **Because of** đi với một **danh từ, đại từ hoặc V-ing**, không có mệnh đề.\n\n- **We stayed home because it rained.**\n- **We stayed home because of the rain.**\n- **He was late because of the traffic.**\n\nVì vậy _because of it rained_ là sai. Muốn giữ **because of** thì phải đổi mệnh đề thành danh từ (**because of the rain**); muốn giữ mệnh đề thì dùng **because** (**because it rained**).',
      table: {
        columns: ['Cấu trúc', 'Theo sau', 'Ví dụ'],
        rows: [
          ['because', 'mệnh đề (chủ ngữ + động từ)', 'We stayed home because it rained.'],
          ['because of', 'danh từ, đại từ hoặc V-ing', 'We stayed home because of the rain.'],
        ],
      },
      examples: [
        { en: 'We stayed home because it rained.', vi: 'Chúng tôi ở nhà vì trời mưa.' },
        {
          en: 'We stayed home because of the rain.',
          vi: 'Chúng tôi ở nhà vì trời mưa.',
          note: '"Because of" + danh từ "the rain", không có mệnh đề.',
        },
        { en: 'He was late because of the traffic.', vi: 'Anh ấy đến muộn vì tắc đường.' },
      ],
    },
    {
      heading: 'although, though, even though: đối lập bất ngờ',
      text: '**Although**, **though** và **even though** đều mở đầu một **mệnh đề đối lập bất ngờ** (unexpected contrast): một điều đúng, nhưng điều kia lại xảy ra theo hướng ngược với điều ta tưởng.\n\n- **Although the movie was long, we enjoyed it.**\n- **We enjoyed the movie although it was long.**\n- **Even though** mạnh hơn **although**, nhấn mạnh sự bất ngờ: **Even though it was cold, we went out.**\n- **Though** nghĩa giống **although**, thân mật hơn và hay dùng trong lời nói.\n\nKhi mệnh đề **although** đứng **đầu câu**, sau nó có **dấu phẩy**. Khi nó đứng sau mệnh đề chính, thường **không** có dấu phẩy.\n\n**Không dùng although … but trong cùng một câu.** Chỉ chọn một từ nối: **Although it rained, we went out.** hoặc **It rained, but we went out.**\n\nMột dòng cho các từ khác: **however**, **therefore**, **in addition** nối hai câu (bài sau); **despite / in spite of** + danh từ cũng ở bài sau.',
      table: {
        columns: ['Từ nối', 'Theo sau', 'Sắc thái', 'Ví dụ'],
        rows: [
          ['although', 'mệnh đề', 'đối lập bất ngờ, trung tính', 'Although it rained, we went out.'],
          ['though', 'mệnh đề', 'như although, thân mật hơn', 'Though it rained, we went out.'],
          ['even though', 'mệnh đề', 'mạnh hơn, nhấn mạnh bất ngờ', 'Even though it rained, we went out.'],
        ],
      },
      examples: [
        { en: 'Although the movie was long, we enjoyed it.', vi: 'Mặc dù phim dài, chúng tôi vẫn thấy hay.' },
        { en: 'We enjoyed the movie although it was long.', vi: 'Chúng tôi vẫn thấy phim hay dù nó dài.' },
        {
          en: 'Even though it was cold, we went out.',
          vi: 'Dù trời lạnh, chúng tôi vẫn ra ngoài.',
          note: '"Even though" mạnh hơn "although".',
        },
      ],
    },
  ],
  examples: [
    { en: 'I called my sister and we talked for an hour.', vi: 'Tôi gọi cho chị gái và chúng tôi nói chuyện một tiếng.' },
    {
      en: 'I wanted to go out, but it was raining.',
      vi: 'Tôi muốn ra ngoài, nhưng trời đang mưa.',
      note: 'Trước "but" nối hai mệnh đề có dấu phẩy.',
    },
    { en: 'You can take the bus or walk to work.', vi: 'Bạn có thể đi xe buýt hoặc đi bộ đến chỗ làm.' },
    {
      en: 'It was late, so I went home.',
      vi: 'Đã muộn, nên tôi về nhà.',
      note: 'Nguyên nhân trước, kết quả sau "so"; có dấu phẩy trước "so".',
    },
    {
      en: 'I went home because it was late.',
      vi: 'Tôi về nhà vì đã muộn.',
      note: 'Kết quả trước, nguyên nhân sau "because"; không có dấu phẩy.',
    },
    {
      en: 'We stayed home because of the rain.',
      vi: 'Chúng tôi ở nhà vì trời mưa.',
      note: '"Because of" + danh từ "the rain", không phải mệnh đề.',
    },
    {
      en: 'Although the movie was long, we enjoyed it.',
      vi: 'Mặc dù phim dài, chúng tôi vẫn thấy hay.',
      note: 'Mệnh đề "although" đứng đầu câu, sau nó có dấu phẩy.',
    },
    {
      en: 'We enjoyed the movie even though it was long.',
      vi: 'Chúng tôi vẫn thấy phim hay dù nó dài.',
      note: '"Even though" mạnh hơn "although".',
    },
    { en: 'He studied hard, so he passed the test.', vi: 'Anh ấy học chăm, nên anh ấy đã đỗ bài kiểm tra.' },
    { en: "She doesn't eat meat, but she eats fish.", vi: 'Cô ấy không ăn thịt, nhưng cô ấy ăn cá.' },
  ],
  mistakes: [
    {
      wrong: 'Although it rained, but we went out.',
      right: 'Although it rained, we went out.',
      why: 'Tiếng Việt nói "mặc dù … nhưng"; tiếng Anh chỉ dùng một từ nối. Bỏ "but" hoặc bỏ "although".',
    },
    {
      wrong: 'Because I was tired, so I went to bed.',
      right: 'Because I was tired, I went to bed.',
      why: 'Tiếng Việt nói "vì … nên"; tiếng Anh chỉ dùng một từ nối. Bỏ "so" hoặc bỏ "because".',
    },
    {
      wrong: 'We stayed home because of it rained.',
      right: 'We stayed home because it rained.',
      why: '"Because of" đi với danh từ; trước một mệnh đề phải dùng "because".',
    },
    {
      wrong: 'Because I was tired.',
      right: 'Because I was tired, I went to bed.',
      why: 'Mệnh đề "because" không đứng một mình trong văn viết; cần mệnh đề chính trong cùng một câu.',
    },
    {
      wrong: 'It was late, so went home.',
      right: 'It was late, so I went home.',
      why: 'Sau "so" phải có chủ ngữ; tiếng Việt có thể bỏ ("nên về nhà"), tiếng Anh thì không.',
    },
    {
      wrong: 'Even although the movie was long, we enjoyed it.',
      right: 'Even though the movie was long, we enjoyed it.',
      why: 'Không có "even although"; dùng "even though" (mạnh hơn) hoặc "although".',
    },
  ],
  exercises: [
    {
      id: 'choose-connector',
      title: 'Choose the right connector',
      instruction: 'Chọn từ nối hoặc câu tiếng Anh đúng.',
      kind: 'choose',
      items: [
        {
          text: 'It was late, ___ I went home.',
          options: ['so', 'because', 'although'],
          answer: 0,
          explain: '"So" đứng sau dấu phẩy, nối nguyên nhân (it was late) với kết quả (I went home).',
        },
        {
          text: 'I went home ___ it was late.',
          options: ['because', 'so', 'but'],
          answer: 0,
          explain: 'Kết quả đứng trước, nguyên nhân sau "because"; không có dấu phẩy.',
        },
        {
          text: '___ the test was hard, she passed it.',
          options: ['Although', 'Because', 'So'],
          answer: 0,
          explain: 'Đây là đối lập bất ngờ: bài kiểm tra khó mà cô ấy vẫn đỗ. "Although" + mệnh đề, sau đó có dấu phẩy.',
        },
        {
          text: 'We stayed home ___ the rain.',
          options: ['because of', 'because', 'although'],
          answer: 0,
          explain: '"The rain" là danh từ, nên dùng "because of". "Because" và "although" phải đi với mệnh đề.',
        },
        {
          text: 'She was tired, ___ she went to bed.',
          options: ['so', 'because', 'but'],
          answer: 0,
          explain: 'Nguyên nhân (tired) đứng trước, kết quả (went to bed) sau "so".',
        },
        {
          text: "I like tea, ___ I don't like coffee.",
          options: ['but', 'so', 'because'],
          answer: 0,
          explain: 'Hai ý ngược nhau, dùng "but"; trước "but" nối hai mệnh đề có dấu phẩy.',
        },
        {
          text: 'Bạn muốn trà hay cà phê?',
          options: ['Do you want tea or coffee?', 'Do you want tea and coffee?', 'Do you want tea but coffee?'],
          answer: 0,
          explain: '"Hay" là lựa chọn, nên dùng "or"; "and" là thêm cả hai, "but" là đối lập.',
        },
        {
          text: 'Mặc dù trời mưa, chúng tôi vẫn ra ngoài.',
          options: ['Although it rained, we went out.', 'Although it rained, but we went out.', 'Because it rained, so we went out.'],
          answer: 0,
          explain: 'Chỉ dùng một từ nối: "although" hoặc "but", không dùng cả hai.',
        },
      ],
    },
    {
      id: 'gap-connector',
      title: 'Complete the sentence',
      instruction: 'Điền từ nối vào chỗ trống.',
      kind: 'gap',
      items: [
        { text: 'I was hungry, [so] I made a sandwich.', cue: '(result)', explain: 'Nguyên nhân trước, kết quả sau "so"; có dấu phẩy.' },
        {
          text: 'I made a sandwich [because] I was hungry.',
          cue: '(reason)',
          explain: 'Kết quả trước, nguyên nhân sau "because"; không có dấu phẩy.',
        },
        { text: 'We stayed home [because of] the rain.', cue: '(vì + danh từ)', explain: '"The rain" là danh từ, nên dùng "because of".' },
        {
          text: '[Although|Though|Even though] the test was hard, she passed it.',
          cue: '(contrast)',
          explain: 'Mệnh đề đối lập đứng đầu câu, sau nó có dấu phẩy.',
        },
        {
          text: 'She passed the test [although|though|even though] it was hard.',
          cue: '(contrast, after the main clause)',
          explain: 'Mệnh đề đối lập đứng sau; không có dấu phẩy trước "although".',
        },
        {
          text: 'He is tired, [but] he is still working.',
          cue: '(contrast)',
          explain: 'Hai ý ngược nhau, dùng "but"; có dấu phẩy trước "but".',
        },
        { text: 'You can sit here [or] by the window.', cue: '(choice)', explain: '"Or" nêu một sự lựa chọn.' },
        {
          text: 'She opened the window [and] turned on the fan.',
          cue: '(adding)',
          explain: '"And" thêm một hành động cùng chủ ngữ "she".',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về từ nối. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'Although it rained, but we went out.',
          answers: ['Although it rained, we went out.', 'It rained, but we went out.'],
          explain: 'Chỉ giữ một từ nối: bỏ "but" hoặc bỏ "although".',
        },
        {
          wrong: 'Because I was tired, so I went to bed.',
          answers: ['Because I was tired, I went to bed.', 'I was tired, so I went to bed.'],
          explain: 'Chỉ giữ một từ nối: bỏ "so" hoặc bỏ "because".',
        },
        {
          wrong: 'We stayed home because of it rained.',
          answers: ['We stayed home because it rained.', 'We stayed home because of the rain.'],
          explain: '"Because of" + danh từ, "because" + mệnh đề.',
        },
        {
          wrong: 'I went to bed. Because I was tired.',
          answers: ['I went to bed because I was tired.', 'Because I was tired, I went to bed.'],
          explain: 'Mệnh đề "because" phải đi với mệnh đề chính trong cùng một câu.',
        },
        {
          wrong: 'Mary was tired, so went to bed.',
          answers: ['Mary was tired, so she went to bed.'],
          explain: 'Sau "so" phải có chủ ngữ "she".',
        },
        {
          wrong: 'Even although the movie was long, we enjoyed it.',
          answers: ['Even though the movie was long, we enjoyed it.', 'Although the movie was long, we enjoyed it.'],
          explain: 'Dùng "even though" hoặc "although"; không có "even although".',
        },
      ],
    },
    {
      id: 'join-sentences',
      title: 'Join the sentences',
      instruction: 'Nối hai câu thành một, theo gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'It was late. I went home.',
          cue: 'so (bắt đầu bằng "It")',
          answers: ['It was late, so I went home.'],
          explain: 'Nguyên nhân trước, kết quả sau "so"; có dấu phẩy trước "so".',
        },
        {
          text: 'I went home. It was late.',
          cue: 'because (bắt đầu bằng "I")',
          answers: ['I went home because it was late.'],
          explain: 'Kết quả trước, nguyên nhân sau "because"; không có dấu phẩy.',
        },
        {
          text: 'The movie was long. We enjoyed it.',
          cue: 'although (bắt đầu bằng "Although")',
          answers: ['Although the movie was long, we enjoyed it.'],
          explain: 'Mệnh đề "although" đứng đầu câu, sau nó có dấu phẩy.',
        },
        {
          text: 'We stayed home. The rain was heavy.',
          cue: 'because of (bắt đầu bằng "We")',
          answers: ['We stayed home because of the heavy rain.', 'We stayed home because of heavy rain.'],
          explain: '"The rain was heavy" đổi thành danh từ "the heavy rain" sau "because of".',
        },
        {
          text: 'Although it was cold, we went out.',
          cue: 'even though (nhấn mạnh hơn)',
          answers: ['Even though it was cold, we went out.'],
          explain: '"Even though" mạnh hơn "although", nhấn mạnh sự bất ngờ.',
        },
        {
          text: 'Do you want tea? Do you want coffee?',
          cue: 'or (một câu hỏi)',
          answers: ['Do you want tea or coffee?'],
          explain: '"Or" nêu hai lựa chọn trong một câu hỏi.',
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
          id: 'busy-day',
          task: 'Viết 3–4 câu về một ngày bận rộn của bạn. Dùng and, but, so và because, mỗi từ ít nhất một lần, và đặt dấu phẩy trước so.',
          target: 'and, but, so, because joining two clauses',
          model:
            'I got up early because I had a lot of work. I finished two reports, so I was happy. I wanted to go to the gym, but I was too tired. I stayed home and watched a movie.',
        },
        {
          id: 'contrast-opinion',
          task: 'Viết 3–4 câu về một thói quen của bạn. Dùng although hoặc even though ít nhất một lần, và but một lần. Không dùng "although … but" trong cùng một câu.',
          target: 'although / even though + clause; but for contrast',
          model:
            'Although fast food is quick, it is not very healthy. Even though I know it is bad for me, I eat it when I am in a hurry. I like cooking, but I do not have much time on weekdays.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Conjunctions',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/conjunctions',
    },
    {
      label: 'Cambridge Dictionary — Conjunctions: contrasting',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/conjunctions-contrasting',
    },
    {
      label: 'Cambridge Dictionary — Although or though?',
      url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/although-or-though',
    },
  ],
  ipa,
}
