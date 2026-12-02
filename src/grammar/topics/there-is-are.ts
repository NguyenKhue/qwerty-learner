import type { GrammarTopic } from '../types'
import { ipa } from './there-is-are.ipa'

export const thereIsAre: GrammarTopic = {
  id: 'there-is-are',
  summary:
    'There is / there are dùng để nói có một thứ gì đó: there is với số ít hoặc không đếm được, there are với số nhiều; tiếng Việt dùng chung chữ có nên dễ nhầm với have.',
  theory: [
    {
      heading: 'There is + danh từ số ít hoặc không đếm được',
      text: "**There is** + danh từ số ít (singular noun) hoặc danh từ không đếm được (uncountable noun), dùng để nói **có** một thứ gì đó ở một nơi nào đó, thường là lần đầu nhắc đến.\n\n**There is a park near my house.** — _Có một công viên gần nhà tôi._\n\nVới danh từ không đếm được, sau **there is** thường có **some**: **There is some milk in the fridge.** Dạng rút gọn là **there's**: **There's a cafe on the corner.**\n\nTiếng Việt dùng chữ _có_ cho cả **have** và **there is**. Khi nói _gần nhà tôi có một công viên_, tiếng Anh dùng **there is**, không dùng **have**.",
      examples: [
        { en: 'There is a park near my house.', vi: 'Có một công viên gần nhà tôi.' },
        {
          en: 'There is some milk in the fridge.',
          vi: 'Có một ít sữa trong tủ lạnh.',
          note: '"Milk" là danh từ không đếm được nên dùng "there is".',
        },
        {
          en: "There's a cafe on the corner.",
          vi: 'Có một quán cà phê ở góc phố.',
          note: '"There\'s" là dạng rút gọn của "there is".',
        },
      ],
    },
    {
      heading: 'There are + danh từ số nhiều',
      text: '**There are** + danh từ số nhiều (plural noun): **There are two banks on this street.**\n\nKhi liệt kê nhiều thứ, động từ chia theo **danh từ đầu tiên**: **There is a table and two chairs in the kitchen.** (a table là số ít) nhưng **There are two chairs and a table in the kitchen.** (two chairs là số nhiều).\n\nTiếng Việt không đánh dấu số nhiều trên danh từ, nên người học hay quên **-s** và dùng **there is** cho câu số nhiều: _có nhiều xe_ → **There are many cars.** (không phải _There is many cars_).',
      examples: [
        { en: 'There are two banks on this street.', vi: 'Có hai ngân hàng trên con phố này.' },
        { en: 'There are many cars on this street.', vi: 'Có nhiều xe hơi trên con phố này.' },
        {
          en: 'There is a table and two chairs in the kitchen.',
          vi: 'Trong bếp có một cái bàn và hai cái ghế.',
          note: 'Động từ chia theo danh từ đầu tiên "a table".',
        },
      ],
    },
    {
      heading: "Phủ định: there isn't, there aren't, there is no, there are no",
      text: "**There isn't** (= there is not) + danh từ số ít hoặc không đếm được; **there aren't** (= are not) + danh từ số nhiều. Trong câu phủ định, trước danh từ thường dùng **any**: **There aren't any chairs in the kitchen.**\n\nCách nói nhấn mạnh hơn là **there is no** / **there are no** + danh từ, không cần **any**: **There is no milk in the fridge.** và **There are no eggs in the fridge.**\n\nKhông dùng **have** để dịch _không có_: **There isn't a bank near here.**",
      table: {
        columns: ['Hình thức', 'Số ít / không đếm được', 'Số nhiều'],
        rows: [
          ['Khẳng định', 'There is a bank.', 'There are two banks.'],
          ['Phủ định', "There isn't a bank.", "There aren't any banks."],
          ['Phủ định với no', 'There is no bank.', 'There are no banks.'],
          ['Câu hỏi', 'Is there a bank?', 'Are there two banks?'],
          ['Trả lời ngắn', "Yes, there is. / No, there isn't.", "Yes, there are. / No, there aren't."],
        ],
      },
      examples: [
        { en: "There isn't a supermarket near here.", vi: 'Không có siêu thị nào gần đây.' },
        { en: "There aren't any chairs in the kitchen.", vi: 'Không có cái ghế nào trong bếp.' },
        { en: 'There are no eggs in the fridge.', vi: 'Không có trứng trong tủ lạnh.', note: '"No" + danh từ, không cần "any".' },
      ],
    },
    {
      heading: 'Câu hỏi: Is there...? / Are there...? và How many...?',
      text: "Câu hỏi đảo **is/are** lên trước **there**: **Is there a bank near here?** — **Are there any students in the classroom?**\n\nTrả lời ngắn: **Yes, there is.** / **No, there isn't.** và **Yes, there are.** / **No, there aren't.** Không trả lời _Yes, it is_ hay _Yes, there have_.\n\nHỏi số lượng: **How many + danh từ số nhiều + are there?**: **How many students are there in your class?** Trả lời bằng **there are**: **There are twenty students.** (không dùng _have twenty students_).",
      examples: [
        { en: 'Is there a bank near here?', vi: 'Gần đây có ngân hàng không?' },
        { en: 'Are there any students in the classroom?', vi: 'Trong lớp có học sinh nào không?' },
        { en: 'How many students are there in your class?', vi: 'Lớp bạn có bao nhiêu học sinh?' },
      ],
    },
    {
      heading: 'Lần đầu dùng there is, lần sau dùng it / they',
      text: 'Khi nhắc một thứ **lần đầu**, dùng **there is / there are** để nói nó tồn tại. Khi nhắc lại, dùng **it** (số ít) hoặc **they** (số nhiều): **There is a cafe on the corner. It is very small.** — **There are two banks on this street. They are open today.**\n\nTiếng Việt có thể lặp lại _có_ hoặc bỏ chủ ngữ ở câu sau; tiếng Anh cần đại từ rõ ràng. Không nói _There is a cafe on the corner. There is very small._\n\n**There was / there were** (quá khứ) và **there will be** (tương lai) là các dạng khác của cấu trúc này; chúng ở bài khác.',
      examples: [
        {
          en: 'There is a cafe on the corner. It is very small.',
          vi: 'Có một quán cà phê ở góc phố. Nó rất nhỏ.',
          note: 'Lần đầu dùng "there is"; lần sau dùng "it".',
        },
        {
          en: 'There are two banks on this street. They are open today.',
          vi: 'Có hai ngân hàng trên con phố này. Hôm nay chúng mở cửa.',
          note: 'Nhắc lại danh từ số nhiều bằng "they".',
        },
      ],
    },
  ],
  examples: [
    { en: 'There is a park near my house.', vi: 'Có một công viên gần nhà tôi.' },
    { en: 'There are two banks on this street.', vi: 'Có hai ngân hàng trên con phố này.' },
    {
      en: 'There is some milk in the fridge.',
      vi: 'Có một ít sữa trong tủ lạnh.',
      note: '"Milk" không đếm được nên đi với "there is".',
    },
    { en: "There isn't a supermarket near here.", vi: 'Không có siêu thị nào gần đây.' },
    {
      en: "There aren't any chairs in the kitchen.",
      vi: 'Không có cái ghế nào trong bếp.',
      note: 'Câu phủ định số nhiều dùng "aren\'t any".',
    },
    {
      en: 'Is there a bank near here?',
      vi: 'Gần đây có ngân hàng không?',
      note: 'Trả lời: "Yes, there is." hoặc "No, there isn\'t."',
    },
    { en: 'Are there any students in the classroom?', vi: 'Trong lớp có học sinh nào không?' },
    {
      en: 'How many students are there in your class?',
      vi: 'Lớp bạn có bao nhiêu học sinh?',
      note: 'Trả lời bằng "There are...", không dùng "have".',
    },
    {
      en: 'There is a cafe on the corner. It is very small.',
      vi: 'Có một quán cà phê ở góc phố. Nó rất nhỏ.',
      note: 'Lần đầu dùng "there is"; lần sau dùng "it".',
    },
    {
      en: 'There is a table and two chairs in the kitchen.',
      vi: 'Trong bếp có một cái bàn và hai cái ghế.',
      note: 'Động từ chia theo danh từ đầu tiên "a table".',
    },
  ],
  mistakes: [
    {
      wrong: 'It has a park near my house.',
      right: 'There is a park near my house.',
      why: 'Tiếng Việt nói "gần nhà tôi có...". Tiếng Anh dùng "there is", không dùng "it has" khi lần đầu nói một thứ tồn tại.',
    },
    {
      wrong: 'In my room has a bed.',
      right: 'There is a bed in my room.',
      why: 'Không mở đầu bằng giới từ rồi dùng "has". "There is" đứng đầu câu; nơi chốn ở cuối.',
    },
    {
      wrong: 'Have many people in the park.',
      right: 'There are many people in the park.',
      why: 'Câu tiếng Anh cần chủ ngữ. "Có" ở đây là "there are", không phải "have".',
    },
    {
      wrong: 'There is many cars.',
      right: 'There are many cars.',
      why: '"Cars" là số nhiều nên dùng "there are".',
    },
    {
      wrong: 'Are there a bank near here?',
      right: 'Is there a bank near here?',
      why: '"A bank" là số ít nên dùng "is there".',
    },
    {
      wrong: 'How many students there are in your class?',
      right: 'How many students are there in your class?',
      why: 'Trong câu hỏi "how many", "are" đứng trước "there".',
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
          text: '___ a park near my house.',
          options: ['There is', 'There are', 'There have'],
          answer: 0,
          explain: '"A park" là số ít nên dùng "There is".',
        },
        {
          text: '___ two banks on this street.',
          options: ['There is', 'There are', 'There have'],
          answer: 1,
          explain: '"Two banks" là số nhiều nên dùng "There are".',
        },
        {
          text: '___ some milk in the fridge.',
          options: ['There is', 'There are', 'There have'],
          answer: 0,
          explain: '"Milk" không đếm được nên dùng "There is".',
        },
        {
          text: '___ any chairs in the kitchen?',
          options: ['Is there', 'Are there', 'Are they'],
          answer: 1,
          explain: '"Chairs" là số nhiều, câu hỏi dùng "Are there".',
        },
        {
          text: 'How many students ___ in your class?',
          options: ['is there', 'are there', 'there are'],
          answer: 1,
          explain: '"Students" là số nhiều; trong câu hỏi "are" đứng trước "there".',
        },
        {
          text: 'Trong phòng tôi có một cái giường.',
          options: ['In my room has a bed.', 'There is a bed in my room.', 'There are a bed in my room.'],
          answer: 1,
          explain: 'Tiếng Việt nói "trong phòng tôi có"; tiếng Anh dùng "There is ... in my room".',
        },
        {
          text: 'There ___ a table and two chairs in the kitchen.',
          options: ['is', 'are', 'have'],
          answer: 0,
          explain: 'Động từ chia theo danh từ đầu tiên "a table" (số ít).',
        },
        {
          text: 'There is a cafe on the corner. ___ very small.',
          options: ['It is', 'There is', 'They are'],
          answer: 0,
          explain: 'Khi nhắc lại quán cà phê, dùng "it", không lặp lại "there is".',
        },
      ],
    },
    {
      id: 'complete-sentences',
      title: 'Complete the sentences',
      instruction: 'Điền dạng đúng của "there is / there are" vào chỗ trống.',
      kind: 'gap',
      items: [
        {
          text: 'There [is] a small park behind my house.',
          cue: '(be)',
          explain: '"A small park" là số ít nên dùng "is".',
        },
        {
          text: 'There [are] three banks on this street.',
          cue: '(be)',
          explain: '"Three banks" là số nhiều nên dùng "are".',
        },
        {
          text: 'There [is] some milk in the fridge.',
          cue: '(be)',
          explain: '"Milk" không đếm được nên dùng "is".',
        },
        {
          text: "There [isn't|is not] a supermarket near my house.",
          cue: '(not be)',
          explain: 'Phủ định số ít: "is not" hoặc "isn\'t".',
        },
        {
          text: "There [aren't|are not] any chairs in the kitchen.",
          cue: '(not be)',
          explain: 'Phủ định số nhiều: "are not" hoặc "aren\'t".',
        },
        {
          text: 'How many students [are] there in your class?',
          cue: '(be)',
          explain: 'Câu hỏi số lượng dùng "are there"; "students" là số nhiều nên dùng "are".',
        },
        {
          text: 'There [is] a table and two chairs in the kitchen.',
          cue: '(be)',
          explain: 'Động từ chia theo danh từ đầu tiên "a table".',
        },
        {
          text: 'There [are] no eggs in the fridge.',
          cue: '(be)',
          explain: '"Eggs" là số nhiều nên dùng "are".',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về "there is / there are". Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'There is many cars on this street.',
          answers: ['There are many cars on this street.'],
          explain: '"Cars" số nhiều nên dùng "there are".',
        },
        {
          wrong: 'It has a park near my house.',
          answers: ['There is a park near my house.'],
          explain: 'Lần đầu nói một thứ tồn tại, dùng "there is", không dùng "it has".',
        },
        {
          wrong: 'In my room has a bed.',
          answers: ['There is a bed in my room.', 'My room has a bed.'],
          explain: 'Tiếng Việt nói "trong phòng tôi có"; tiếng Anh dùng "There is ... in my room" hoặc "My room has ...".',
        },
        {
          wrong: 'Have many people in the park.',
          answers: ['There are many people in the park.'],
          explain: 'Câu cần chủ ngữ; "có" ở đây là "there are", không phải "have".',
        },
        {
          wrong: 'There are a book on the table.',
          answers: ['There is a book on the table.'],
          explain: '"A book" là số ít nên dùng "there is".',
        },
        {
          wrong: 'Is there two banks on this street?',
          answers: ['Are there two banks on this street?'],
          explain: '"Two banks" là số nhiều nên dùng "are there".',
        },
      ],
    },
    {
      id: 'change-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu theo gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'There is a bank near my house.',
          cue: 'phủ định',
          answers: ["There isn't a bank near my house.", 'There is no bank near my house.'],
          explain: 'Phủ định của "there is" là "there isn\'t"; cũng có thể dùng "there is no" + danh từ.',
        },
        {
          text: 'There are two chairs in the kitchen.',
          cue: 'câu hỏi',
          answers: ['Are there two chairs in the kitchen?'],
          explain: 'Đảo "are" lên trước "there".',
        },
        {
          text: 'There are many students in the classroom.',
          cue: 'phủ định',
          answers: ["There aren't many students in the classroom."],
          explain: 'Số nhiều dùng "there aren\'t".',
        },
        {
          text: 'There is a table in the kitchen.',
          cue: 'two tables',
          answers: ['There are two tables in the kitchen.'],
          explain: '"Hai cái bàn" là số nhiều nên dùng "there are" và "tables".',
        },
        {
          text: 'The park has a small lake.',
          cue: 'there is',
          answers: ['There is a small lake in the park.', 'In the park, there is a small lake.', 'In the park there is a small lake.'],
          explain: 'Đổi "The park has..." thành "there is" + vật + nơi chốn.',
        },
        {
          text: 'There are some apples on the table.',
          cue: 'phủ định',
          answers: ["There aren't any apples on the table.", 'There are no apples on the table.'],
          explain: 'Câu phủ định số nhiều dùng "there aren\'t any" hoặc "there are no".',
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
          id: 'my-neighborhood',
          task: 'Viết 2–3 câu tả khu phố hoặc khu bạn sống. Dùng "there is" với số ít, "there are" với số nhiều và một câu phủ định.',
          target: 'there is / there are, affirmative and negative',
          model: "There is a small park near my house. There are two cafes on my street, but there isn't a supermarket.",
        },
        {
          id: 'my-room',
          task: 'Viết 2–3 câu về phòng của bạn. Dùng "there is / there are" và ít nhất một câu có danh sách hai thứ.',
          target: 'there is / there are with a list',
          model: "There is a bed and a desk in my room. There are two chairs near the window. There isn't a television in my room.",
        },
      ],
    },
  ],
  references: [
    {
      label: "British Council LearnEnglish — Using 'there is' and 'there are'",
      url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/using-there-there-are',
    },
    {
      label: "Cambridge Dictionary — There is, there's and there are",
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/there-is-there-are',
    },
    {
      label: 'British Council LearnEnglish Teens — There is / There are and It',
      url: 'https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/there/there-are-it',
    },
  ],
  ipa,
}
