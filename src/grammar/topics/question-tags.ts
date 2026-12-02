import type { GrammarTopic } from '../types'
import { ipa } from './question-tags.ipa'

export const questionTags: GrammarTopic = {
  id: 'question-tags',
  summary: 'Câu hỏi đuôi (question tag) = trợ động từ + đại từ; câu khẳng định đi với đuôi phủ định và ngược lại.',
  theory: [
    {
      heading: 'Câu hỏi đuôi là gì?',
      text: "Câu hỏi đuôi (question tag) là một cụm ngắn gắn vào cuối câu để xác nhận thông tin hoặc tìm sự đồng ý của người nghe. Nó gồm **trợ động từ (auxiliary) hoặc động từ khuyết thiếu (modal) + đại từ chủ ngữ**: **You're tired, aren't you?**\n\nQuy tắc chính là **trái dấu**: câu khẳng định đi với đuôi phủ định, câu phủ định đi với đuôi khẳng định. Trợ động từ ở đuôi lấy đúng trợ động từ của câu (**be**, **have**, **can**, **will**…).\n\nĐuôi cùng dấu (**So you're tired, are you?**) dùng để phản ứng, không thuộc bài này.",
      table: {
        columns: ['Loại câu', 'Công thức của đuôi', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'trợ động từ + not + đại từ', "You're tired, aren't you?"],
          ['Phủ định', 'trợ động từ + đại từ', "They haven't left, have they?"],
          ['Có can, will, should…', 'modal + not + đại từ', "She can swim, can't she?"],
          ['Không có trợ động từ', 'do / does / did + not + đại từ', "You like coffee, don't you?"],
        ],
      },
      examples: [
        { en: "You're tired, aren't you?", vi: 'Bạn mệt rồi, đúng không?', note: 'Khẳng định → đuôi phủ định.' },
        { en: "We don't need help, do we?", vi: 'Chúng ta không cần giúp đỡ, phải không?', note: 'Phủ định → đuôi khẳng định.' },
        { en: "You can drive, can't you?", vi: 'Bạn biết lái xe, phải không?' },
      ],
    },
    {
      heading: 'Không có trợ động từ: do, does, did',
      text: "Khi câu chỉ có động từ thường, ta mượn **do / does / did** làm trợ động từ cho đuôi:\n\n- **I / you / we / they** và danh từ số nhiều: **do**. **You like coffee, don't you?**\n- **he / she / it** và danh từ số ít: **does**. **He works here, doesn't he?**\n- **Quá khứ đơn**, mọi chủ ngữ: **did**. **He went home, didn't he?**\n\nĐuôi chỉ lặp lại **thì** qua do/does/did, không lặp lại động từ chính: **He went home, didn't he?** (không phải _didn't he went_).",
      examples: [
        { en: "You like coffee, don't you?", vi: 'Bạn thích cà phê, đúng không?' },
        { en: "He works here, doesn't he?", vi: 'Anh ấy làm việc ở đây, phải không?' },
        { en: "He went home, didn't he?", vi: 'Anh ấy đã về nhà, phải không?', note: 'Quá khứ "went" nên đuôi dùng "did".' },
      ],
    },
    {
      heading: 'Đại từ trong đuôi và there',
      text: "Chủ ngữ trong đuôi **luôn là đại từ (pronoun)**, không lặp lại danh từ: **Anna is here, isn't she?** (không phải _isn't Anna_). Với hai người trở lên, dùng **they**: **Tom and Mary are late, aren't they?**\n\nVới **there is / there are**, đuôi giữ **there**: **There's a problem, isn't there?** / **There are two seats left, aren't there?**\n\nĐại từ phải khớp chủ ngữ: **he / she / it**, **we / they**, **I**. Riêng **I am** có đuôi riêng, xem phần sau.",
      examples: [
        { en: "Anna is here, isn't she?", vi: 'Anna ở đây, phải không?', note: 'Danh từ "Anna" thành đại từ "she".' },
        { en: "Tom and Mary are late, aren't they?", vi: 'Tom và Mary đến muộn, phải không?', note: 'Hai người → "they".' },
        { en: "There's a problem, isn't there?", vi: 'Có một vấn đề, phải không?', note: 'Giữ "there" trong đuôi.' },
      ],
    },
    {
      heading: 'Trường hợp đặc biệt',
      text: "- **I am** → **aren't I?**: **I'm late, aren't I?**\n- **Let's** → **shall we?**: **Let's go, shall we?**\n- **Câu mệnh lệnh (imperative)** → **will you?**: **Close the door, will you?**\n\nCác từ **never, nobody, nothing, no one, hardly** làm câu mang nghĩa phủ định, nên đuôi ở dạng **khẳng định**: **You never call, do you?** **Nobody knows the answer, do they?**",
      examples: [
        { en: "I'm late, aren't I?", vi: 'Tôi muộn rồi, phải không?', note: "Tiếng Anh không có amn't; dùng aren't I." },
        { en: "Let's go, shall we?", vi: 'Chúng ta đi nhé?' },
        { en: 'You never call, do you?', vi: 'Bạn chẳng bao giờ gọi cho tôi, phải không?', note: '"Never" làm câu thành phủ định.' },
      ],
    },
    {
      heading: 'Ngữ điệu, trả lời ngắn, Anh – Mỹ',
      text: "**Ngữ điệu (intonation)**: xuống giọng ở cuối đuôi khi bạn đã biết câu trả lời và chỉ muốn người nghe đồng ý; lên giọng khi bạn thật sự hỏi vì chưa chắc.\n\nTrả lời ngắn bằng **yes / no + đại từ + trợ động từ**, giống câu hỏi yes/no: **Yes, I am.** / **No, I'm not.** Không lặp lại phần đuôi trong câu trả lời.\n\nCâu hỏi đuôi phổ biến trong tiếng Anh–Anh hơn tiếng Anh–Mỹ. Trong khẩu ngữ, người Mỹ thường dùng **right?** thay cho đuôi: **You're coming, right?**",
      examples: [
        { en: "You're coming, right?", vi: 'Bạn sẽ đến, đúng không?', note: 'Cách nói thân mật của người Mỹ.' },
        {
          en: "You didn't tell her, did you?",
          vi: 'Bạn chưa nói với cô ấy, phải không?',
          note: 'Lên giọng khi thật sự muốn biết câu trả lời.',
        },
      ],
    },
  ],
  examples: [
    { en: "You're tired, aren't you?", vi: 'Bạn mệt rồi, đúng không?', note: 'Câu khẳng định → đuôi phủ định.' },
    { en: "She can swim, can't she?", vi: 'Cô ấy biết bơi, phải không?' },
    { en: "They haven't left, have they?", vi: 'Họ chưa đi, phải không?', note: 'Câu phủ định → đuôi khẳng định.' },
    { en: "You like coffee, don't you?", vi: 'Bạn thích cà phê, đúng không?', note: 'Không có trợ động từ → mượn "do".' },
    { en: "He went home, didn't he?", vi: 'Anh ấy đã về nhà, phải không?', note: 'Quá khứ đơn → "did".' },
    { en: "Anna is here, isn't she?", vi: 'Anna ở đây, phải không?', note: 'Danh từ → đại từ "she".' },
    { en: "There's a problem, isn't there?", vi: 'Có một vấn đề, phải không?', note: "There is đi với đuôi isn't there." },
    { en: "I'm late, aren't I?", vi: 'Tôi muộn rồi, phải không?', note: "Đuôi của I am là aren't I." },
    { en: "Let's go, shall we?", vi: 'Chúng ta đi nhé?', note: "Let's đi với shall we." },
    {
      en: 'Nobody knows the answer, do they?',
      vi: 'Không ai biết câu trả lời, phải không?',
      note: '"Nobody" làm câu thành phủ định → đuôi khẳng định.',
    },
  ],
  mistakes: [
    {
      wrong: "You're tired, isn't it?",
      right: "You're tired, aren't you?",
      why: 'Đuôi phải dùng đại từ khớp với chủ ngữ you; it chỉ dùng khi chủ ngữ là it hoặc một vật.',
    },
    {
      wrong: 'She can swim, can she?',
      right: "She can swim, can't she?",
      why: 'Câu khẳng định phải đi với đuôi phủ định.',
    },
    {
      wrong: "You like coffee, aren't you?",
      right: "You like coffee, don't you?",
      why: 'Like là động từ thường, không có trợ động từ be; phải mượn do cho đuôi.',
    },
    {
      wrong: "He went home, doesn't he?",
      right: "He went home, didn't he?",
      why: 'Câu ở quá khứ đơn (went) nên đuôi dùng did.',
    },
    {
      wrong: "Anna is here, isn't Anna?",
      right: "Anna is here, isn't she?",
      why: 'Đuôi không lặp lại danh từ riêng; thay bằng đại từ she.',
    },
    {
      wrong: "You never call, don't you?",
      right: 'You never call, do you?',
      why: 'Never đã làm câu thành phủ định, nên đuôi phải ở dạng khẳng định.',
    },
  ],
  exercises: [
    {
      id: 'choose-tag',
      title: 'Choose the right tag',
      instruction: 'Chọn câu hỏi đuôi đúng cho mỗi câu.',
      kind: 'choose',
      items: [
        {
          text: "You're tired, ___?",
          options: ["aren't you", 'are you', "isn't it"],
          answer: 0,
          explain: "Câu khẳng định với you nên đuôi phủ định là aren't you.",
        },
        {
          text: 'She can swim, ___?',
          options: ['can she', "can't she", "doesn't she"],
          answer: 1,
          explain: "Câu khẳng định nên đuôi phủ định: can't she.",
        },
        {
          text: "They haven't left, ___?",
          options: ['have they', "haven't they", 'did they'],
          answer: 0,
          explain: 'Câu phủ định nên đuôi khẳng định: have they.',
        },
        {
          text: 'You like coffee, ___?',
          options: ["don't you", 'do you', "aren't you"],
          answer: 0,
          explain: 'Like là động từ thường nên mượn do cho đuôi.',
        },
        {
          text: 'He went home, ___?',
          options: ["didn't he", "doesn't he", 'did he'],
          answer: 0,
          explain: 'Went ở quá khứ nên đuôi dùng did.',
        },
        {
          text: "There's a problem, ___?",
          options: ["isn't there", "isn't it", 'is there'],
          answer: 0,
          explain: "Với there is, đuôi giữ there: isn't there.",
        },
        {
          text: "I'm late, ___?",
          options: ["aren't I", "amn't I", 'am I'],
          answer: 0,
          explain: "Đuôi chuẩn của I am là aren't I.",
        },
        {
          text: 'You never call, ___?',
          options: ['do you', "don't you", 'will you'],
          answer: 0,
          explain: 'Never làm câu thành phủ định nên đuôi khẳng định: do you.',
        },
      ],
    },
    {
      id: 'gap-tag',
      title: 'Complete the tag',
      instruction: 'Gõ câu hỏi đuôi còn thiếu vào chỗ trống.',
      kind: 'gap',
      exact: true,
      items: [
        {
          text: "She is a doctor, [isn't she]?",
          explain: "Chủ ngữ she và to be is → đuôi isn't she.",
        },
        {
          text: "They can play tennis, [can't they]?",
          explain: 'Modal can lặp lại ở đuôi; câu khẳng định nên thêm not.',
        },
        {
          text: "He's finished, [hasn't he]?",
          explain: "He's ở đây là he has (hiện tại hoàn thành) nên đuôi dùng hasn't.",
        },
        {
          text: "You like coffee, [don't you]?",
          explain: 'Không có trợ động từ nên mượn do.',
        },
        {
          text: "Mary works here, [doesn't she]?",
          explain: 'Chủ ngữ số ít, hiện tại đơn → does; danh từ Mary thành she.',
        },
        {
          text: "He went home, [didn't he]?",
          explain: 'Quá khứ đơn → did.',
        },
        {
          text: "There's a problem, [isn't there]?",
          explain: "There is → đuôi isn't there.",
        },
        {
          text: "Let's go, [shall we]?",
          explain: "Let's luôn đi với shall we.",
        },
      ],
    },
    {
      id: 'fix-tag',
      title: 'Correct the tag',
      instruction: 'Mỗi câu có một lỗi ở câu hỏi đuôi. Gõ lại câu đúng.',
      kind: 'fix',
      exact: true,
      items: [
        {
          wrong: "You're tired, isn't it?",
          answers: ["You're tired, aren't you?", "You are tired, aren't you?"],
          explain: "Đuôi phải khớp chủ ngữ you: aren't you, không dùng isn't it.",
        },
        {
          wrong: 'She can swim, can she?',
          answers: ["She can swim, can't she?"],
          explain: "Câu khẳng định phải đi với đuôi phủ định can't she.",
        },
        {
          wrong: "You like coffee, aren't you?",
          answers: ["You like coffee, don't you?"],
          explain: 'Like cần trợ động từ do, không dùng are.',
        },
        {
          wrong: "He went home, doesn't he?",
          answers: ["He went home, didn't he?"],
          explain: "Went ở quá khứ nên đuôi là didn't he.",
        },
        {
          wrong: "Anna is here, isn't Anna?",
          answers: ["Anna is here, isn't she?"],
          explain: 'Không lặp lại tên riêng; dùng đại từ she.',
        },
        {
          wrong: "I'm late, amn't I?",
          answers: ["I'm late, aren't I?", "I am late, aren't I?"],
          explain: "Không có amn't trong tiếng Anh; đuôi của I am là aren't I.",
        },
      ],
    },
    {
      id: 'add-tag',
      title: 'Add the tag',
      instruction: 'Viết lại câu, thêm câu hỏi đuôi theo gợi ý.',
      kind: 'transform',
      exact: true,
      items: [
        {
          text: 'She is a teacher.',
          cue: 'câu hỏi đuôi',
          answers: ["She is a teacher, isn't she?", "She's a teacher, isn't she?"],
          explain: "She is → đuôi isn't she.",
        },
        {
          text: "They can't come.",
          cue: 'câu hỏi đuôi',
          answers: ["They can't come, can they?", 'They cannot come, can they?'],
          explain: "Câu phủ định can't → đuôi khẳng định can they.",
        },
        {
          text: 'You like coffee.',
          cue: 'phủ định, rồi thêm câu hỏi đuôi',
          answers: ["You don't like coffee, do you?", 'You do not like coffee, do you?'],
          explain: "Đổi sang phủ định don't like rồi thêm đuôi khẳng định do you.",
        },
        {
          text: 'He went home.',
          cue: 'câu hỏi đuôi',
          answers: ["He went home, didn't he?"],
          explain: "Quá khứ went → didn't he.",
        },
        {
          text: 'You never call.',
          cue: 'câu hỏi đuôi',
          answers: ['You never call, do you?'],
          explain: 'Never làm câu phủ định → đuôi do you.',
        },
        {
          text: "Let's go.",
          cue: 'câu hỏi đuôi',
          answers: ["Let's go, shall we?", 'Let us go, shall we?'],
          explain: "Let's → shall we.",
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
          id: 'confirm-three',
          task: 'Viết 3 câu có câu hỏi đuôi để xác nhận thông tin: một câu khẳng định, một câu phủ định, một câu có never hoặc nobody.',
          target: 'question tags after affirmative, negative and negative-meaning sentences',
          model: "You're a student, aren't you? She doesn't drive, does she? Nobody knows the answer, do they?",
        },
        {
          id: 'invite-and-ask',
          task: "Viết 3 câu mời hoặc nhờ ai đó, dùng câu hỏi đuôi với Let's, một câu mệnh lệnh và there is.",
          target: "question tags with let's, imperatives and there is",
          model: "Let's take a break, shall we? Close the window, will you? There's a meeting today, isn't there?",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Tags',
      url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/tags',
    },
    {
      label: 'Cambridge Dictionary — Questions: short forms',
      url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/questions-short-forms',
    },
  ],
  ipa,
}
