import type { GrammarTopic } from '../types'
import { ipa } from './plural-countable.ipa'

export const pluralCountable: GrammarTopic = {
  id: 'plural-countable',
  summary:
    'Danh từ đếm được có dạng số nhiều (-s, -es, -ies, -ves) và đi với động từ số nhiều; danh từ không đếm được không có a/an và không có số nhiều.',
  theory: [
    {
      heading: 'Danh từ đếm được và không đếm được',
      text: 'Danh từ tiếng Anh chia làm hai loại. **Danh từ đếm được (countable noun)** là những thứ đếm được từng cái: **a book**, **two books**, **three chairs**. Chúng có **số ít (singular)** và **số nhiều (plural)**.\n\n**Danh từ không đếm được (uncountable noun)** là những thứ không đếm từng cái: **water**, **rice**, **money**, **information**, **advice**, **furniture**, **homework**, **news**, **bread**, **music**, **traffic**. Chúng **không đi với a/an** và **không có dạng số nhiều**: **water** (không phải _a water_, _waters_), **information** (không phải _informations_).\n\nTiếng Việt không đánh dấu số nhiều trên danh từ (_hai quyển sách_), nên người Việt hay quên thêm -s ở danh từ đếm được và hay thêm -s vào danh từ không đếm được.',
      table: {
        columns: ['Loại danh từ', 'Đặc điểm', 'Ví dụ'],
        rows: [
          ['Đếm được (countable)', 'Có số ít và số nhiều; đi với a/an và số đếm', 'a book → two books'],
          ['Không đếm được (uncountable)', 'Không có a/an, không thêm -s; đi với động từ số ít', 'water, rice, money'],
        ],
      },
      examples: [
        { en: 'She has two brothers.', vi: 'Cô ấy có hai anh trai.', note: '"Brothers" là danh từ đếm được ở số nhiều.' },
        { en: 'We need water.', vi: 'Chúng tôi cần nước.', note: 'Không nói "a water" hay "waters".' },
        { en: 'He gave me a lot of information.', vi: 'Anh ấy cho tôi rất nhiều thông tin.' },
      ],
    },
    {
      heading: 'Cách viết số nhiều: -s, -es, -ies, -ves',
      text: 'Khi danh từ đếm được ở số nhiều, ta thêm đuôi vào danh từ. Các quy tắc chính tả:\n\n- **-s** cho phần lớn danh từ: **books**, **cats**, **cars**.\n- **-es** sau **-s, -sh, -ch, -x**: **buses**, **dishes**, **watches**, **boxes**.\n- **phụ âm + y → -ies**: **city → cities**, **baby → babies**.\n- **nguyên âm + y → -s**: **day → days**, **boy → boys** (không phải _daies_).\n- **-f / -fe → -ves** với nhiều từ thông dụng: **knife → knives**, **leaf → leaves**, **wife → wives**, **shelf → shelves**. Một số từ chỉ thêm -s: **roof → roofs**.\n- Danh từ tận cùng bằng **-o**: phần lớn chỉ thêm **-s** (**photo → photos**, **piano → pianos**, **radio → radios**), nhưng vài từ thông dụng thêm **-es**: **potato → potatoes**, **tomato → tomatoes**, **hero → heroes**.\n\nTrong cụm danh từ, chỉ danh từ mới thêm -s: **two big boxes** (không phải _bigs boxes_).',
      table: {
        columns: ['Quy tắc', 'Cách viết', 'Ví dụ'],
        rows: [
          ['Phần lớn danh từ', 'thêm -s', 'book → books, cat → cats'],
          ['Tận cùng bằng -s, -sh, -ch, -x', 'thêm -es', 'bus → buses, box → boxes, watch → watches'],
          ['Phụ âm + y', 'đổi y thành -ies', 'city → cities, baby → babies'],
          ['Nguyên âm + y', 'thêm -s', 'day → days, boy → boys'],
          ['-f / -fe (nhiều từ thông dụng)', 'đổi thành -ves', 'knife → knives, leaf → leaves, wife → wives'],
          ['-o', 'phần lớn thêm -s; vài từ thêm -es', 'photo → photos, piano → pianos; potato → potatoes, tomato → tomatoes'],
        ],
      },
      examples: [
        { en: 'There are two buses outside.', vi: 'Có hai chiếc xe buýt ở ngoài.', note: 'bus → buses: thêm -es sau -s.' },
        { en: 'The babies are sleeping.', vi: 'Các em bé đang ngủ.', note: 'baby → babies: phụ âm + y → -ies.' },
        { en: 'The leaves turn brown in fall.', vi: 'Lá chuyển sang màu nâu vào mùa thu.', note: 'leaf → leaves: -f → -ves.' },
      ],
    },
    {
      heading: 'Số nhiều bất quy tắc và danh từ không đổi',
      text: 'Một số danh từ không thêm -s mà đổi hẳn từ, hoặc giữ nguyên ở số nhiều. Những từ này rất hay dùng nên phải nhớ:\n\n- **man → men**, **woman → women**, **child → children**.\n- **person → people**: **one person**, **two people**. **People** đã là số nhiều và đi với động từ số nhiều: **People are friendly.** (không phải _People is friendly_). Trong cách nói thường, không dùng _peoples_ cho nhiều người.\n- **foot → feet**, **tooth → teeth**, **mouse → mice**.\n- **sheep → sheep**, **fish → fish**: số ít và số nhiều giống nhau: **one sheep**, **two sheep**; **one fish**, **two fish**.',
      table: {
        columns: ['Số ít', 'Số nhiều'],
        rows: [
          ['man', 'men'],
          ['woman', 'women'],
          ['child', 'children'],
          ['person', 'people'],
          ['foot', 'feet'],
          ['tooth', 'teeth'],
          ['mouse', 'mice'],
          ['sheep', 'sheep'],
          ['fish', 'fish'],
        ],
      },
      examples: [
        { en: 'The children are in the yard.', vi: 'Bọn trẻ đang ở trong sân.' },
        { en: 'My grandfather lost two teeth last year.', vi: 'Năm ngoái ông tôi mất hai cái răng.' },
        { en: 'Three people are waiting outside.', vi: 'Ba người đang đợi ở ngoài.', note: '"People" là số nhiều, không thêm -s.' },
      ],
    },
    {
      heading: 'Danh từ luôn ở số nhiều: pants, jeans, glasses, scissors',
      text: 'Trong tiếng Anh Mỹ, một số danh từ chỉ đồ vật có hai phần luôn ở **số nhiều**: **pants**, **jeans**, **glasses** (kính), **scissors**. Chúng đi với động từ số nhiều: **My pants are new.** (không phải _My pants is new._).\n\nMuốn đếm, dùng **a pair of**: **a pair of pants**, **a pair of jeans**, **two pairs of glasses**. Chú ý **glasses** (kính) luôn số nhiều, còn **a glass** là một cái cốc: **a glass of water**.',
      table: {
        columns: ['Danh từ', 'Nghĩa', 'Ví dụ'],
        rows: [
          ['pants', 'quần dài', 'My pants are black.'],
          ['jeans', 'quần jeans', 'These jeans are new.'],
          ['glasses', 'kính', 'Her glasses are on the table.'],
          ['scissors', 'cái kéo', 'The scissors are sharp.'],
        ],
      },
      examples: [
        { en: 'My pants are black.', vi: 'Chiếc quần của tôi màu đen.', note: '"Pants" luôn số nhiều: "pants are".' },
        { en: 'These jeans are new.', vi: 'Chiếc quần jeans này mới.' },
        { en: 'Her glasses are on the table.', vi: 'Kính của cô ấy ở trên bàn.' },
      ],
    },
    {
      heading: 'Đếm danh từ không đếm được và hợp chủ ngữ – động từ',
      text: 'Để đếm danh từ không đếm được, ta dùng một **đơn vị** rồi đến **of + danh từ**: **a piece of information**, **a piece of advice**, **a piece of furniture**, **a glass of water**, **a bowl of rice**, **a loaf of bread**, **a cup of coffee**. Đơn vị này mới thêm -s: **two pieces of advice**, **three glasses of water**.\n\n**Hợp chủ ngữ và động từ (subject–verb agreement):**\n\n- Danh từ không đếm được → động từ **số ít**: **The news is good.**, **Money is not everything.**\n- Danh từ luôn số nhiều (pants, jeans, glasses, scissors) và **people** → động từ **số nhiều**: **My pants are new.**, **People are friendly.**\n- Sau **số đếm**, **many**, **a lot of**, danh từ đếm được ở **số nhiều**: **two books**, **many students**, **a lot of friends**.',
      table: {
        columns: ['Chủ ngữ', 'Động từ', 'Ví dụ'],
        rows: [
          ['Không đếm được: news, money, water', 'số ít (is, was)', 'The news is good.'],
          ['Luôn số nhiều: pants, jeans, glasses, scissors', 'số nhiều (are, were)', 'My pants are new.'],
          ['people', 'số nhiều (are)', 'People are friendly.'],
        ],
      },
      examples: [
        { en: 'Money is not everything.', vi: 'Tiền không phải là tất cả.', note: '"Money" không đếm được, đi với "is".' },
        { en: 'My scissors are very sharp.', vi: 'Cái kéo của tôi rất sắc.', note: '"Scissors" luôn số nhiều, đi với "are".' },
        { en: 'Many students are in the library.', vi: 'Nhiều sinh viên đang ở trong thư viện.', note: 'Sau "many", danh từ ở số nhiều.' },
      ],
    },
  ],
  examples: [
    { en: 'I have two brothers and one sister.', vi: 'Tôi có hai anh trai và một chị gái.' },
    { en: 'There are three boxes on the floor.', vi: 'Có ba cái hộp trên sàn nhà.', note: 'box → boxes: thêm -es sau -x.' },
    {
      en: 'My cousins live in two big cities.',
      vi: 'Anh chị em họ của tôi sống ở hai thành phố lớn.',
      note: 'city → cities: phụ âm + y → -ies.',
    },
    { en: 'We have two days off this week.', vi: 'Tuần này chúng tôi có hai ngày nghỉ.', note: 'day → days: nguyên âm + y → thêm -s.' },
    { en: 'The kitchen has two sharp knives.', vi: 'Nhà bếp có hai con dao sắc.', note: 'knife → knives: -fe → -ves.' },
    { en: 'The children are playing in the yard.', vi: 'Bọn trẻ đang chơi ở trong sân.', note: 'child → children.' },
    {
      en: 'There are five people in my family.',
      vi: 'Gia đình tôi có năm người.',
      note: '"People" là số nhiều của "person", đi với "are".',
    },
    {
      en: 'My new jeans are too long.',
      vi: 'Chiếc quần jeans mới của tôi quá dài.',
      note: 'Jeans luôn số nhiều: "jeans are", "a pair of jeans".',
    },
    { en: 'The news is good today.', vi: 'Hôm nay tin tức tốt.', note: '"News" không đếm được, đi với động từ số ít.' },
    {
      en: 'Can I have a glass of water, please?',
      vi: 'Cho tôi một cốc nước được không?',
      note: 'Nước không đếm được: đếm bằng "a glass of".',
    },
  ],
  mistakes: [
    {
      wrong: 'I have two book.',
      right: 'I have two books.',
      why: 'Tiếng Việt không thêm gì vào danh từ sau số đếm (_hai quyển sách_); tiếng Anh phải dùng số nhiều "books".',
    },
    {
      wrong: 'There are many student in the class.',
      right: 'There are many students in the class.',
      why: 'Sau "many", danh từ đếm được ở số nhiều, nên thêm -s: "students".',
    },
    {
      wrong: 'She gave me an advice.',
      right: 'She gave me a piece of advice.',
      why: '"Advice" không đếm được: không có "an advice". Muốn đếm thì dùng "a piece of advice".',
    },
    {
      wrong: 'I need more informations.',
      right: 'I need more information.',
      why: '"Information" không đếm được nên không có dạng số nhiều "informations".',
    },
    {
      wrong: 'The news are good.',
      right: 'The news is good.',
      why: '"News" là danh từ không đếm được, dù tận cùng bằng -s, nên đi với động từ số ít "is".',
    },
    {
      wrong: 'My pants is new.',
      right: 'My pants are new.',
      why: 'Trong tiếng Anh Mỹ, "pants" luôn ở số nhiều nên đi với "are".',
    },
  ],
  exercises: [
    {
      id: 'choose-form',
      title: 'Choose the right form',
      instruction: 'Chọn từ hoặc câu tiếng Anh đúng.',
      kind: 'choose',
      items: [
        {
          text: 'There are six ___ in the box.',
          options: ['watch', 'watches', 'watchs'],
          answer: 1,
          explain: 'Sau -ch, thêm -es: watch → watches.',
        },
        {
          text: 'My sister has two ___.',
          options: ['childs', 'children', 'childes'],
          answer: 1,
          explain: '"Child" có số nhiều bất quy tắc là "children".',
        },
        {
          text: 'We need more ___ before we decide.',
          options: ['information', 'informations', 'an information'],
          answer: 0,
          explain: '"Information" không đếm được: không có "informations" hay "an information".',
        },
        {
          text: 'The news ___ very good today.',
          options: ['are', 'is', 'be'],
          answer: 1,
          explain: '"News" không đếm được nên đi với "is".',
        },
        {
          text: 'I bought three ___ at the market.',
          options: ['potatos', 'potatoes', 'potato'],
          answer: 1,
          explain: 'potato → potatoes; sau "three" phải là số nhiều.',
        },
        {
          text: 'She cut the bread with two ___.',
          options: ['knifes', 'knives', 'knifs'],
          answer: 1,
          explain: 'knife → knives: -fe đổi thành -ves.',
        },
        {
          text: 'There are a lot of ___ in the park today.',
          options: ['person', 'people', 'peoples'],
          answer: 1,
          explain: '"People" là dạng số nhiều của "person"; không thêm -s.',
        },
        {
          text: 'We have two ___ off next week.',
          options: ['dayes', 'days', 'daies'],
          answer: 1,
          explain: 'day → days: nguyên âm + y thì chỉ thêm -s.',
        },
      ],
    },
    {
      id: 'gap-form',
      title: 'Complete the sentence',
      instruction: 'Điền dạng đúng của từ trong ngoặc vào chỗ trống.',
      kind: 'gap',
      items: [
        { text: 'There are two [boxes] on the shelf.', cue: '(box)', explain: 'box → boxes: thêm -es sau -x.' },
        { text: 'My cousins live in three big [cities].', cue: '(city)', explain: 'city → cities: phụ âm + y → -ies.' },
        { text: 'The tree has a lot of green [leaves].', cue: '(leaf)', explain: 'leaf → leaves: -f → -ves.' },
        {
          text: 'Two [sheep] are eating grass in the field.',
          cue: '(sheep)',
          explain: '"Sheep" giữ nguyên ở số nhiều.',
        },
        {
          text: 'My new pants [are] very comfortable.',
          cue: '(be)',
          explain: '"Pants" luôn số nhiều nên đi với "are".',
        },
        { text: 'The news [is] good today.', cue: '(be)', explain: '"News" không đếm được nên đi với "is".' },
        {
          text: 'She gave me two [pieces] of advice.',
          cue: '(piece)',
          explain: 'Đơn vị "piece" mới thêm -s; "advice" giữ nguyên.',
        },
        {
          text: 'There are many [students] in the library.',
          cue: '(student)',
          explain: 'Sau "many", danh từ đếm được ở số nhiều: students.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về số nhiều hoặc danh từ đếm được. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        { wrong: 'I have two book.', answers: ['I have two books.'], explain: 'Sau "two", danh từ phải ở số nhiều: books.' },
        {
          wrong: 'There are many student in the class.',
          answers: ['There are many students in the class.'],
          explain: 'Sau "many", thêm -s: students.',
        },
        {
          wrong: 'She gave me an advice.',
          answers: ['She gave me advice.', 'She gave me some advice.', 'She gave me a piece of advice.'],
          explain: '"Advice" không đếm được: bỏ "an", hoặc dùng "a piece of advice".',
        },
        {
          wrong: 'My pants is very dirty.',
          answers: ['My pants are very dirty.'],
          explain: '"Pants" luôn số nhiều nên dùng "are".',
        },
        { wrong: 'The news are bad.', answers: ['The news is bad.'], explain: '"News" không đếm được nên dùng "is".' },
        { wrong: 'He has three childs.', answers: ['He has three children.'], explain: 'Số nhiều của "child" là "children".' },
      ],
    },
    {
      id: 'change-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu theo gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'This box is heavy.',
          cue: 'số nhiều',
          answers: ['These boxes are heavy.'],
          explain: '"This" → "these", "box" → "boxes", "is" → "are".',
        },
        {
          text: 'The child is in the garden.',
          cue: 'số nhiều',
          answers: ['The children are in the garden.'],
          explain: '"Child" → "children" và "is" → "are".',
        },
        {
          text: 'My jeans are new.',
          cue: 'phủ định',
          answers: ['My jeans are not new.', "My jeans aren't new."],
          explain: 'Thêm "not" sau "are"; có thể viết tắt là "aren\'t".',
        },
        {
          text: 'The news is good.',
          cue: 'câu hỏi',
          answers: ['Is the news good?'],
          explain: 'Đảo "is" lên trước chủ ngữ "the news".',
        },
        {
          text: 'This knife is sharp.',
          cue: 'số nhiều',
          answers: ['These knives are sharp.'],
          explain: '"This" → "these", "knife" → "knives", "is" → "are".',
        },
        {
          text: 'The buses are late.',
          cue: 'số ít',
          answers: ['The bus is late.'],
          explain: '"Buses" → "bus" và "are" → "is".',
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
          id: 'my-family',
          task: 'Viết 3–4 câu về gia đình bạn: có bao nhiêu người, bao nhiêu anh chị em, và vài đồ vật trong nhà. Dùng ít nhất ba danh từ số nhiều viết đúng chính tả.',
          target: 'plural nouns with -s, -es, -ies, -ves',
          model: 'There are six people in my family. I have two brothers and one sister. Our house has three bedrooms and two bathrooms.',
        },
        {
          id: 'my-things',
          task: 'Viết 3–4 câu về quần áo và đồ dùng của bạn. Dùng ít nhất hai danh từ luôn ở số nhiều (pants, jeans, glasses, scissors) và một danh từ không đếm được với "a ... of".',
          target: 'plural-only nouns and uncountable nouns with a piece of / a glass of',
          model: 'My jeans are new, but my pants are old. My glasses are on the desk. I drink a glass of water every morning.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'British Council LearnEnglish — Nouns: countable and uncountable',
      url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/nouns-countable-uncountable',
    },
    {
      label: 'Cambridge Dictionary — Nouns: countable and uncountable',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/nouns-countable-and-uncountable',
    },
    {
      label: 'Cambridge Dictionary — Nouns: form',
      url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/nouns-form',
    },
  ],
  ipa,
}
