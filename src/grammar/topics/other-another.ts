import type { GrammarTopic } from '../types'
import { ipa } from './other-another.ipa'

export const otherAnother: GrammarTopic = {
  id: 'other-another',
  summary:
    'Another + danh từ số ít; other + danh từ số nhiều hoặc không đếm được; the other và the others chỉ phần còn lại, others chỉ những cái khác nói chung.',
  theory: [
    {
      heading: 'another + danh từ đếm được số ít',
      text: '**Another** = **an + other**, nên viết liền thành một từ: **another coffee**. Không viết _an other_, cũng không viết _the another_.\n\n**Another + danh từ đếm được số ít** (singular countable noun) có hai nghĩa:\n\n- **Thêm một cái nữa**: **Can I have another coffee?**\n- **Một cái khác**: **This book is boring. Let\'s read another one.**\n\n**Another** cũng đi với **số từ + danh từ số nhiều**: **another two weeks** (thêm hai tuần nữa), **another three chairs** (thêm ba cái ghế). Ở đây **another** nghĩa là "thêm", không phải "một cái khác".\n\nVì **another** đã có nghĩa "một", nó **không đi thẳng với danh từ số nhiều** (_another people_), trừ cấu trúc **another + số từ + danh từ số nhiều** ở trên; và nó **không đi với danh từ không đếm được** (_another information_).',
      table: {
        columns: ['Nghĩa', 'Ví dụ'],
        rows: [
          ['thêm một cái nữa', 'Can I have another coffee?'],
          ['một cái khác', "Let's try another restaurant."],
          ['thêm + số lượng', 'We need another two weeks.'],
        ],
      },
      examples: [
        { en: 'Can I have another coffee?', vi: 'Cho tôi thêm một ly cà phê nữa được không?' },
        { en: "Let's try another restaurant.", vi: 'Mình thử một nhà hàng khác đi.' },
        { en: 'We need another two weeks.', vi: 'Chúng tôi cần thêm hai tuần nữa.', note: '"Another" + số từ + danh từ số nhiều.' },
      ],
    },
    {
      heading: 'other + danh từ số nhiều hoặc không đếm được',
      text: '**Other + danh từ số nhiều** hoặc **other + danh từ không đếm được** (uncountable noun) nghĩa là _những người khác, những cái khác_ hoặc _thông tin khác_ — nói chung, không chỉ một nhóm cụ thể nào.\n\n- **Other people** are waiting outside.\n- Do you have any **other information**?\n\n**Other** (không có **the**) không đi với danh từ đếm được số ít: không nói _I want other book_. Ngoại lệ: khi đã có một từ hạn định đứng trước như **my, your, some, any, no, one** thì **other** đi được với danh từ số ít: **my other car**, **any other question**. Muốn nói "một quyển khác" thì dùng **another book**; muốn nói "quyển còn lại trong hai quyển" thì dùng **the other book**.\n\nKhi nói về một nhóm **đã biết**, ta thêm **the**: **the other students** (những học sinh còn lại). Không có **the** thì **other students** là "những học sinh khác" nói chung, không phải phần còn lại của nhóm đã nhắc.\n\nTiếng Việt dùng _khác_, _kia_, _những cái khác_ mà không đổi dạng theo số ít hay số nhiều, cũng không phân biệt nhóm đã biết hay chưa; vì vậy người Việt hay nhầm **another**, **other** và **the other**.',
      table: {
        columns: ['Theo sau', 'Ví dụ'],
        rows: [
          ['danh từ số nhiều', 'other people'],
          ['danh từ không đếm được', 'other information'],
        ],
      },
      examples: [
        { en: 'Other people are waiting outside.', vi: 'Những người khác đang đợi ở ngoài.' },
        {
          en: 'Do you have any other information about the trip?',
          vi: 'Bạn có thông tin nào khác về chuyến đi không?',
          note: 'Thông tin không đếm được nên dùng "other", không dùng "another".',
        },
      ],
    },
    {
      heading: 'the other: cái thứ hai và phần còn lại',
      text: '**The other + danh từ đếm được số ít** chỉ **cái thứ hai trong hai cái**, hoặc **cái cuối cùng còn lại** trong một nhóm. Khi danh từ đã rõ, **the other** có thể đứng một mình:\n\n- I have two brothers. One is a doctor, **the other** is a teacher.\n- **The other book** is on the shelf.\n\n**The other + danh từ số nhiều** chỉ **phần còn lại của một nhóm đã biết**:\n\n- Three students passed the test. **The other students** failed.\n\nPhải có **the** vì nhóm đã được xác định. Bỏ **the** thành **other students**, nghĩa đổi thành "những học sinh khác" nói chung.',
      table: {
        columns: ['Dạng', 'Nghĩa', 'Ví dụ'],
        rows: [
          ['the other + danh từ số ít', 'cái thứ hai trong hai cái; cái cuối cùng còn lại', 'The other book is on the shelf.'],
          ['the other + danh từ số nhiều', 'phần còn lại của nhóm đã biết', 'The other students failed.'],
        ],
      },
      examples: [
        {
          en: 'I have two brothers. One is a doctor, and the other is a teacher.',
          vi: 'Tôi có hai anh em trai. Một người là bác sĩ, người kia là giáo viên.',
          note: '"The other" = người thứ hai trong hai người.',
        },
        { en: 'The other book is on the shelf.', vi: 'Quyển sách còn lại ở trên giá.' },
        {
          en: 'Three students passed the test. The other students failed.',
          vi: 'Ba học sinh đỗ bài kiểm tra. Những học sinh còn lại thì trượt.',
          note: 'Nhóm học sinh đã biết nên phải có "the".',
        },
      ],
    },
    {
      heading: 'others, the others và each other',
      text: "**Others** và **the others** là **đại từ** (pronoun): chúng đứng một mình, **không có danh từ theo sau**.\n\n- **Others** = _những người hoặc cái khác_ nói chung: **Some people like tea, and others like coffee.**\n- **The others** = _những người hoặc cái còn lại_ trong một nhóm đã biết: **Tom is here, but where are the others?**\n\nKhông viết _others people_ hay _the others people_: **others** đã là số nhiều và đã thay cho danh từ.\n\nVới **một** cái, không dùng **other** một mình. Câu _I don't like this one. Give me other._ sai; phải nói **Give me another.** hoặc **Give me another one.**\n\n**Each other** nghĩa là _lẫn nhau_, dùng khi hai người hoặc hai nhóm làm cùng một việc cho nhau: **Anna and Mary help each other.**",
      table: {
        columns: ['Từ', 'Theo sau', 'Nghĩa', 'Ví dụ'],
        rows: [
          ['others', 'không có danh từ', 'những người hoặc cái khác nói chung', 'Others like coffee.'],
          ['the others', 'không có danh từ', 'những người hoặc cái còn lại trong nhóm đã biết', 'Where are the others?'],
          ['each other', 'không có danh từ', 'lẫn nhau', 'They help each other.'],
        ],
      },
      examples: [
        {
          en: 'Some people like tea, and others like coffee.',
          vi: 'Một số người thích trà, những người khác thích cà phê.',
          note: '"Others" đứng một mình, không có danh từ theo sau.',
        },
        {
          en: 'Tom is here, but where are the others?',
          vi: 'Tom ở đây, nhưng những người còn lại đâu?',
          note: '"The others" = phần còn lại của nhóm đã biết.',
        },
        { en: 'Anna and Mary help each other with their homework.', vi: 'Anna và Mary giúp nhau làm bài tập về nhà.' },
      ],
    },
  ],
  examples: [
    {
      en: 'Can I have another coffee?',
      vi: 'Cho tôi thêm một ly cà phê nữa được không?',
      note: '"Another" + danh từ đếm được số ít, nghĩa là thêm một cái nữa.',
    },
    { en: "Let's try another restaurant.", vi: 'Mình thử một nhà hàng khác đi.', note: '"Another" còn có nghĩa là một cái khác.' },
    {
      en: 'Do you have any other information about the trip?',
      vi: 'Bạn có thông tin nào khác về chuyến đi không?',
      note: '"Information" không đếm được nên dùng "other".',
    },
    { en: 'Other people are waiting outside.', vi: 'Những người khác đang đợi ở ngoài.' },
    {
      en: 'I have two brothers. One is a doctor, and the other is a teacher.',
      vi: 'Tôi có hai anh em trai. Một người là bác sĩ, người kia là giáo viên.',
      note: '"The other" = người thứ hai trong hai người.',
    },
    {
      en: 'Three students passed the test. The other students failed.',
      vi: 'Ba học sinh đỗ bài kiểm tra. Những học sinh còn lại thì trượt.',
      note: 'Nhóm học sinh đã biết nên phải có "the".',
    },
    {
      en: 'Some people like tea, and others like coffee.',
      vi: 'Một số người thích trà, những người khác thích cà phê.',
      note: '"Others" là đại từ số nhiều, không có danh từ theo sau.',
    },
    {
      en: 'Tom is here, but where are the others?',
      vi: 'Tom ở đây, nhưng những người còn lại đâu?',
      note: '"The others" = phần còn lại của nhóm đã biết.',
    },
    { en: 'We need another two weeks.', vi: 'Chúng tôi cần thêm hai tuần nữa.', note: '"Another" + số từ + danh từ số nhiều.' },
    {
      en: 'Anna and Mary help each other with their homework.',
      vi: 'Anna và Mary giúp nhau làm bài tập về nhà.',
      note: '"Each other" nghĩa là lẫn nhau.',
    },
  ],
  mistakes: [
    {
      wrong: 'Another people are waiting outside.',
      right: 'Other people are waiting outside.',
      why: '"Another" chỉ đi với danh từ đếm được số ít; "people" là số nhiều nên dùng "other".',
    },
    {
      wrong: 'Some people like tea. Others people like coffee.',
      right: 'Some people like tea. Others like coffee.',
      why: '"Others" đã là đại từ số nhiều, không đi với danh từ "people".',
    },
    {
      wrong: 'This shirt is too small. Can I try the another one?',
      right: 'This shirt is too small. Can I try another one?',
      why: '"Another" đã gồm "an + other", nên không đi với "the".',
    },
    {
      wrong: 'Can I have an other coffee?',
      right: 'Can I have another coffee?',
      why: '"An other" phải viết liền thành "another".',
    },
    {
      wrong: 'I do not like this one. Give me other.',
      right: 'I do not like this one. Give me another.',
      why: 'Với một cái, "other" không đứng một mình; dùng "another" hoặc "another one".',
    },
    {
      wrong: 'Three students passed. Other students failed.',
      right: 'Three students passed. The other students failed.',
      why: 'Nhóm đã biết nên phải có "the": "the other students" là những học sinh còn lại.',
    },
  ],
  exercises: [
    {
      id: 'choose-the-word',
      title: 'Choose the right word',
      instruction: 'Chọn từ đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: 'Can I have ___ cup of coffee, please?',
          options: ['other', 'another', 'the another'],
          answer: 1,
          explain: '"Cup" là danh từ đếm được số ít; "another cup" nghĩa là thêm một tách nữa.',
        },
        {
          text: 'Some people like tea, and ___ like coffee.',
          options: ['others', 'other', 'another'],
          answer: 0,
          explain: 'Đây là câu nói chung, không phải nhóm đã biết, nên dùng đại từ "others".',
        },
        {
          text: 'Mary has two cats. One is black, and ___ is white.',
          options: ['another', 'the other', 'others'],
          answer: 1,
          explain: '"The other" chỉ con mèo thứ hai trong hai con.',
        },
        {
          text: 'Three students passed the test. ___ students failed.',
          options: ['Another', 'Others', 'The other'],
          answer: 2,
          explain: 'Nhóm học sinh đã biết, nên dùng "the other" + danh từ số nhiều.',
        },
        {
          text: 'Do you have any ___ information about the course?',
          options: ['another', 'other', 'others'],
          answer: 1,
          explain: '"Information" không đếm được nên đi với "other", không đi với "another".',
        },
        {
          text: 'Tom is here, but where are ___?',
          options: ['the others', 'the other', 'other'],
          answer: 0,
          explain: '"The others" = những người còn lại trong nhóm đã biết.',
        },
        {
          text: 'This shirt is too small. Can I try ___ one?',
          options: ['the another', 'other', 'another'],
          answer: 2,
          explain: '"Another" đã gồm "an + other"; không có "the another".',
        },
        {
          text: 'We need ___ two weeks to finish the work.',
          options: ['other', 'others', 'another'],
          answer: 2,
          explain: '"Another + số từ + danh từ số nhiều" nghĩa là thêm hai tuần nữa.',
        },
      ],
    },
    {
      id: 'fill-the-gap',
      title: 'Fill in the gap',
      instruction: 'Gõ từ hoặc cụm từ với another hoặc other vào chỗ trống.',
      kind: 'gap',
      items: [
        {
          text: 'Can I have [another] cup of tea?',
          explain: '"Another" + danh từ đếm được số ít, nghĩa là thêm một cái nữa.',
        },
        {
          text: 'Some people like tea, and [others|other people] like coffee.',
          explain: '"Others" là đại từ số nhiều; "other people" cũng đúng vì "other" đi với danh từ số nhiều.',
        },
        {
          text: 'I have two sisters. One is a nurse, and [the other|the other one] is a teacher.',
          explain: '"The other" = người thứ hai trong hai người.',
        },
        {
          text: 'I know two of the students. I do not know [the other] students.',
          explain: 'Nhóm đã biết nên dùng "the other" + danh từ số nhiều.',
        },
        {
          text: 'Do you have any [other] information about the trip?',
          explain: '"Information" không đếm được nên dùng "other".',
        },
        {
          text: 'Tom is here, but where are [the others|the other people]?',
          explain: '"The others" = những người còn lại trong nhóm đã biết; "the other people" cũng đúng.',
        },
        {
          text: 'We need [another] two chairs for the guests.',
          explain: '"Another + số từ + danh từ số nhiều" = thêm hai cái ghế nữa.',
        },
        {
          text: 'Anna and Mary help [each other|one another] with their homework.',
          explain: '"Each other" nghĩa là lẫn nhau; "one another" cũng đúng.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có một lỗi với another hoặc other. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'I have two brothers. One is a doctor, other is a teacher.',
          answers: [
            'I have two brothers. One is a doctor, the other is a teacher.',
            'I have two brothers. One is a doctor, the other one is a teacher.',
            'I have two brothers. One is a doctor, and the other is a teacher.',
            'I have two brothers. One is a doctor, and the other one is a teacher.',
          ],
          explain: 'Người thứ hai trong hai người phải có "the": "the other" hoặc "the other one".',
        },
        {
          wrong: 'Some people like tea. Others people like coffee.',
          answers: ['Some people like tea. Others like coffee.', 'Some people like tea. Other people like coffee.'],
          explain: '"Others" đã là đại từ số nhiều, không đi với "people"; hoặc dùng "other people".',
        },
        {
          wrong: 'I do not like this one. Give me other.',
          answers: ['I do not like this one. Give me another.', 'I do not like this one. Give me another one.'],
          explain: 'Với một cái, "other" không đứng một mình; dùng "another" hoặc "another one".',
        },
        {
          wrong: 'Can I have an other coffee?',
          answers: ['Can I have another coffee?'],
          explain: '"An other" phải viết liền thành "another".',
        },
        {
          wrong: 'Another people are waiting outside.',
          answers: ['Other people are waiting outside.', 'Others are waiting outside.'],
          explain: '"People" là số nhiều nên dùng "other people" hoặc đại từ "others".',
        },
        {
          wrong: 'This shirt is too small. Can I try the another one?',
          answers: ['This shirt is too small. Can I try another one?', 'This shirt is too small. Can I try another?'],
          explain: '"Another" đã gồm "an + other", không đi với "the".',
        },
      ],
    },
    {
      id: 'rewrite-the-sentence',
      title: 'Rewrite the sentence',
      instruction: 'Viết lại câu theo gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'I need two more weeks.',
          cue: 'another',
          answers: ['I need another two weeks.'],
          explain: '"Another + số từ + danh từ số nhiều" = thêm hai tuần nữa.',
        },
        {
          text: 'Some people like tea. Some people like coffee.',
          cue: 'others',
          answers: [
            'Some people like tea, and others like coffee.',
            'Some people like tea; others like coffee.',
            'Some people like tea. Others like coffee.',
            'Some people like tea, others like coffee.',
          ],
          explain: 'Dùng "others" làm đại từ số nhiều để nối hai câu.',
        },
        {
          text: 'Three students passed. The rest of the students failed.',
          cue: 'the other',
          answers: ['Three students passed. The other students failed.'],
          explain: '"The other + danh từ số nhiều" = phần còn lại của nhóm đã biết.',
        },
        {
          text: 'Tom is here. Where are the rest of the people?',
          cue: 'the others',
          answers: ['Tom is here. Where are the others?'],
          explain: '"The others" thay cho "the rest of the people".',
        },
        {
          text: 'Anna helps Mary, and Mary helps Anna.',
          cue: 'each other',
          answers: ['Anna and Mary help each other.', 'Mary and Anna help each other.'],
          explain: '"Each other" nghĩa là lẫn nhau.',
        },
        {
          text: 'This coffee is cold. Can I have a different one?',
          cue: 'another',
          answers: [
            'This coffee is cold. Can I have another one?',
            'This coffee is cold. Can I have another?',
            'Can I have another one?',
            'Can I have another?',
          ],
          explain: '"Another" = một cái khác; "another one" thay cho "a different one".',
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
          id: 'two-things',
          task: 'Viết 2–3 câu về hai thứ bạn có, ví dụ hai người bạn hoặc hai cuốn sách. Dùng "one … the other …".',
          target: 'one … the other for the second of two',
          model: 'I have two bags. One is black, and the other is blue.',
        },
        {
          id: 'my-class',
          task: 'Viết 2–3 câu về một nhóm bạn trong lớp. Dùng "some … others …" và "the others".',
          target: 'some … others; the others as pronouns',
          model:
            'Some students in my class like soccer, and others like basketball. I know two of them well, but I do not know the others.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Other, others, the other or another?',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/other-others-the-other-or-another',
    },
    {
      label: 'Cambridge Dictionary — Another or other?',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/another-or-other',
    },
    {
      label: 'Cambridge Dictionary — Other',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/determiners-other',
    },
  ],
  ipa,
}
