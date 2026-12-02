import type { GrammarTopic } from '../types'
import { ipa } from './advanced-linking.ipa'

export const advancedLinking: GrammarTopic = {
  id: 'advanced-linking',
  summary:
    'Despite / in spite of + danh từ hoặc V-ing để nói sự trái ngược; whereas để đối chiếu hai ý; unless = if not; provided (that) / as long as = với điều kiện là.',
  theory: [
    {
      heading: 'Despite và in spite of: + danh từ hoặc V-ing',
      text: '**Despite** và **in spite of** cùng nghĩa với **although** (mặc dù), nhưng là **giới từ**, nên theo sau là **danh từ, đại từ hoặc V-ing**, không phải một mệnh đề.\n\n- **Despite the rain, we went out.** = Although it rained, we went out.\n- **In spite of being tired, she finished the work.**\n\n**Despite** không đi với **of**: không nói _despite of_. **Despite** trang trọng hơn **in spite of** một chút.\n\nMuốn dùng cả một mệnh đề, thêm **the fact that**: **Despite the fact that it rained, we went out.** Hoặc dùng **although**.',
      table: {
        columns: ['Từ nối', 'Theo sau', 'Ví dụ'],
        rows: [
          ['although', 'mệnh đề', 'Although it rained, we went out.'],
          ['despite', 'danh từ / V-ing', 'Despite the rain, we went out.'],
          ['in spite of', 'danh từ / V-ing', 'In spite of the rain, we went out.'],
          ['despite the fact that', 'mệnh đề', 'Despite the fact that it rained, we went out.'],
        ],
      },
      examples: [
        { en: 'Despite the rain, we went out.', vi: 'Mặc dù trời mưa, chúng tôi vẫn ra ngoài.' },
        {
          en: 'In spite of being tired, she finished the work.',
          vi: 'Mặc dù mệt, cô ấy vẫn làm xong việc.',
          note: '"In spite of" + V-ing.',
        },
        {
          en: 'Despite the fact that it was late, he called me.',
          vi: 'Mặc dù đã muộn, anh ấy vẫn gọi cho tôi.',
          note: 'Muốn dùng mệnh đề: despite the fact that.',
        },
      ],
    },
    {
      heading: 'Whereas: đối chiếu hai ý',
      text: '**Whereas** (trong khi, còn) dùng để **so sánh, đối chiếu** hai sự việc khác nhau, thường trong văn viết. Theo sau là một **mệnh đề**.\n\n**My brother loves sports, whereas I prefer reading.**\n**Whereas the north is cold in winter, the south stays warm.**\n\n**While** cũng dùng được với nghĩa này và phổ biến hơn khi nói: **My brother loves sports, while I prefer reading.**\n\nKhác với **although**: **whereas** chỉ đặt hai ý **cạnh nhau để thấy khác biệt**, không mang nghĩa "bất ngờ, trái với mong đợi".',
      examples: [
        { en: 'My brother loves sports, whereas I prefer reading.', vi: 'Anh tôi mê thể thao, còn tôi thích đọc sách hơn.' },
        {
          en: 'Whereas the north is cold in winter, the south stays warm.',
          vi: 'Trong khi miền Bắc lạnh vào mùa đông thì miền Nam vẫn ấm.',
        },
        {
          en: 'Some people like the city, while others prefer the country.',
          vi: 'Có người thích thành phố, còn có người thích nông thôn hơn.',
        },
      ],
    },
    {
      heading: 'Unless = if … not',
      text: "**Unless** nghĩa là **if … not** (trừ khi, nếu không): **You will be late unless you hurry.** = You will be late if you don't hurry.\n\nVì **unless** đã có nghĩa phủ định, động từ theo sau thường ở **khẳng định**: không nói _unless you don't hurry_ khi muốn nói \"nếu bạn không nhanh\".\n\nGiống **if**, vế **unless** nói về tương lai dùng **hiện tại đơn**, không dùng will: **I won't go unless you come with me.** (không phải _unless you will come_).\n\nKhông dùng **unless** và **if** cùng nhau.",
      examples: [
        { en: 'You will be late unless you hurry.', vi: 'Bạn sẽ muộn nếu không nhanh lên.' },
        {
          en: "I won't go unless you come with me.",
          vi: 'Tôi sẽ không đi trừ khi bạn đi cùng tôi.',
          note: 'Vế "unless" dùng hiện tại đơn.',
        },
        { en: "Unless it rains, we'll eat outside.", vi: 'Trừ khi trời mưa, chúng ta sẽ ăn ngoài trời.' },
      ],
    },
    {
      heading: 'Provided (that), providing (that), as long as',
      text: "Ba cụm này nghĩa là **với điều kiện là, miễn là**, nhấn mạnh điều kiện **phải** xảy ra thì việc kia mới xảy ra.\n\n- **provided (that)**: trang trọng hơn, hay gặp trong văn viết: **You can borrow my car provided that you drive carefully.**\n- **providing (that)**: tương tự, hay dùng hơn khi nói.\n- **as long as**: thân mật, rất phổ biến: **You can stay as long as you're quiet.**\n\nGiống **if**, sau các cụm này dùng **hiện tại đơn** cho tương lai: **I'll help you as long as you help me.** (không phải _as long as you will help_).\n\nVới điều kiện trái với thực tế (loại 2), có thể dùng quá khứ: **I would lend him the money provided that he paid me back.** Bài này tập trung vào điều kiện có thật.",
      examples: [
        {
          en: 'You can borrow my car provided that you drive carefully.',
          vi: 'Bạn có thể mượn xe tôi với điều kiện là lái cẩn thận.',
        },
        { en: "You can stay as long as you're quiet.", vi: 'Bạn có thể ở lại miễn là giữ yên lặng.' },
        { en: "I'll help you as long as you help me.", vi: 'Tôi sẽ giúp bạn miễn là bạn giúp tôi.' },
      ],
    },
  ],
  examples: [
    { en: 'Despite the rain, we went out.', vi: 'Mặc dù trời mưa, chúng tôi vẫn ra ngoài.' },
    { en: 'In spite of being tired, she finished the work.', vi: 'Mặc dù mệt, cô ấy vẫn làm xong việc.' },
    { en: 'Despite the fact that it was late, he called me.', vi: 'Mặc dù đã muộn, anh ấy vẫn gọi cho tôi.' },
    { en: 'He passed the exam despite not studying much.', vi: 'Anh ấy đỗ kỳ thi dù không học nhiều.' },
    { en: 'My brother loves sports, whereas I prefer reading.', vi: 'Anh tôi mê thể thao, còn tôi thích đọc sách hơn.' },
    { en: 'You will be late unless you hurry.', vi: 'Bạn sẽ muộn nếu không nhanh lên.' },
    { en: "I won't go unless you come with me.", vi: 'Tôi sẽ không đi trừ khi bạn đi cùng tôi.' },
    {
      en: 'You can borrow my car provided that you drive carefully.',
      vi: 'Bạn có thể mượn xe tôi với điều kiện là lái cẩn thận.',
    },
    { en: "You can stay as long as you're quiet.", vi: 'Bạn có thể ở lại miễn là giữ yên lặng.' },
    { en: "I'll help you as long as you help me.", vi: 'Tôi sẽ giúp bạn miễn là bạn giúp tôi.' },
  ],
  mistakes: [
    {
      wrong: 'Despite it rained, we went out.',
      right: 'Despite the rain, we went out.',
      why: '"Despite" là giới từ, theo sau là danh từ hoặc V-ing; muốn dùng mệnh đề thì dùng "although" hoặc "despite the fact that".',
    },
    {
      wrong: 'Despite of the traffic, we arrived on time.',
      right: 'Despite the traffic, we arrived on time.',
      why: '"Despite" không đi với "of"; "in spite of" mới có "of".',
    },
    {
      wrong: "Unless you don't hurry, you'll miss the bus.",
      right: "Unless you hurry, you'll miss the bus.",
      why: '"Unless" đã có nghĩa "if not"; thêm "don\'t" thành phủ định hai lần.',
    },
    {
      wrong: "I won't come unless you will invite me.",
      right: "I won't come unless you invite me.",
      why: 'Vế "unless" nói về tương lai dùng hiện tại đơn.',
    },
    {
      wrong: 'You can go out as long as you will finish your homework first.',
      right: 'You can go out as long as you finish your homework first.',
      why: 'Sau "as long as" dùng hiện tại đơn cho tương lai.',
    },
    {
      wrong: 'In spite of she was sick, she went to work.',
      right: 'In spite of being sick, she went to work.',
      why: '"In spite of" + V-ing hoặc danh từ, không + mệnh đề.',
    },
  ],
  exercises: [
    {
      id: 'choose-linker',
      title: 'Choose the right word',
      instruction: 'Chọn từ nối đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: '___ the cold weather, they went swimming.',
          options: ['Although', 'Despite', 'Unless'],
          answer: 1,
          explain: 'Theo sau là danh từ "the cold weather": despite.',
        },
        {
          text: '___ it was cold, they went swimming.',
          options: ['Although', 'Despite', 'In spite of'],
          answer: 0,
          explain: 'Theo sau là mệnh đề "it was cold": although.',
        },
        {
          text: 'She is very quiet, ___ her sister talks all the time.',
          options: ['unless', 'whereas', 'despite'],
          answer: 1,
          explain: 'Đối chiếu hai người khác nhau: whereas.',
        },
        {
          text: "We'll miss the train ___ we leave now.",
          options: ['unless', 'if', 'provided'],
          answer: 0,
          explain: 'Nếu không đi ngay thì lỡ tàu: unless (= if not).',
        },
        {
          text: 'You can use my laptop ___ you are careful with it.',
          options: ['unless', 'as long as', 'despite'],
          answer: 1,
          explain: 'Miễn là bạn cẩn thận: as long as.',
        },
        {
          text: 'In spite of ___ hard, he failed the test.',
          options: ['he studied', 'studying', 'study'],
          answer: 1,
          explain: '"In spite of" + V-ing.',
        },
        {
          text: "I'll lend you the money provided that you ___ me back next week.",
          options: ['will pay', 'pay', 'paid'],
          answer: 1,
          explain: 'Điều kiện về tương lai sau "provided that": hiện tại đơn "pay".',
        },
        {
          text: 'Mặc dù có bản đồ, chúng tôi vẫn bị lạc.',
          options: ['Despite having a map, we got lost.', 'Despite we had a map, we got lost.', 'Despite of having a map, we got lost.'],
          answer: 0,
          explain: 'Despite + V-ing, không có "of".',
        },
      ],
    },
    {
      id: 'gap-linker',
      title: 'Complete the sentence',
      instruction: 'Điền despite, in spite of, whereas, unless, provided hoặc as long as.',
      kind: 'gap',
      items: [
        {
          text: '[Despite|In spite of] the noise, the baby slept well.',
          explain: 'Theo sau là danh từ nên dùng despite hoặc in spite of (không có "of" sau despite).',
        },
        {
          text: 'She went to work [in spite of|despite] her headache.',
          explain: 'Theo sau là danh từ: in spite of hoặc despite.',
        },
        {
          text: 'Tom likes coffee, [whereas|while] his wife only drinks tea.',
          explain: 'Đối chiếu hai người: whereas.',
        },
        {
          text: "Don't call me [unless] it's very important.",
          explain: 'Trừ khi rất quan trọng: unless.',
        },
        {
          text: 'You can come with us [as long as|provided|providing] you are ready by seven.',
          explain: 'Miễn là bạn sẵn sàng: as long as.',
        },
        {
          text: 'We will go to the beach [unless] it rains.',
          explain: 'Nếu trời không mưa: unless.',
        },
        {
          text: '[Despite|In spite of] feeling sick, he played the whole game.',
          explain: 'Theo sau là V-ing: despite (hoặc in spite of).',
        },
        {
          text: 'Prices are high in the city, [whereas|while] the country is much cheaper.',
          explain: 'Đối chiếu hai nơi: whereas.',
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
          wrong: 'Despite of the rain, the match continued.',
          answers: ['Despite the rain, the match continued.', 'In spite of the rain, the match continued.'],
          explain: 'Bỏ "of" sau "despite", hoặc dùng "in spite of".',
        },
        {
          wrong: 'Despite he was tired, he kept working.',
          answers: [
            'Although he was tired, he kept working.',
            'Despite being tired, he kept working.',
            'Despite the fact that he was tired, he kept working.',
          ],
          explain: 'Mệnh đề đi với "although"; "despite" + V-ing.',
        },
        {
          wrong: "Unless you don't study, you won't pass.",
          answers: ["Unless you study, you won't pass.", "If you don't study, you won't pass."],
          explain: '"Unless" đã là phủ định; bỏ "don\'t", hoặc dùng "If you don\'t".',
        },
        {
          wrong: "I won't tell her unless you will ask me to.",
          answers: ["I won't tell her unless you ask me to."],
          explain: 'Vế "unless" dùng hiện tại đơn.',
        },
        {
          wrong: 'You can watch TV as long as you will do your homework first.',
          answers: ['You can watch TV as long as you do your homework first.'],
          explain: 'Sau "as long as" dùng hiện tại đơn.',
        },
        {
          wrong: 'In spite of it was expensive, we bought it.',
          answers: [
            'Although it was expensive, we bought it.',
            'In spite of the fact that it was expensive, we bought it.',
            'Despite the fact that it was expensive, we bought it.',
          ],
          explain: 'Mệnh đề đi với "although" hoặc "in spite of the fact that".',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu với từ trong gợi ý, giữ nguyên nghĩa.',
      kind: 'transform',
      items: [
        {
          text: 'Although it was raining, we played soccer.',
          cue: 'Despite …',
          answers: ['Despite the rain, we played soccer.', 'Despite the fact that it was raining, we played soccer.'],
          explain: 'Despite + danh từ "the rain".',
        },
        {
          text: 'Although she was nervous, she gave a great speech.',
          cue: 'In spite of …',
          answers: ['In spite of being nervous, she gave a great speech.', 'In spite of her nerves, she gave a great speech.'],
          explain: 'In spite of + V-ing: being nervous.',
        },
        {
          text: "If you don't leave now, you'll be late.",
          cue: 'Unless …',
          answers: ["Unless you leave now, you'll be late."],
          explain: 'Unless + khẳng định.',
        },
        {
          text: 'You can use the kitchen, but you must clean it after.',
          cue: '… as long as …',
          answers: ['You can use the kitchen as long as you clean it after.'],
          explain: 'as long as + hiện tại đơn.',
        },
        {
          text: 'My sister is tall. I am short.',
          cue: '… whereas …',
          answers: ['My sister is tall, whereas I am short.', "My sister is tall, whereas I'm short."],
          explain: 'Đối chiếu hai người: whereas.',
        },
        {
          text: 'We will go camping if the weather is good.',
          cue: '… provided that …',
          answers: ['We will go camping provided that the weather is good.'],
          explain: 'provided that + hiện tại đơn.',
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
          id: 'despite-whereas',
          task: 'Viết 3 câu về bạn và một người trong gia đình: một câu với despite / in spite of, một câu với whereas.',
          target: 'despite / in spite of + noun or -ing and whereas for contrast',
          model:
            'Despite the long hours, my father loves his job. I like getting up early, whereas my brother sleeps until noon. In spite of being busy, we always eat dinner together.',
        },
        {
          id: 'house-rules',
          task: 'Viết 3 quy tắc cho khách ở nhà bạn, dùng unless, provided that và as long as.',
          target: 'unless, provided that and as long as for conditions',
          model:
            "You can use the kitchen as long as you clean up after. Guests can stay late provided that they are quiet. Please don't smoke inside unless you open the window.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — In spite of and despite',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/in-spite-of-and-despite',
    },
    {
      label: 'Cambridge Dictionary — Conjunctions: contrasting',
      url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/conjunctions-contrasting',
    },
    {
      label: 'Cambridge Dictionary — Conditionals: other expressions (unless, should, as long as)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals-other-expressions-unless-should-as-long-as',
    },
  ],
  ipa,
}
