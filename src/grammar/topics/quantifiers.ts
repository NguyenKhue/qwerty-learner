import type { GrammarTopic } from '../types'
import { ipa } from './quantifiers.ipa'

export const quantifiers: GrammarTopic = {
  id: 'quantifiers',
  summary: 'Some, any, much, many, a few, a little: chọn lượng từ đúng theo loại danh từ và loại câu.',
  theory: [
    {
      heading: 'some và any: câu khẳng định, phủ định, câu hỏi',
      text: "**Some** và **any** đều nghĩa là _một vài, một ít_. Dùng từ nào là tùy loại câu:\n\n- **Some** dùng trong câu **khẳng định** (affirmative): **I have some friends here.**\n- **Any** dùng trong câu **phủ định** (negative) và **câu hỏi** (question): **I don't have any money.** / **Do you have any questions?**\n\nCó một ngoại lệ quan trọng: khi **mời** hoặc **xin** một thứ gì đó, ta dùng **some** ngay trong câu hỏi: **Would you like some tea?** / **Can I have some water?** Người nói mong người kia đồng ý.\n\nTiếng Việt không đổi từ theo loại câu (_tôi có vài người bạn_ / _tôi không có tiền_), nên đây là chỗ người Việt hay quên.",
      table: {
        columns: ['Loại câu', 'Từ dùng', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'some', 'I have some friends here.'],
          ['Phủ định', 'any', "I don't have any money."],
          ['Câu hỏi', 'any', 'Do you have any questions?'],
          ['Mời hoặc xin', 'some', 'Would you like some tea?'],
        ],
      },
      examples: [
        { en: 'I have some friends here.', vi: 'Tôi có vài người bạn ở đây.' },
        { en: "I don't have any money.", vi: 'Tôi không có tiền.' },
        {
          en: 'Would you like some tea?',
          vi: 'Bạn có muốn uống chút trà không?',
          note: 'Câu hỏi nhưng là lời mời, nên dùng "some".',
        },
      ],
    },
    {
      heading: 'much, many và a lot of',
      text: "**Much** đi với danh từ **không đếm được** (uncountable): **time**, **money**, **water**. **Many** đi với danh từ **đếm được số nhiều** (plural): **books**, **students**, **friends**.\n\n**Much** và **many** chủ yếu dùng trong **câu phủ định** và **câu hỏi**: **We don't have much time.** / **Are there many students?** Trong câu khẳng định bình thường, tiếng Anh Mỹ dùng **a lot of** hoặc **lots of** cho cả hai loại danh từ: **She has a lot of books.** / **There is a lot of traffic.** **Many** vẫn dùng được trong câu khẳng định (**Many people like coffee.**), còn **much** trong câu khẳng định nghe rất trang trọng.\n\n**A lot of** và **lots of** thay được cho nhau; **lots of** thân mật hơn. Đừng bỏ **a**: _lot of_ là sai.",
      table: {
        columns: ['Danh từ', 'Phủ định và câu hỏi', 'Khẳng định'],
        rows: [
          ['Không đếm được: time, water', 'much', 'a lot of / lots of'],
          ['Đếm được số nhiều: books, students', 'many', 'a lot of / lots of'],
        ],
      },
      examples: [
        { en: "We don't have much time.", vi: 'Chúng tôi không có nhiều thời gian.' },
        { en: 'Are there many students in the class?', vi: 'Trong lớp có nhiều học sinh không?' },
        { en: 'She has a lot of books.', vi: 'Cô ấy có rất nhiều sách.' },
      ],
    },
    {
      heading: 'How much…? và How many…?',
      text: 'Để hỏi số lượng, dùng **How much + danh từ không đếm được** và **How many + danh từ đếm được số nhiều**: **How much water do you drink every day?** / **How many brothers do you have?**\n\nVới **there is / there are**: **How much milk is there?** / **How many students are there?** **How much** cũng dùng khi hỏi giá tiền: **How much is this shirt?**',
      examples: [
        { en: 'How much water do you drink every day?', vi: 'Mỗi ngày bạn uống bao nhiêu nước?' },
        { en: 'How many brothers do you have?', vi: 'Bạn có bao nhiêu anh trai?' },
        { en: 'How much is this shirt?', vi: 'Chiếc áo này giá bao nhiêu?', note: '"How much" hỏi giá tiền.' },
      ],
    },
    {
      heading: 'a few, a little, few, little',
      text: "**A few** đi với danh từ **đếm được số nhiều**; **a little** đi với danh từ **không đếm được**. Cả hai nghĩa **một ít, đủ dùng** — sắc thái **tích cực**: **I have a few friends here, so I am happy.** / **We have a little milk, so we can make coffee.**\n\nBỏ **a** đi thì nghĩa đổi: **few** và **little** nghĩa **ít quá, không đủ** — sắc thái **tiêu cực**: **Few people came, so the party was quiet.** / **We have little time, so we must hurry.**\n\nTrong lời nói hằng ngày, **not much** / **not many** thường thay cho **little** / **few** ở nghĩa tiêu cực: **We don't have much time.** / **Not many people came.** **A little** và **a few** thì không thay bằng _not much / not many_ được, vì nghĩa ngược lại.",
      table: {
        columns: ['Dạng', 'Danh từ', 'Nghĩa', 'Ví dụ'],
        rows: [
          ['a few', 'đếm được số nhiều', 'một vài, đủ dùng (tích cực)', 'I have a few friends here.'],
          ['few', 'đếm được số nhiều', 'ít, không đủ (tiêu cực)', 'Few people came.'],
          ['a little', 'không đếm được', 'một ít, đủ dùng (tích cực)', 'We have a little milk.'],
          ['little', 'không đếm được', 'ít, không đủ (tiêu cực)', 'We have little time.'],
        ],
      },
      examples: [
        { en: 'I have a few friends here, so I am happy.', vi: 'Tôi có vài người bạn ở đây nên tôi vui.' },
        {
          en: 'Few people came, so the party was quiet.',
          vi: 'Ít người đến nên bữa tiệc yên tĩnh.',
          note: '"Few" nghĩa tiêu cực: ít hơn mong đợi.',
        },
        { en: 'We have a little milk, so we can make coffee.', vi: 'Chúng tôi có một ít sữa nên có thể pha cà phê.' },
      ],
    },
  ],
  examples: [
    { en: 'I have some friends here.', vi: 'Tôi có vài người bạn ở đây.' },
    {
      en: 'Would you like some tea?',
      vi: 'Bạn có muốn uống chút trà không?',
      note: 'Lời mời dùng "some" trong câu hỏi.',
    },
    {
      en: 'Can I have some water?',
      vi: 'Cho tôi xin ít nước được không?',
      note: 'Lời xin dùng "some" trong câu hỏi.',
    },
    { en: "I don't have any money.", vi: 'Tôi không có tiền.' },
    { en: 'Do you have any questions?', vi: 'Bạn có câu hỏi nào không?' },
    { en: "We don't have much time.", vi: 'Chúng tôi không có nhiều thời gian.' },
    { en: 'Are there many students in the class?', vi: 'Trong lớp có nhiều học sinh không?' },
    { en: 'She has a lot of books.', vi: 'Cô ấy có rất nhiều sách.' },
    {
      en: 'There is a lot of traffic today.',
      vi: 'Hôm nay đường rất đông xe.',
      note: '"Traffic" không đếm được nhưng vẫn dùng "a lot of".',
    },
    {
      en: 'Few people came, so the party was quiet.',
      vi: 'Ít người đến nên bữa tiệc yên tĩnh.',
      note: '"Few" nghĩa tiêu cực: ít hơn mong đợi.',
    },
  ],
  mistakes: [
    {
      wrong: "I don't have some money.",
      right: "I don't have any money.",
      why: 'Câu phủ định dùng "any", không dùng "some".',
    },
    {
      wrong: 'There is many water in the bottle.',
      right: 'There is a lot of water in the bottle.',
      why: '"Water" không đếm được nên không đi với "many"; câu khẳng định dùng "a lot of".',
    },
    {
      wrong: 'There are much people here.',
      right: 'There are many people here.',
      why: '"People" là danh từ đếm được số nhiều nên đi với "many".',
    },
    {
      wrong: 'I have a few water.',
      right: 'I have a little water.',
      why: '"A few" đi với danh từ đếm được số nhiều; "water" không đếm được nên dùng "a little".',
    },
    {
      wrong: 'I have lot of friends.',
      right: 'I have a lot of friends.',
      why: 'Cụm đúng là "a lot of" (hoặc "lots of"); không được bỏ "a".',
    },
    {
      wrong: 'I have few friends here, so I am happy.',
      right: 'I have a few friends here, so I am happy.',
      why: '"Few" nghĩa là ít, không đủ (tiêu cực); "a few" là một vài, đủ dùng (tích cực).',
    },
  ],
  exercises: [
    {
      id: 'choose-quantifier',
      title: 'Choose the right quantifier',
      instruction: 'Chọn lượng từ đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: 'I have ___ friends here.',
          options: ['some', 'any', 'much'],
          answer: 0,
          explain: 'Câu khẳng định dùng "some"; "much" không đi với danh từ số nhiều.',
        },
        {
          text: 'Would you like ___ tea?',
          options: ['some', 'a few', 'many'],
          answer: 0,
          explain: 'Đây là lời mời nên dùng "some" trong câu hỏi; "tea" không đếm được nên không đi với "a few" hay "many".',
        },
        {
          text: "I don't have ___ money.",
          options: ['some', 'any', 'many'],
          answer: 1,
          explain: 'Câu phủ định dùng "any"; "many" không đi với "money".',
        },
        {
          text: "We don't have ___ time.",
          options: ['much', 'many', 'a few'],
          answer: 0,
          explain: '"Time" không đếm được nên đi với "much".',
        },
        {
          text: 'Are there ___ students in the class?',
          options: ['much', 'many', 'a little'],
          answer: 1,
          explain: '"Students" đếm được số nhiều nên đi với "many".',
        },
        {
          text: 'She has ___ books.',
          options: ['a lot of', 'much', 'a little'],
          answer: 0,
          explain: 'Câu khẳng định với danh từ đếm được số nhiều: dùng "a lot of".',
        },
        {
          text: 'There is ___ traffic today.',
          options: ['many', 'a lot of', 'a few'],
          answer: 1,
          explain: '"Traffic" không đếm được; câu khẳng định dùng "a lot of".',
        },
        {
          text: 'I have ___ friends here, so I am happy.',
          options: ['few', 'a few', 'a little'],
          answer: 1,
          explain: '"A few" nghĩa tích cực: một vài, đủ để vui.',
        },
      ],
    },
    {
      id: 'fill-the-gap',
      title: 'Fill in the gap',
      instruction: 'Gõ lượng từ còn thiếu vào chỗ trống.',
      kind: 'gap',
      items: [
        {
          text: 'How [much] water do you drink every day?',
          explain: '"Water" không đếm được nên dùng "How much".',
        },
        {
          text: 'How [many] students are there in your class?',
          explain: '"Students" đếm được số nhiều nên dùng "How many".',
        },
        {
          text: 'We do not have [much|a lot of|lots of] time.',
          explain: 'Câu phủ định với danh từ không đếm được: "much" là từ chính; "a lot of" và "lots of" cũng đúng.',
        },
        {
          text: 'I have [a few|some] friends here, so I am happy.',
          explain: 'Nghĩa tích cực "một vài" dùng "a few" hoặc "some".',
        },
        {
          text: '[Few|Not many] people came, so the party was quiet.',
          explain: 'Nghĩa tiêu cực "ít, không đủ" dùng "few" hoặc "not many".',
        },
        {
          text: 'We have [a little|some] milk, so we can make coffee.',
          explain: '"Milk" không đếm được; "a little" hoặc "some" đều đúng.',
        },
        {
          text: 'There are [a lot of|lots of|many] books on the shelf.',
          explain: 'Câu khẳng định thường dùng "a lot of" hoặc "lots of"; "many" cũng đúng nhưng trang trọng hơn.',
        },
        {
          text: 'Are there [many|a lot of|lots of] good restaurants near here?',
          explain: 'Câu hỏi với danh từ đếm được số nhiều: "many" là từ chính; "a lot of" và "lots of" cũng đúng.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có một lỗi về lượng từ. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: "I don't have some money.",
          answers: ["I don't have any money."],
          explain: 'Câu phủ định dùng "any".',
        },
        {
          wrong: 'She drinks many water every day.',
          answers: ['She drinks a lot of water every day.', 'She drinks lots of water every day.'],
          explain: '"Water" không đếm được; câu khẳng định dùng "a lot of" hoặc "lots of".',
        },
        {
          wrong: 'There are much people in the park.',
          answers: [
            'There are many people in the park.',
            'There are a lot of people in the park.',
            'There are lots of people in the park.',
          ],
          explain: '"People" đếm được số nhiều nên dùng "many", "a lot of" hoặc "lots of".',
        },
        {
          wrong: 'I have a few water in my bottle.',
          answers: ['I have a little water in my bottle.', 'I have some water in my bottle.'],
          explain: '"Water" không đếm được nên dùng "a little" hoặc "some".',
        },
        {
          wrong: 'I have lot of friends.',
          answers: ['I have a lot of friends.', 'I have lots of friends.'],
          explain: 'Phải có "a" trong "a lot of", hoặc dùng "lots of".',
        },
        {
          wrong: 'I have few friends here, so I am happy.',
          answers: ['I have a few friends here, so I am happy.'],
          explain: '"A few" nghĩa tích cực, hợp với "so I am happy".',
        },
      ],
    },
    {
      id: 'change-the-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu theo gợi ý, giữ nghĩa phù hợp.',
      kind: 'transform',
      items: [
        {
          text: 'I have some money.',
          cue: 'phủ định',
          answers: ["I don't have any money.", 'I do not have any money.'],
          explain: 'Câu phủ định đổi "some" thành "any".',
        },
        {
          text: 'There are some students in the room.',
          cue: 'câu hỏi',
          answers: ['Are there any students in the room?'],
          explain: 'Câu hỏi đổi "some" thành "any".',
        },
        {
          text: 'She has a lot of books.',
          cue: 'phủ định, dùng many',
          answers: ["She doesn't have many books.", 'She does not have many books.'],
          explain: 'Câu phủ định với danh từ đếm được số nhiều dùng "many".',
        },
        {
          text: 'We have a lot of time.',
          cue: 'câu hỏi, dùng much',
          answers: ['Do we have much time?'],
          explain: 'Câu hỏi với danh từ không đếm được dùng "much".',
        },
        {
          text: 'I have a few friends here.',
          cue: 'few (nghĩa tiêu cực)',
          answers: ['I have few friends here.'],
          explain: 'Bỏ "a" để đổi sang nghĩa tiêu cực: ít, không đủ.',
        },
        {
          text: 'There is a little milk in the fridge.',
          cue: 'phủ định, dùng much',
          answers: ["There isn't much milk in the fridge.", 'There is not much milk in the fridge.'],
          explain: 'Câu phủ định với danh từ không đếm được dùng "much".',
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
          id: 'my-friends',
          task: 'Viết 2–3 câu về bạn bè của bạn. Dùng some, a few và a lot of.',
          target: 'some, a few, a lot of + plural nouns',
          model: 'I have some friends in this city. A few of them live near my house, and we have a lot of fun together.',
        },
        {
          id: 'at-a-party',
          task: 'Viết 2–3 câu về một bữa tiệc nhỏ. Dùng a lot of, not much hoặc not many, và một lời mời với some.',
          target: 'a lot of, not much / not many, some in offers',
          model: 'There is a lot of food at the party. We do not have many chairs, but there is a lot of space. Would you like some water?',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Much, many, a lot of, lots of: quantifiers',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/much-many-a-lot-of-lots-of-quantifiers',
    },
    {
      label: 'Cambridge Dictionary — Little, a little, few, a few',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/little-a-little-few-a-few',
    },
    {
      label: 'British Council LearnEnglish Teens — Some, any, every and no',
      url: 'https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/some-any-every-no',
    },
  ],
  ipa,
}
