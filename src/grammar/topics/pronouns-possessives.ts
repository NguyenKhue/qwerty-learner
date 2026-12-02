import type { GrammarTopic } from '../types'
import { ipa } from './pronouns-possessives.ipa'

export const pronounsPossessives: GrammarTopic = {
  id: 'pronouns-possessives',
  summary:
    'Đại từ nhân xưng đứng trước động từ (I, he, she…), đại từ tân ngữ đứng sau động từ hay giới từ (me, him…), còn từ sở hữu đứng trước danh từ (my, your…) hoặc đứng một mình (mine, yours…).',
  theory: [
    {
      heading: 'Đại từ chủ ngữ: đứng trước động từ',
      text: 'Đại từ nhân xưng chủ ngữ (subject pronoun) thay cho người hay vật **làm hành động**, và đứng **trước động từ**: **I**, **you**, **he**, **she**, **it**, **we**, **they**.\n\nTiếng Việt dùng một từ cho cả chủ ngữ và tân ngữ (_tôi_), nên người học hay giữ nguyên dạng khi đổi vị trí. Tiếng Anh đổi dạng: **She likes me.** chứ không phải _She likes I._\n\n**You** dùng cho cả một người và nhiều người; **they** dùng cho người và vật số nhiều. Khác tiếng Việt, câu tiếng Anh luôn cần chủ ngữ: **He is my brother.**',
      table: {
        columns: ['Chủ ngữ', 'Dùng cho', 'Ví dụ'],
        rows: [
          ['I', 'người nói', 'I am ready.'],
          ['you', 'người nghe (một hay nhiều người)', 'You are kind.'],
          ['he', 'một người nam', 'He is my brother.'],
          ['she', 'một người nữ', 'She is a doctor.'],
          ['it', 'một vật, một việc', 'It is cold.'],
          ['we', 'người nói và người khác', 'We are at home.'],
          ['they', 'nhiều người hay nhiều vật', 'They are teachers.'],
        ],
      },
      examples: [
        { en: 'She works in a bank.', vi: 'Cô ấy làm việc ở một ngân hàng.' },
        { en: 'They live near my house.', vi: 'Họ sống gần nhà tôi.', note: '"They" là chủ ngữ số nhiều.' },
        { en: 'It is very cold today.', vi: 'Hôm nay trời rất lạnh.', note: 'Câu nào cũng cần chủ ngữ; ở đây dùng "it".' },
      ],
    },
    {
      heading: 'Đại từ tân ngữ: sau động từ hoặc giới từ',
      text: 'Đại từ nhân xưng tân ngữ (object pronoun) thay cho người hay vật **nhận hành động**. Nó đứng **sau động từ** hoặc **sau giới từ** (in, on, at, with, for, to…): **me**, **you**, **him**, **her**, **it**, **us**, **them**.\n\n- Sau động từ: **She called me.**, **I know them.**\n- Sau giới từ: **Come with us.**, **This gift is for her.**\n\n**You** và **it** không đổi dạng. Các từ còn lại đổi: _I → me_, _he → him_, _she → her_, _we → us_, _they → them_.',
      table: {
        columns: ['Chủ ngữ', 'Tân ngữ', 'Ví dụ'],
        rows: [
          ['I', 'me', 'She called me.'],
          ['you', 'you', 'I called you.'],
          ['he', 'him', 'I know him.'],
          ['she', 'her', 'Come with her.'],
          ['it', 'it', 'I like it.'],
          ['we', 'us', 'Come with us.'],
          ['they', 'them', 'I know them.'],
        ],
      },
      examples: [
        { en: 'She called me last night.', vi: 'Cô ấy gọi tôi tối qua.', note: 'Sau động từ "called" dùng "me".' },
        { en: 'Come with us.', vi: 'Đi với chúng tôi đi.', note: 'Sau giới từ "with" dùng "us".' },
        { en: "I don't know them.", vi: 'Tôi không biết họ.' },
      ],
    },
    {
      heading: 'Từ sở hữu: trước danh từ và đứng một mình',
      text: "Từ sở hữu cho biết ai là chủ của vật. Có hai loại:\n\n- **Tính từ sở hữu** (possessive adjective/determiner) đứng **trước danh từ**: **my**, **your**, **his**, **her**, **its**, **our**, **their**. Ví dụ: **my book**, **their house**.\n- **Đại từ sở hữu** (possessive pronoun) đứng **một mình**, không có danh từ theo sau: **mine**, **yours**, **his**, **hers**, **ours**, **theirs**. Ví dụ: **This book is mine.**\n\nTiếng Việt nói _sách của tôi_: chủ sở hữu đứng **sau** vật. Tiếng Anh đặt từ sở hữu **trước** danh từ: **my book**, không phải _the book of me_.\n\nĐại từ sở hữu **không có dấu lược**: **hers**, **yours**, **theirs** (không phải _her's_, _your's_). **His** giữ nguyên ở cả hai loại. **It** không có đại từ sở hữu đứng một mình; chỉ dùng **its** + danh từ: **its name**.",
      table: {
        columns: ['Chủ ngữ', 'Tính từ sở hữu + danh từ', 'Đại từ sở hữu'],
        rows: [
          ['I', 'my book', 'mine'],
          ['you', 'your book', 'yours'],
          ['he', 'his book', 'his'],
          ['she', 'her book', 'hers'],
          ['it', 'its name', '—'],
          ['we', 'our book', 'ours'],
          ['they', 'their book', 'theirs'],
        ],
      },
      examples: [
        {
          en: 'My brother lives in a small town.',
          vi: 'Anh trai tôi sống ở một thị trấn nhỏ.',
          note: '"My" đứng trước danh từ "brother".',
        },
        { en: 'Their house is near the park.', vi: 'Nhà của họ ở gần công viên.' },
        { en: 'This book is mine.', vi: 'Cuốn sách này là của tôi.', note: '"Mine" đứng một mình, thay cho "my book".' },
      ],
    },
    {
      heading: "his / her theo người sở hữu; 's và s'",
      text: "**His** hay **her** phụ thuộc vào **người sở hữu**, không phụ thuộc vào vật được sở hữu: **Tom and his sister** (Tom là nam → his), **Anna and her brother** (Anna là nữ → her). Người học hay chọn **his/her** theo vật được sở hữu (_Anna and his brother_ vì _brother_ là nam): đó là lỗi.\n\nSở hữu cách (possessive **'s**) đứng sau danh từ chỉ người sở hữu: **Tom's car**, **my sister's room**. Danh từ số nhiều đã có **-s** thì chỉ thêm dấu lược: **my parents' house**, **the students' books**. Danh từ số nhiều bất quy tắc không có -s thì thêm **'s**: **the children's room**, **women's clothes**.\n\nVới vật, tiếng Anh thường dùng **of**: **the color of the car**; với người thì dùng **'s**.",
      examples: [
        { en: 'Tom and his sister are here.', vi: 'Tom và em gái anh ấy đang ở đây.', note: '"His" theo Tom (nam).' },
        { en: 'Anna and her brother are students.', vi: 'Anna và anh trai cô ấy là sinh viên.', note: '"Her" theo Anna (nữ).' },
        { en: "My parents' house is very old.", vi: 'Nhà của bố mẹ tôi rất cũ.', note: 'Danh từ số nhiều có -s: chỉ thêm dấu lược.' },
      ],
    },
    {
      heading: "its hay it's; I hay me sau and",
      text: "**Its** là từ sở hữu: **The dog likes its food.** **It's** là viết tắt của **it is** hoặc **it has**: **It's cold.** Không có dấu lược trong **its**.\n\nKhi nói về mình và người khác, dùng **I** nếu là **chủ ngữ**: **My friend and I went to the store.** Dùng **me** nếu là **tân ngữ**, sau động từ hay giới từ: **between you and me**, **She sat between him and me.** Cách nói _Me and him went…_ chỉ dùng trong khẩu ngữ thân mật, không dùng trong bài viết.\n\nĐại từ phản thân (reflexive pronoun: myself, yourself…) chỉ dùng khi chủ ngữ và tân ngữ là cùng một người: **I hurt myself.**",
      examples: [
        { en: 'The cat is looking for its toy.', vi: 'Con mèo đang tìm đồ chơi của nó.', note: '"Its" là sở hữu, không có dấu lược.' },
        { en: "It's very hot today.", vi: 'Hôm nay trời rất nóng.', note: '"It\'s" = "it is".' },
        { en: 'This is between you and me.', vi: 'Chuyện này chỉ giữa bạn và tôi.', note: 'Sau giới từ "between" dùng "me".' },
      ],
    },
  ],
  examples: [
    { en: 'He is my best friend.', vi: 'Anh ấy là bạn thân nhất của tôi.' },
    { en: 'We study English every day.', vi: 'Chúng tôi học tiếng Anh mỗi ngày.' },
    { en: 'I saw her at the store.', vi: 'Tôi thấy cô ấy ở cửa hàng.', note: 'Sau động từ "saw" dùng "her".' },
    { en: 'Please sit with me.', vi: 'Hãy ngồi với tôi.', note: 'Sau giới từ "with" dùng "me".' },
    { en: 'Your bag is on the table.', vi: 'Túi của bạn ở trên bàn.' },
    { en: 'Their car is very old.', vi: 'Xe của họ rất cũ.' },
    { en: 'This pen is mine.', vi: 'Cây bút này là của tôi.', note: '"Mine" đứng một mình.' },
    { en: 'That bag is hers.', vi: 'Cái túi đó là của cô ấy.', note: '"Hers" không có dấu lược.' },
    { en: 'John and his brother play soccer.', vi: 'John và anh trai anh ấy chơi bóng đá.', note: '"His" theo John (nam).' },
    { en: 'The dog is eating its food.', vi: 'Con chó đang ăn thức ăn của nó.', note: '"Its" là sở hữu, không phải "it\'s".' },
  ],
  mistakes: [
    {
      wrong: 'I love she.',
      right: 'I love her.',
      why: 'Sau động từ "love" phải dùng đại từ tân ngữ "her", không dùng "she".',
    },
    {
      wrong: 'Him is my friend.',
      right: 'He is my friend.',
      why: 'Trước động từ "is" phải dùng đại từ chủ ngữ "He".',
    },
    {
      wrong: 'This is the book of me.',
      right: 'This is my book.',
      why: 'Tiếng Việt đặt chủ sở hữu sau vật ("sách của tôi"), tiếng Anh đặt tính từ sở hữu trước danh từ.',
    },
    {
      wrong: "This book is her's.",
      right: 'This book is hers.',
      why: 'Đại từ sở hữu không có dấu lược: "hers", "yours", "theirs".',
    },
    {
      wrong: "The dog is eating it's food.",
      right: 'The dog is eating its food.',
      why: '"Its" là sở hữu; "it\'s" là viết tắt của "it is".',
    },
    {
      wrong: 'My mother is a nurse. He works at a hospital.',
      right: 'My mother is a nurse. She works at a hospital.',
      why: 'Khi nói nhanh, người học hay nhầm "he" và "she". Mẹ là nữ nên dùng "she".',
    },
  ],
  exercises: [
    {
      id: 'choose-pronoun',
      title: 'Choose the right pronoun',
      instruction: 'Chọn từ đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: '___ is my best friend.',
          options: ['Him', 'He', 'His'],
          answer: 1,
          explain: 'Trước động từ "is" cần đại từ chủ ngữ "He".',
        },
        {
          text: 'I love ___ very much.',
          options: ['she', 'her', 'hers'],
          answer: 1,
          explain: 'Sau động từ "love" dùng đại từ tân ngữ "her".',
        },
        {
          text: 'This is ___ book.',
          options: ['my', 'mine', 'me'],
          answer: 0,
          explain: 'Trước danh từ "book" dùng tính từ sở hữu "my".',
        },
        {
          text: 'That car is ___.',
          options: ['her', 'hers', 'she'],
          answer: 1,
          explain: 'Đứng một mình, không có danh từ sau, dùng "hers".',
        },
        {
          text: 'Come to the park with ___.',
          options: ['we', 'us', 'our'],
          answer: 1,
          explain: 'Sau giới từ "with" dùng đại từ tân ngữ "us".',
        },
        {
          text: 'Mary is a girl. ___ brother is a doctor.',
          options: ['His', 'Her', 'Hers'],
          answer: 1,
          explain: '"Mary" là nữ nên dùng "Her" cho người sở hữu.',
        },
        {
          text: 'The dog is eating ___ food.',
          options: ["it's", 'its', 'it'],
          answer: 1,
          explain: '"Its" là sở hữu; "it\'s" = "it is".',
        },
        {
          text: 'My friend and ___ went to the store.',
          options: ['me', 'I', 'my'],
          answer: 1,
          explain: 'Đây là chủ ngữ của "went", nên dùng "I".',
        },
      ],
    },
    {
      id: 'gap-pronoun',
      title: 'Fill in the pronoun',
      instruction: 'Điền đại từ hoặc từ sở hữu đúng vào chỗ trống.',
      kind: 'gap',
      items: [
        { text: '[I] am a student.', cue: '(chủ ngữ)', explain: '"I" là chủ ngữ, đi với "am".' },
        { text: 'She called [me] last night.', cue: '(tôi)', explain: 'Sau động từ "called" dùng "me".' },
        { text: 'Please come with [us].', cue: '(chúng tôi)', explain: 'Sau giới từ "with" dùng "us".' },
        { text: 'This is [my] new car.', cue: '(của tôi)', explain: 'Trước danh từ "car" dùng tính từ sở hữu "my".' },
        {
          text: 'This book is not yours. It is [mine].',
          cue: '(của tôi)',
          explain: '"Mine" đứng một mình, thay cho "my book".',
        },
        { text: 'Is that car [yours]?', cue: '(của bạn)', explain: 'Đại từ sở hữu "yours" đứng một mình.' },
        { text: 'Anna loves [her] brother very much.', cue: '(của Anna)', explain: '"Anna" là nữ nên dùng "her".' },
        { text: 'The cat is looking for [its] toy.', cue: '(của nó)', explain: '"Its" là sở hữu của "the cat".' },
      ],
    },
    {
      id: 'fix-pronoun',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có một lỗi về đại từ hoặc từ sở hữu. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        { wrong: 'I love she.', answers: ['I love her.'], explain: 'Sau động từ "love" dùng đại từ tân ngữ "her".' },
        { wrong: 'Him is my friend.', answers: ['He is my friend.'], explain: 'Trước động từ "is" dùng đại từ chủ ngữ "He".' },
        {
          wrong: 'This is the book of me.',
          answers: ['This is my book.'],
          explain: 'Tính từ sở hữu "my" đứng trước danh từ "book".',
        },
        {
          wrong: "This book is her's.",
          answers: ['This book is hers.'],
          explain: 'Đại từ sở hữu "hers" không có dấu lược.',
        },
        {
          wrong: "The dog is eating it's food.",
          answers: ['The dog is eating its food.'],
          explain: '"Its" là sở hữu; "it\'s" là "it is".',
        },
        {
          wrong: 'I saw Anna and his brother.',
          answers: ['I saw Anna and her brother.'],
          explain: '"Her" theo Anna (nữ), không theo "brother".',
        },
      ],
    },
    {
      id: 'transform-pronoun',
      title: 'Rewrite the sentence',
      instruction: 'Viết lại câu theo gợi ý, dùng đại từ hoặc từ sở hữu đúng.',
      kind: 'transform',
      items: [
        {
          text: 'She called Tom.',
          cue: 'thay Tom bằng đại từ tân ngữ',
          answers: ['She called him.'],
          explain: 'Tom là tân ngữ, thay bằng "him".',
        },
        {
          text: 'I know Anna.',
          cue: 'thay Anna bằng đại từ tân ngữ',
          answers: ['I know her.'],
          explain: 'Anna là tân ngữ, thay bằng "her".',
        },
        {
          text: 'This book belongs to me.',
          cue: 'dùng mine',
          answers: ['This book is mine.'],
          explain: '"Mine" thay cho "my book", đứng một mình.',
        },
        {
          text: 'This is the room of Anna.',
          cue: "dùng 's",
          answers: ["This is Anna's room."],
          explain: "Thêm 's sau tên người sở hữu.",
        },
        {
          text: 'This is the house of my parents.',
          cue: "dùng s'",
          answers: ["This is my parents' house."],
          explain: "Danh từ số nhiều có -s: chỉ thêm dấu lược sau 'parents'.",
        },
        {
          text: 'This is between you and I.',
          cue: 'sửa đại từ sau giới từ',
          answers: ['This is between you and me.'],
          explain: 'Sau giới từ "between" dùng "me".',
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
          id: 'introduce-family',
          task: 'Viết 2–3 câu giới thiệu một người trong gia đình bạn. Dùng một đại từ chủ ngữ, một tính từ sở hữu (my, his, her, their) và một đại từ sở hữu (mine, yours, his, hers).',
          target: 'subject pronouns and possessives',
          model: 'This is my brother. He is a teacher, and that car is his.',
        },
        {
          id: 'my-things',
          task: 'Viết 2–3 câu về đồ vật của bạn và của một người khác. Dùng ít nhất một tính từ sở hữu trước danh từ và một đại từ sở hữu đứng một mình.',
          target: 'possessive adjectives and possessive pronouns',
          model: 'My bag is black. Your bag is blue, and mine is heavier.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Pronouns: personal (I, me, you, him, it, they, etc.)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/pronouns-personal-i-me-you-him-it-they-etc',
    },
    {
      label: 'Cambridge Dictionary — Pronouns: possessive (my, mine, your, yours, etc.)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/pronouns-possessive-my-mine-your-yours-etc',
    },
    {
      label: 'British Council LearnEnglish Teens — Personal pronouns and possessives',
      url: 'https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/personal-pronouns-possessives',
    },
  ],
  ipa,
}
