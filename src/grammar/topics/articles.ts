import type { GrammarTopic } from '../types'
import { ipa } from './articles.ipa'

export const articles: GrammarTopic = {
  id: 'articles',
  summary:
    'Tiếng Việt không có mạo từ: tiếng Anh dùng a/an cho một thứ lần đầu nhắc đến (chọn theo âm đầu), the khi người nghe đã biết là cái nào, và không dùng mạo từ khi nói chung.',
  theory: [
    {
      heading: 'a hay an: chọn theo âm đầu, không theo chữ cái',
      text: '**A** và **an** đều nghĩa là _một_. Chọn cái nào là theo **âm đầu** của từ đứng sau, không theo chữ cái viết trước mắt:\n\n- **a** + phụ âm (consonant sound): **a car**, **a book**, **a university** (đọc /ju/), **a European city** (/jʊ/), **a one-way street** (/w/).\n- **an** + nguyên âm (vowel sound): **an apple**, **an old man**, **an hour** (h câm), **an honest man** (h câm).\n\nVì vậy **a university** nhưng **an umbrella**; **a hour** sai, **an university** sai. Chỉ cần nghe âm đầu, đừng nhìn chữ cái.',
      table: {
        columns: ['Mạo từ', 'Âm đầu của từ đứng sau', 'Ví dụ'],
        rows: [
          ['a', 'phụ âm', 'a book, a car, a university, a one-way street'],
          ['an', 'nguyên âm', 'an apple, an old car, an hour, an honest man'],
        ],
      },
      examples: [
        { en: 'I need an umbrella.', vi: 'Tôi cần một chiếc ô.', note: '"Umbrella" bắt đầu bằng nguyên âm /ʌ/.' },
        { en: 'He is an honest man.', vi: 'Ông ấy là một người đàn ông trung thực.', note: '"Honest" có h câm, đọc /ˈɑnəst/.' },
        {
          en: 'She studies at a university.',
          vi: 'Cô ấy học ở một trường đại học.',
          note: '"University" đọc /ˌjunəˈvərsəɾi/, bắt đầu bằng /j/.',
        },
      ],
    },
    {
      heading: 'a/an: lần đầu nhắc đến và nghề nghiệp',
      text: 'Dùng **a/an** khi người nghe **chưa biết** là cái nào, thường là lần đầu ta nhắc đến nó: **I bought a shirt.** (bạn chưa biết chiếc áo nào).\n\n**A/an** cũng dùng khi nói ai đó **làm nghề gì**: **She is a nurse.**, **He is a teacher.**, **I am a student.** Tiếng Việt nói _Cô ấy là y tá_ mà không có từ nào trước _y tá_, nên người Việt hay bỏ mất **a/an**: **She is a nurse.** (không phải _She is nurse._)\n\n**A/an** chỉ đi với danh từ đếm được **số ít**. Không dùng với số nhiều (**a books** sai) hay danh từ không đếm được (**an advice** sai).',
      examples: [
        { en: 'She is a nurse.', vi: 'Cô ấy là y tá.', note: 'Nghề nghiệp luôn cần "a/an".' },
        { en: 'I bought a shirt.', vi: 'Tôi đã mua một chiếc áo.', note: 'Lần đầu nhắc đến chiếc áo.' },
        { en: 'My sister is an engineer.', vi: 'Chị tôi là kỹ sư.', note: '"Engineer" bắt đầu bằng nguyên âm /ɛ/.' },
      ],
    },
    {
      heading: 'the: khi người nghe biết là cái nào',
      text: 'Dùng **the** khi **cả người nói và người nghe đều biết** đang nói đến cái nào. Có mấy trường hợp thường gặp:\n\n- **Nhắc lại lần thứ hai**: **I bought a shirt. The shirt is blue.**\n- **Chỉ có một**: **the sun**, **the moon**, **the internet**, **the sky**.\n- **Hoàn cảnh đã rõ**: **Close the door, please.** (cửa trong phòng này), **Pass me the salt.** (lọ muối trên bàn).\n- **So sánh nhất (superlative)**: **the best**, **the biggest**, **the most expensive**.\n\nTiếng Việt thường nói _cái áo đó_, _mặt trời_ mà không cần một từ tương đương **the**; tiếng Anh cần **the** khi người nghe đã biết.',
      table: {
        columns: ['Trường hợp', 'Ví dụ'],
        rows: [
          ['Nhắc lại lần thứ hai', 'I bought a shirt. The shirt is blue.'],
          ['Chỉ có một', 'The sun is bright today.'],
          ['Hoàn cảnh đã rõ', 'Close the door, please.'],
          ['So sánh nhất', 'This is the best coffee in town.'],
        ],
      },
      examples: [
        {
          en: 'I bought a shirt. The shirt is blue.',
          vi: 'Tôi mua một chiếc áo. Chiếc áo đó màu xanh.',
          note: 'Lần đầu "a shirt", lần sau "the shirt".',
        },
        { en: 'The sun is very bright today.', vi: 'Hôm nay mặt trời rất sáng.', note: 'Mặt trời chỉ có một.' },
        { en: 'Close the door, please.', vi: 'Làm ơn đóng cửa lại.', note: 'Cửa đã rõ trong hoàn cảnh nói.' },
      ],
    },
    {
      heading: 'Không mạo từ: nói chung về cả một loại',
      text: 'Khi nói **chung chung** về cả một loại, danh từ **số nhiều** và danh từ **không đếm được** (uncountable) **không dùng mạo từ**: **I like dogs.**, **Water is important.**, **Life is short.**, **Books are expensive.**\n\nKhi nói về **một nhóm cụ thể**, dùng **the**: **The dogs next door are noisy.**, **The water in this glass is cold.**\n\nDanh từ đếm được **số ít** thì không được đứng một mình: **a dog** khi lần đầu nhắc đến, **the dog** khi cả hai đã biết con nào. (Danh từ đếm được và không đếm được có bài riêng; ở đây chỉ cần nhớ quy tắc mạo từ.)',
      table: {
        columns: ['Mạo từ', 'Dùng khi nào', 'Ví dụ'],
        rows: [
          ['a/an', 'một thứ lần đầu nhắc đến, danh từ đếm được số ít', 'a book, an hour'],
          ['the', 'người nghe đã biết là cái nào', 'the sun, the shirt'],
          ['(không mạo từ)', 'số nhiều hoặc không đếm được, nói chung', 'dogs, water'],
        ],
      },
      examples: [
        { en: 'I like dogs.', vi: 'Tôi thích chó.', note: 'Số nhiều nói chung: không có mạo từ.' },
        { en: 'Water is important.', vi: 'Nước rất quan trọng.', note: 'Không đếm được nói chung: không có mạo từ.' },
        {
          en: 'The dogs next door are noisy.',
          vi: 'Mấy con chó nhà bên cạnh ồn ào.',
          note: 'Nhóm cụ thể nên dùng "the".',
        },
      ],
    },
    {
      heading: 'Cụm cố định không mạo từ và cách nói của tiếng Mỹ',
      text: 'Một số cụm cố định **không dùng mạo từ**: **have breakfast/lunch/dinner**, **go to bed**, **go to school**, **go to work**, **at home**, **at night**, **by bus/car/train**.\n\n- **I have breakfast at home.** (không phải _at the home_)\n- **She goes to work by bus.**\n- **He goes to bed at ten.**\n\nTrong tiếng Mỹ: **go to the hospital**, **be in the hospital** (đi bệnh viện, nằm viện), nhưng **go to college** (đi học đại học). Tên nước, sông, núi có quy tắc riêng, không học ở bài này.',
      examples: [
        { en: 'I have breakfast at home.', vi: 'Tôi ăn sáng ở nhà.', note: 'Cụm cố định: "at home", không có "the".' },
        { en: 'She goes to work by bus.', vi: 'Cô ấy đi làm bằng xe buýt.', note: '"go to work", "by bus": không có mạo từ.' },
        { en: 'My father is in the hospital.', vi: 'Bố tôi đang nằm viện.', note: 'Tiếng Mỹ dùng "in the hospital".' },
      ],
    },
  ],
  examples: [
    {
      en: 'I bought a shirt. The shirt is blue.',
      vi: 'Tôi mua một chiếc áo. Chiếc áo đó màu xanh.',
      note: 'Lần đầu dùng "a", nhắc lại dùng "the".',
    },
    { en: 'She is a nurse.', vi: 'Cô ấy là y tá.', note: 'Tiếng Việt bỏ mạo từ trước nghề nghiệp, tiếng Anh thì không.' },
    { en: 'He is an honest man.', vi: 'Ông ấy là một người đàn ông trung thực.', note: '"An" vì "honest" có h câm.' },
    { en: 'She studies at a university.', vi: 'Cô ấy học ở một trường đại học.', note: '"A" vì "university" bắt đầu bằng /j/.' },
    { en: 'We waited for an hour.', vi: 'Chúng tôi đợi một tiếng đồng hồ.', note: '"An" vì "hour" có h câm.' },
    { en: 'The sun is very bright today.', vi: 'Hôm nay mặt trời rất sáng.', note: 'Chỉ có một mặt trời nên dùng "the".' },
    { en: 'Close the door, please.', vi: 'Làm ơn đóng cửa lại.', note: 'Người nghe biết là cửa nào.' },
    { en: 'I like dogs.', vi: 'Tôi thích chó.', note: 'Nói chung về số nhiều: không có mạo từ.' },
    { en: 'Water is important.', vi: 'Nước rất quan trọng.', note: 'Nói chung về danh từ không đếm được: không có mạo từ.' },
    { en: 'She goes to work by bus.', vi: 'Cô ấy đi làm bằng xe buýt.', note: 'Cụm cố định "go to work", "by bus".' },
  ],
  mistakes: [
    {
      wrong: 'She is doctor.',
      right: 'She is a doctor.',
      why: 'Tiếng Việt không có mạo từ trước nghề nghiệp (_Cô ấy là bác sĩ_). Tiếng Anh phải có "a/an": "She is a doctor."',
    },
    { wrong: 'I have car.', right: 'I have a car.', why: 'Danh từ đếm được số ít cần "a/an" khi lần đầu nhắc đến.' },
    {
      wrong: 'The life is hard.',
      right: 'Life is hard.',
      why: 'Nói chung về "life" thì không dùng "the"; "the" chỉ dùng khi nói về một cuộc đời cụ thể.',
    },
    {
      wrong: 'She gave me an advice.',
      right: 'She gave me advice.',
      why: '"Advice" là danh từ không đếm được, không đi với "a/an" và không có số nhiều.',
    },
    { wrong: 'I waited for a hour.', right: 'I waited for an hour.', why: '"Hour" có h câm, bắt đầu bằng nguyên âm nên dùng "an".' },
    {
      wrong: 'He is an university student.',
      right: 'He is a university student.',
      why: '"University" đọc bắt đầu bằng /j/, là phụ âm nên dùng "a", không dùng "an".',
    },
  ],
  exercises: [
    {
      id: 'choose-article',
      title: 'Choose the right article',
      instruction: 'Chọn mạo từ hoặc câu tiếng Anh đúng.',
      kind: 'choose',
      items: [
        {
          text: 'She has ___ old car.',
          options: ['a', 'an', '(no article)'],
          answer: 1,
          explain: '"Old" bắt đầu bằng nguyên âm /oʊ/ nên dùng "an".',
        },
        {
          text: 'We waited for ___ hour.',
          options: ['a', 'an', '(no article)'],
          answer: 1,
          explain: '"Hour" có h câm, đọc bắt đầu bằng nguyên âm nên dùng "an".',
        },
        {
          text: 'He studies at ___ university.',
          options: ['a', 'an', '(no article)'],
          answer: 0,
          explain: '"University" đọc bắt đầu bằng /j/, là phụ âm nên dùng "a".',
        },
        {
          text: 'It is ___ one-way street.',
          options: ['a', 'an', '(no article)'],
          answer: 0,
          explain: '"One" đọc bắt đầu bằng /w/, là phụ âm nên dùng "a".',
        },
        {
          text: 'I bought ___ shirt yesterday.',
          options: ['a', 'an', '(no article)'],
          answer: 0,
          explain: 'Danh từ đếm được số ít, lần đầu nhắc đến: "a shirt".',
        },
        {
          text: 'Cô ấy là y tá.',
          options: ['She is nurse.', 'She is a nurse.', 'She is an nurse.'],
          answer: 1,
          explain: 'Nghề nghiệp cần "a/an"; "nurse" bắt đầu bằng phụ âm nên dùng "a".',
        },
        {
          text: 'Nước rất quan trọng.',
          options: ['Water is important.', 'A water is important.', 'Waters are important.'],
          answer: 0,
          explain: '"Water" là danh từ không đếm được, nói chung thì không có mạo từ và không có số nhiều.',
        },
        {
          text: '___ sun is bright today.',
          options: ['A', 'An', 'The'],
          answer: 2,
          explain: 'Mặt trời chỉ có một nên dùng "the".',
        },
      ],
    },
    {
      id: 'gap-article',
      title: 'Complete with a, an or the',
      instruction: 'Điền a, an hoặc the vào mỗi chỗ trống.',
      kind: 'gap',
      items: [
        { text: 'I ate [an] apple after lunch.', explain: '"Apple" bắt đầu bằng nguyên âm nên dùng "an".' },
        { text: 'Tom is [a] doctor.', explain: 'Nghề nghiệp cần "a/an"; "doctor" bắt đầu bằng phụ âm.' },
        { text: 'We waited [an] hour for the bus.', explain: '"Hour" có h câm nên dùng "an".' },
        { text: 'She studies at [a] university.', explain: '"University" đọc bắt đầu bằng /j/ nên dùng "a".' },
        { text: '[The] moon looks bright tonight.', explain: 'Mặt trăng chỉ có một nên dùng "the".' },
        { text: 'I bought a shirt. [The] shirt is blue.', explain: 'Nhắc lại chiếc áo lần thứ hai nên dùng "the".' },
        { text: 'This is [the] best coffee in town.', explain: 'So sánh nhất luôn đi với "the".' },
        { text: 'He is [an] honest man.', explain: '"Honest" có h câm nên dùng "an".' },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về mạo từ. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'She is doctor.',
          answers: ['She is a doctor.'],
          explain: 'Thiếu "a" trước nghề nghiệp số ít.',
        },
        { wrong: 'I have car.', answers: ['I have a car.'], explain: 'Danh từ đếm được số ít cần "a/an".' },
        {
          wrong: 'I waited for a hour.',
          answers: ['I waited for an hour.'],
          explain: '"Hour" có h câm nên dùng "an", không dùng "a".',
        },
        {
          wrong: 'He is an university student.',
          answers: ['He is a university student.'],
          explain: '"University" đọc bắt đầu bằng /j/ nên dùng "a".',
        },
        {
          wrong: 'I need an information.',
          answers: ['I need information.'],
          explain: '"Information" không đếm được, không đi với "an".',
        },
        {
          wrong: 'I go to the bed at ten.',
          answers: ['I go to bed at ten.'],
          explain: 'Cụm cố định là "go to bed", không có "the".',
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
          text: 'I have a car.',
          cue: 'she',
          answers: ['She has a car.'],
          explain: 'Đổi sang "she": động từ thành "has", giữ "a car".',
        },
        {
          text: 'She is a nurse.',
          cue: 'phủ định',
          answers: ['She is not a nurse.', "She isn't a nurse."],
          explain: 'Thêm "not" sau "is"; "a nurse" giữ nguyên.',
        },
        {
          text: 'He has an old bike.',
          cue: 'câu hỏi',
          answers: ['Does he have an old bike?'],
          explain: 'Tiếng Mỹ dùng "Does he have...?"; giữ "an old bike".',
        },
        {
          text: 'This is a good book.',
          cue: 'so sánh nhất (good → best)',
          answers: ['This is the best book.'],
          explain: 'So sánh nhất dùng "the": "the best book".',
        },
        {
          text: 'I bought a shirt. It is blue.',
          cue: 'dùng "the shirt" thay cho "it"',
          answers: ['I bought a shirt. The shirt is blue.'],
          explain: 'Lần thứ hai nhắc đến chiếc áo nên dùng "the shirt".',
        },
        {
          text: 'I go to school by bus.',
          cue: 'phủ định',
          answers: ["I don't go to school by bus.", 'I do not go to school by bus.'],
          explain: 'Phủ định hiện tại: "don\'t" + động từ nguyên mẫu; "go to school", "by bus" giữ nguyên.',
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
          id: 'something-new',
          task: 'Viết 3–4 câu kể về một món đồ bạn mới mua. Lần đầu nhắc đến dùng a/an, lần sau nhắc lại dùng the.',
          target: 'a/an for the first mention, the for the second mention',
          model: 'I bought a new phone last week. The phone is black and very fast. I also bought a case, and the case was cheap.',
        },
        {
          id: 'my-day',
          task: 'Viết 3–4 câu về thói quen hằng ngày của bạn. Dùng ít nhất hai cụm không mạo từ (have breakfast, go to bed, go to work, at home, by bus) và một câu nói chung với danh từ số nhiều hoặc không đếm được.',
          target: 'no article in fixed phrases and general statements',
          model:
            'I have breakfast at home every morning. I go to work by bus, and I go to bed at ten. I like quiet evenings, and music helps me relax.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — A/an and the',
      url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/a-an-and-the',
    },
    {
      label: 'British Council LearnEnglish Teens — The definite article',
      url: 'https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/definite-article',
    },
  ],
  ipa,
}
