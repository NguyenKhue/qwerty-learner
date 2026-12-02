import type { GrammarTopic } from '../types'
import { ipa } from './both-either-neither.ipa'

export const bothEitherNeither: GrammarTopic = {
  id: 'both-either-neither',
  summary:
    'Both, either, neither nói về hai người hoặc hai vật: both là cả hai, either là một trong hai, neither là không cái nào trong hai.',
  theory: [
    {
      heading: 'Both, either, neither: ba nghĩa khác nhau',
      text: 'Ba từ này chỉ dùng khi nói về **hai** người hoặc hai vật.\n\n- **both** = cả hai: **Both answers are correct.** (hai đáp án đều đúng). Động từ ở số nhiều.\n- **either** = một trong hai, cái nào cũng được: **You can sit in either chair.** Sau **either** là danh từ số ít.\n- **neither** = không cái nào trong hai: **Neither answer is correct.** Sau **neither** là danh từ số ít, và câu đã mang nghĩa phủ định.\n\nNếu có **ba** người hoặc vật trở lên, dùng **all**, **any**, **none** thay cho both, either, neither.',
      table: {
        columns: ['Từ', 'Nghĩa', 'Theo sau', 'Ví dụ'],
        rows: [
          ['both', 'cả hai', 'danh từ số nhiều', 'Both answers are correct.'],
          ['either', 'một trong hai', 'danh từ số ít', 'You can sit in either chair.'],
          ['neither', 'không cái nào trong hai', 'danh từ số ít', 'Neither answer is correct.'],
        ],
      },
      examples: [
        { en: 'Both answers are correct.', vi: 'Cả hai đáp án đều đúng.' },
        { en: 'You can sit in either chair.', vi: 'Bạn ngồi ghế nào trong hai ghế cũng được.' },
        {
          en: 'Neither answer is correct.',
          vi: 'Không đáp án nào trong hai đáp án là đúng.',
          note: '"Neither" đã mang nghĩa phủ định, động từ "is" không thêm "not".',
        },
      ],
    },
    {
      heading: 'Both of, either of, neither of',
      text: 'Trước **the, my, these** hay một đại từ (**us, them**), dùng **of**: **both of my friends**, **either of them**, **neither of us**. Với **both** có thể bỏ **of** trước danh từ: **both my friends**; nhưng trước đại từ thì phải có **of**: **both of them**.\n\n**Both** còn đứng sau chủ ngữ là đại từ, trước động từ thường và sau **be** hay trợ động từ: **We both like coffee.**, **They are both teachers.**, **They have both left.**\n\nSau **neither of** + danh từ số nhiều, văn viết cẩn thận dùng động từ **số ít**: **Neither of them is ready.** Khi nói, người ta cũng hay dùng **are**.',
      examples: [
        { en: 'Both of my friends live in the city.', vi: 'Cả hai người bạn của tôi đều sống ở thành phố.' },
        {
          en: 'We both like coffee.',
          vi: 'Cả hai chúng tôi đều thích cà phê.',
          note: '"Both" đứng sau chủ ngữ, trước động từ thường.',
        },
        {
          en: 'Neither of them is ready.',
          vi: 'Không ai trong hai người họ sẵn sàng.',
          note: 'Văn viết dùng "is"; khi nói cũng hay nghe "are".',
        },
      ],
    },
    {
      heading: 'Both … and, either … or, neither … nor',
      text: 'Ba cặp từ này nối **hai** danh từ, tính từ hoặc động từ:\n\n- **both … and** = cả … và: **Both Anna and Tom are here.** (động từ số nhiều)\n- **either … or** = hoặc … hoặc: **You can have either tea or coffee.**\n- **neither … nor** = không … cũng không: **Neither Anna nor Tom is here.**\n\nSau **either … or** và **neither … nor**, động từ thường hợp với danh từ **gần nó nhất**: **Neither Anna nor her brothers are here.**\n\nGiữ đúng cặp: **neither** đi với **nor**, **either** đi với **or**, **both** đi với **and**. Không nói _neither … or_ hay _both … or_.',
      examples: [
        { en: 'Both Anna and Tom are here.', vi: 'Cả Anna và Tom đều ở đây.' },
        { en: 'You can have either tea or coffee.', vi: 'Bạn có thể uống trà hoặc cà phê.' },
        {
          en: 'Neither Anna nor Tom is here.',
          vi: 'Cả Anna lẫn Tom đều không ở đây.',
          note: '"Neither … nor" đã là phủ định; động từ hợp với "Tom".',
        },
      ],
    },
    {
      heading: 'Câu phủ định: neither, not … either, không dùng both',
      text: "Tiếng Việt nói _cả hai … đều không_, nhưng tiếng Anh **không dùng both trong câu phủ định**. Dùng **neither** (động từ khẳng định) hoặc **not … either**:\n\n- **Neither of them came.** (không nói _Both of them didn't come_)\n- **I don't like either of them.** = Tôi không thích ai trong hai người.\n\n**Neither** đã là phủ định, nên không thêm **not** nữa: _Neither of them didn't come_ là sai.\n\nĐồng ý với một câu phủ định: **I don't like it. — I don't either.** hoặc **Neither do I.** (đảo trợ động từ lên trước chủ ngữ). Khi nói thân mật: **Me neither.** Với câu khẳng định thì dùng **So do I.** / **Me too.** Không nói _I don't like it too_.",
      table: {
        columns: ['Câu gốc', 'Đồng ý', 'Cách thân mật'],
        rows: [
          ["I don't like it.", "I don't either. / Neither do I.", 'Me neither.'],
          ["She can't swim.", "I can't either. / Neither can I.", 'Me neither.'],
          ['I like it.', 'So do I.', 'Me too.'],
        ],
      },
      examples: [
        { en: 'Neither of them came to the party.', vi: 'Không ai trong hai người họ đến bữa tiệc.' },
        { en: "I don't like either of them.", vi: 'Tôi không thích ai trong hai người họ.' },
        {
          en: "I don't eat meat. Neither do I.",
          vi: 'Tôi không ăn thịt. Tôi cũng không.',
          note: '"Neither" + trợ động từ + chủ ngữ.',
        },
      ],
    },
  ],
  examples: [
    { en: 'Both answers are correct.', vi: 'Cả hai đáp án đều đúng.' },
    { en: 'Both of my friends live in the city.', vi: 'Cả hai người bạn của tôi đều sống ở thành phố.' },
    { en: 'They are both teachers.', vi: 'Cả hai người họ đều là giáo viên.' },
    { en: 'You can sit in either chair.', vi: 'Bạn ngồi ghế nào trong hai ghế cũng được.' },
    { en: 'Is either of your parents at home?', vi: 'Bố hoặc mẹ bạn có ai ở nhà không?' },
    { en: 'Neither answer is correct.', vi: 'Không đáp án nào trong hai đáp án là đúng.' },
    { en: 'Neither of them came to the party.', vi: 'Không ai trong hai người họ đến bữa tiệc.' },
    { en: 'You can have either tea or coffee.', vi: 'Bạn có thể uống trà hoặc cà phê.' },
    { en: 'Neither Anna nor Tom is here.', vi: 'Cả Anna lẫn Tom đều không ở đây.' },
    {
      en: "She doesn't like fish, and I don't either.",
      vi: 'Cô ấy không thích cá, và tôi cũng không.',
      note: 'Câu phủ định dùng "either" ở cuối, không dùng "too".',
    },
  ],
  mistakes: [
    {
      wrong: "Both of them didn't come.",
      right: 'Neither of them came.',
      why: 'Tiếng Việt nói "cả hai đều không", nhưng tiếng Anh không dùng "both" với động từ phủ định; dùng "neither".',
    },
    {
      wrong: "Neither of them didn't come.",
      right: 'Neither of them came.',
      why: '"Neither" đã là phủ định; thêm "didn\'t" thành hai lần phủ định.',
    },
    {
      wrong: "I don't like it too.",
      right: "I don't like it either.",
      why: 'Trong câu phủ định, "cũng" là "either"; "too" chỉ dùng cho câu khẳng định.',
    },
    {
      wrong: 'Neither Anna or Tom is here.',
      right: 'Neither Anna nor Tom is here.',
      why: '"Neither" đi với "nor"; "either" mới đi với "or".',
    },
    {
      wrong: 'You can take either of the bus.',
      right: 'You can take either of the buses.',
      why: 'Sau "either of the" là danh từ số nhiều; chỉ "either" đứng một mình mới đi với danh từ số ít (either bus).',
    },
    {
      wrong: 'Neither I do.',
      right: 'Neither do I.',
      why: 'Sau "neither" phải đảo trợ động từ lên trước chủ ngữ: Neither do I.',
    },
  ],
  exercises: [
    {
      id: 'choose-word',
      title: 'Choose the right word',
      instruction: 'Chọn từ đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: '___ answers are correct, so you get full marks.',
          options: ['Both', 'Either', 'Neither'],
          answer: 0,
          explain: 'Hai đáp án đều đúng và động từ là "are": both.',
        },
        {
          text: 'You can sit in ___ chair. They are both free.',
          options: ['both', 'either', 'neither'],
          answer: 1,
          explain: 'Ghế nào trong hai cũng được, danh từ số ít: either.',
        },
        {
          text: '___ of my parents can speak English, so I translate for them.',
          options: ['Both', 'Either', 'Neither'],
          answer: 2,
          explain: 'Không ai trong hai người nói được (nên tôi phải dịch): neither.',
        },
        {
          text: 'Neither Anna ___ Tom wants to go.',
          options: ['or', 'nor', 'and'],
          answer: 1,
          explain: '"Neither" đi với "nor".',
        },
        {
          text: 'You can pay either by card ___ in cash.',
          options: ['or', 'nor', 'and'],
          answer: 0,
          explain: '"Either" đi với "or".',
        },
        {
          text: '"I can\'t swim." "___ can I."',
          options: ['So', 'Neither', 'Either'],
          answer: 1,
          explain: 'Đồng ý với câu phủ định: Neither can I.',
        },
        {
          text: "My sister doesn't eat meat, and I don't ___.",
          options: ['too', 'either', 'neither'],
          answer: 1,
          explain: 'Câu phủ định dùng "not … either" ở cuối.',
        },
        {
          text: 'Cả hai chúng tôi đều thích nhạc jazz.',
          options: ['We both like jazz.', 'We either like jazz.', 'Both we like jazz.'],
          answer: 0,
          explain: '"Both" đứng sau đại từ chủ ngữ, trước động từ thường: We both like.',
        },
      ],
    },
    {
      id: 'gap-word',
      title: 'Fill in the word',
      instruction: 'Điền both, either, neither, nor, or hoặc and vào chỗ trống.',
      kind: 'gap',
      items: [
        {
          text: '[Both] of my brothers work in a bank.',
          explain: 'Cả hai, động từ số nhiều "work": both.',
        },
        {
          text: "I don't know [either] of them very well.",
          explain: 'Câu đã có "don\'t": dùng "either", không dùng "neither".',
        },
        {
          text: '[Neither] of the hotels was cheap, so we stayed with a friend.',
          explain: 'Không cái nào trong hai rẻ: neither, động từ khẳng định "was".',
        },
        {
          text: 'The movie was both long [and] boring.',
          explain: '"Both" đi với "and".',
        },
        {
          text: 'We can meet either on Monday [or] on Friday.',
          explain: '"Either" đi với "or".',
        },
        {
          text: 'Neither the bus [nor] the train goes there.',
          explain: '"Neither" đi với "nor".',
        },
        {
          text: '"I didn\'t like the food." "I didn\'t [either]."',
          explain: 'Đồng ý với câu phủ định theo cách "not … either".',
        },
        {
          text: '"I have never been to Japan." "[Neither] have I."',
          explain: '"Never" làm câu thành phủ định, nên đồng ý bằng "Neither have I".',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về both, either hoặc neither. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: "Both of my friends didn't come.",
          answers: ['Neither of my friends came.'],
          explain: 'Không dùng "both" với động từ phủ định; dùng "neither" và động từ khẳng định.',
        },
        {
          wrong: "Neither of them didn't call me.",
          answers: ['Neither of them called me.'],
          explain: '"Neither" đã là phủ định; bỏ "didn\'t".',
        },
        {
          wrong: "I can't drive too.",
          answers: ["I can't drive either."],
          explain: 'Câu phủ định dùng "either", không dùng "too".',
        },
        {
          wrong: 'Neither the bus or the train goes there.',
          answers: ['Neither the bus nor the train goes there.'],
          explain: '"Neither" đi với "nor".',
        },
        {
          wrong: 'Both Anna or Tom are coming.',
          answers: ['Both Anna and Tom are coming.'],
          explain: '"Both" đi với "and".',
        },
        {
          wrong: "I don't eat meat, and neither my sister does.",
          answers: ["I don't eat meat, and neither does my sister.", "I don't eat meat, and my sister doesn't either."],
          explain: 'Sau "neither" đảo trợ động từ lên trước chủ ngữ: Neither do I.',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu theo gợi ý, giữ nguyên nghĩa.',
      kind: 'transform',
      items: [
        {
          text: 'Anna is a nurse. Tom is a nurse too.',
          cue: 'both … and',
          answers: ['Both Anna and Tom are nurses.'],
          explain: '"Both … and" nối hai danh từ, động từ số nhiều "are", danh từ "nurses".',
        },
        {
          text: "Anna isn't here. Tom isn't here.",
          cue: 'neither … nor',
          answers: ['Neither Anna nor Tom is here.', 'Neither Anna nor Tom are here.'],
          explain: '"Neither … nor" đã là phủ định; động từ thường hợp với "Tom": is.',
        },
        {
          text: 'You can call me, or you can send me an email.',
          cue: 'either … or',
          answers: ['You can either call me or send me an email.'],
          explain: '"Either … or" nối hai động từ "call" và "send".',
        },
        {
          text: "My parents don't speak English.",
          cue: 'neither of',
          answers: ['Neither of my parents speaks English.', 'Neither of my parents speak English.'],
          explain: '"Neither of my parents" đã là phủ định, động từ khẳng định; văn viết dùng "speaks".',
        },
        {
          text: 'I like this song. My sister likes it too.',
          cue: 'both',
          answers: ['My sister and I both like this song.', 'Both my sister and I like this song.'],
          explain: '"Both" đứng sau chủ ngữ, trước động từ thường; hoặc dùng "both … and".',
        },
        {
          text: "I don't like horror movies.",
          cue: 'đồng ý, bắt đầu bằng Neither',
          answers: ['Neither do I.'],
          explain: 'Neither + trợ động từ + chủ ngữ: Neither do I.',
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
          id: 'two-people',
          task: 'Viết 3–4 câu so sánh hai người trong gia đình hoặc hai người bạn. Dùng both, neither và either … or.',
          target: 'both, neither and either … or for two people',
          model:
            'My brother and my sister are both students. Neither of them likes math. On weekends they either play soccer or watch movies.',
        },
        {
          id: 'agree-negative',
          task: 'Viết 2–3 câu nói những việc bạn không làm, rồi một người bạn đồng ý với bạn. Dùng not … either và Neither do I.',
          target: 'agreeing with a negative: not … either and neither + auxiliary + subject',
          model: 'I don\'t drink coffee. "Neither do I." I can\'t cook very well. "I can\'t either."',
        },
      ],
    },
  ],
  references: [
    { label: 'Cambridge Dictionary — Both', url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/both' },
    { label: 'Cambridge Dictionary — Either', url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/either' },
    {
      label: 'Cambridge Dictionary — Neither, neither … nor and not … either',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/neither-neither-nor-and-not-either',
    },
  ],
  ipa,
}
