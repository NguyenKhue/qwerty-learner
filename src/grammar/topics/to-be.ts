import type { GrammarTopic } from '../types'
import { ipa } from './to-be.ipa'

export const toBe: GrammarTopic = {
  id: 'to-be',
  summary:
    'Động từ to be (am, is, are) dùng để nói ai đó là gì, ở đâu, thế nào; tiếng Việt thường bỏ "là" trước tính từ nên người học hay quên be.',
  theory: [
    {
      heading: 'am, is, are: chia theo chủ ngữ',
      text: "Động từ **to be** ở hiện tại có ba dạng: **am**, **is**, **are**. Chọn dạng theo chủ ngữ:\n\n- **I am** — **I am a student.**\n- **You are** — **You are my friend.**\n- **He / She / It is** — **She is a teacher.**\n- **We / You / They are** — **They are at home.**\n\nDạng viết tắt dùng nhiều khi nói và viết thân mật: **I'm**, **you're**, **he's**, **she's**, **it's**, **we're**, **they're**. Danh từ cũng đi với am/is/are: **My brother is a doctor.**, **My parents are teachers.**",
      table: {
        columns: ['Chủ ngữ', 'To be', 'Viết tắt', 'Ví dụ'],
        rows: [
          ['I', 'am', "I'm", 'I am ready.'],
          ['You', 'are', "You're", 'You are kind.'],
          ['He', 'is', "He's", 'He is at work.'],
          ['She', 'is', "She's", 'She is a nurse.'],
          ['It', 'is', "It's", 'It is cold.'],
          ['We', 'are', "We're", 'We are at home.'],
          ['They', 'are', "They're", 'They are happy.'],
        ],
      },
      examples: [
        { en: 'I am a student.', vi: 'Tôi là sinh viên.' },
        { en: 'My parents are teachers.', vi: 'Bố mẹ tôi là giáo viên.', note: 'Danh từ số nhiều đi với "are".' },
        { en: 'She is at work.', vi: 'Cô ấy đang ở chỗ làm.', note: '"At work" là nơi chốn, vẫn dùng "is".' },
      ],
    },
    {
      heading: 'Phủ định: thêm not sau be',
      text: "Câu phủ định: **S + am/is/are + not**. Viết tắt: **isn't**, **aren't**, hoặc **he's not**, **they're not**...; với **I** chỉ có **I'm not** hoặc **I am not** — tiếng Anh **không có \"amn't\"**.\n\n- **I am not tired.** = **I'm not tired.**\n- **He is not a doctor.** = **He isn't a doctor.** = **He's not a doctor.**\n- **We are not ready.** = **We aren't ready.** = **We're not ready.**\n\nChú ý: không dùng **don't/doesn't** thay cho be: **I am not hungry.** (không phải _I don't hungry_).",
      examples: [
        { en: "I'm not hungry.", vi: 'Tôi không đói.', note: 'Không có "amn\'t"; dùng "I\'m not".' },
        { en: "He isn't a doctor.", vi: 'Anh ấy không phải bác sĩ.' },
        { en: "They aren't ready.", vi: 'Họ chưa sẵn sàng.' },
      ],
    },
    {
      heading: 'Câu hỏi yes/no và câu trả lời ngắn',
      text: "Câu hỏi yes/no (câu hỏi có/không) đảo **am/is/are** lên trước chủ ngữ: **Be + S + ...?**\n\n- **Are you busy?** — **Yes, I am.** / **No, I'm not.**\n- **Is she a teacher?** — **Yes, she is.** / **No, she isn't.**\n- **Are they ready?** — **Yes, they are.** / **No, they aren't.**\n\nCâu trả lời ngắn khẳng định **không viết tắt**: nói **Yes, I am.**, không nói _Yes, I'm._ Câu trả lời ngắn phủ định có thể viết tắt: **No, I'm not.** / **No, he isn't.**",
      table: {
        columns: ['Câu', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'S + am/is/are', 'She is a nurse.'],
          ['Phủ định', 'S + am/is/are + not', "She is not a nurse. / She isn't a nurse."],
          ['Câu hỏi yes/no', 'Am/Is/Are + S ...?', 'Is she a nurse?'],
          ['Trả lời ngắn', 'Yes, S + am/is/are. / No, S + am/is/are + not.', "Yes, she is. / No, she isn't."],
        ],
      },
      examples: [
        { en: 'Are you busy?', vi: 'Bạn có bận không?' },
        {
          en: 'Is your brother a teacher?',
          vi: 'Anh trai bạn có phải giáo viên không?',
          note: 'Đảo "is" lên trước chủ ngữ "your brother".',
        },
        { en: 'Yes, I am.', vi: 'Vâng, đúng vậy.', note: 'Không viết tắt thành "Yes, I\'m".' },
      ],
    },
    {
      heading: 'be + tính từ, danh từ, nơi chốn',
      text: '**Be** đứng trước tính từ (adjective), danh từ (noun) hoặc cụm chỉ nơi chốn (place):\n\n- **be + tính từ**: **I am hungry.**, **She is very beautiful.**\n- **be + danh từ**: **She is a nurse.**, **They are students.**\n- **be + nơi chốn**: **We are at home.**, **He is in the kitchen.**\n\nĐây là chỗ người Việt hay sai nhất. Tiếng Việt nói _Tôi đói_, _Cô ấy rất đẹp_ — không có "là". Tiếng Anh **phải có be** trước tính từ: **I am hungry.** (không phải _I hungry_), **She is very beautiful.** (không phải _She very beautiful_).',
      examples: [
        { en: 'I am hungry.', vi: 'Tôi đói.', note: 'Tiếng Việt không có "là", nhưng tiếng Anh cần "am".' },
        { en: 'She is very beautiful.', vi: 'Cô ấy rất đẹp.' },
        { en: 'We are at home.', vi: 'Chúng tôi đang ở nhà.' },
      ],
    },
    {
      heading: 'Tuổi: be + ... years old',
      text: "Tuổi dùng **be**, không dùng **have**: **I am twenty years old.** (không phải _I have twenty years old_). Có thể nói ngắn **I'm twenty.** khi ngữ cảnh đã rõ.\n\n- **My sister is ten years old.**\n- **Are you eighteen years old?** — **Yes, I am.**\n\nTiếng Việt nói _tôi hai mươi tuổi_ hoặc _tôi có hai mươi tuổi_; tiếng Anh chỉ dùng **be**.",
      examples: [
        { en: 'My sister is ten years old.', vi: 'Em gái tôi mười tuổi.' },
        { en: 'I am twenty years old.', vi: 'Tôi hai mươi tuổi.', note: 'Không dùng "I have twenty years".' },
      ],
    },
  ],
  examples: [
    { en: 'I am a student.', vi: 'Tôi là sinh viên.' },
    { en: 'She is a nurse.', vi: 'Cô ấy là y tá.' },
    { en: 'We are at home.', vi: 'Chúng tôi đang ở nhà.' },
    { en: 'He is very tired.', vi: 'Anh ấy rất mệt.' },
    { en: 'They are happy today.', vi: 'Hôm nay họ vui.' },
    { en: "I'm not hungry.", vi: 'Tôi không đói.', note: 'Không có "amn\'t"; dùng "I\'m not".' },
    { en: 'Is your brother a teacher?', vi: 'Anh trai bạn có phải giáo viên không?', note: 'Câu hỏi đảo "is" lên trước chủ ngữ.' },
    { en: 'Are you ready?', vi: 'Bạn sẵn sàng chưa?' },
    { en: 'My sister is ten years old.', vi: 'Em gái tôi mười tuổi.', note: 'Tuổi dùng "is", không dùng "has".' },
    { en: "It's cold today.", vi: 'Hôm nay trời lạnh.', note: 'Dùng "it" cho thời tiết.' },
  ],
  mistakes: [
    {
      wrong: 'I hungry.',
      right: 'I am hungry.',
      why: 'Tiếng Việt nói "Tôi đói" không có "là"; tiếng Anh phải có "am" trước tính từ.',
    },
    {
      wrong: 'She very beautiful.',
      right: 'She is very beautiful.',
      why: 'Thiếu "is" trước tính từ. Tiếng Việt không cần từ nối, tiếng Anh thì cần.',
    },
    {
      wrong: 'He not a doctor.',
      right: 'He is not a doctor.',
      why: 'Phủ định của be là "is not" hoặc "isn\'t"; không chỉ thêm "not".',
    },
    { wrong: "I amn't tired.", right: "I'm not tired.", why: 'Tiếng Anh không có "amn\'t"; dùng "I\'m not" hoặc "I am not".' },
    {
      wrong: "Yes, I'm.",
      right: 'Yes, I am.',
      why: 'Câu trả lời ngắn khẳng định không viết tắt: "Yes, I am.", không phải "Yes, I\'m".',
    },
    {
      wrong: 'I have twenty years old.',
      right: 'I am twenty years old.',
      why: 'Tuổi dùng "be", không dùng "have" như tiếng Việt "tôi có hai mươi tuổi".',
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
          text: 'I ___ a student.',
          options: ['am', 'is', 'are'],
          answer: 0,
          explain: '"I" đi với "am".',
        },
        {
          text: 'My sister ___ a nurse.',
          options: ['am', 'is', 'are'],
          answer: 1,
          explain: 'Chủ ngữ số ít "my sister" đi với "is".',
        },
        {
          text: 'They ___ at home.',
          options: ['am', 'is', 'are'],
          answer: 2,
          explain: '"They" đi với "are".',
        },
        {
          text: 'It ___ cold today.',
          options: ['am', 'is', 'are'],
          answer: 1,
          explain: '"It" đi với "is".',
        },
        {
          text: 'Tôi không đói.',
          options: ['I not hungry.', 'I am not hungry.', "I amn't hungry."],
          answer: 1,
          explain: 'Phủ định là "am not"; không có "amn\'t".',
        },
        {
          text: 'Cô ấy rất đẹp.',
          options: ['She very beautiful.', 'She is very beautiful.', 'She are very beautiful.'],
          answer: 1,
          explain: 'Tiếng Anh cần "is" trước tính từ "beautiful".',
        },
        {
          text: 'Bạn có bận không?',
          options: ['Are you busy?', 'Do you busy?', 'You is busy?'],
          answer: 0,
          explain: 'Câu hỏi với be: đảo "are" lên trước "you".',
        },
        {
          text: 'Are you a teacher? ___',
          options: ["Yes, I'm.", 'Yes, I am.', 'Yes, I are.'],
          answer: 1,
          explain: 'Câu trả lời ngắn khẳng định không viết tắt: "Yes, I am."',
        },
      ],
    },
    {
      id: 'gap-be',
      title: 'Complete with the verb to be',
      instruction: 'Điền dạng đúng của to be vào chỗ trống.',
      kind: 'gap',
      items: [
        { text: 'I [am] tired.', cue: '(be)', explain: '"I" đi với "am".' },
        { text: 'She [is] my sister.', cue: '(be)', explain: '"She" đi với "is".' },
        { text: 'We [are] at school.', cue: '(be)', explain: '"We" đi với "are".' },
        { text: 'It [is] very hot today.', cue: '(be)', explain: '"It" đi với "is".' },
        { text: 'I [am not] hungry.', cue: '(not be)', exact: true, explain: 'Phủ định: "am not"; viết tắt là "I\'m not".' },
        { text: '[Are] you ready?', cue: '(be)', explain: 'Câu hỏi đảo "are" lên trước "you".' },
        {
          text: 'My brother [is] twenty years old.',
          cue: '(be)',
          explain: 'Tuổi dùng "is" với chủ ngữ số ít.',
        },
        {
          text: "They [are not|aren't] at home.",
          cue: '(not be)',
          explain: 'Phủ định của "are" là "are not" hoặc "aren\'t".',
        },
      ],
    },
    {
      id: 'fix-be',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về động từ to be. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        { wrong: 'I hungry.', answers: ['I am hungry.', "I'm hungry."], explain: 'Thiếu "am" trước tính từ.' },
        {
          wrong: 'She very beautiful.',
          answers: ['She is very beautiful.', "She's very beautiful."],
          explain: 'Thiếu "is" trước tính từ.',
        },
        {
          wrong: 'They is at home.',
          answers: ['They are at home.', "They're at home."],
          explain: '"They" đi với "are".',
        },
        {
          wrong: 'He not a doctor.',
          answers: ['He is not a doctor.', "He isn't a doctor.", "He's not a doctor."],
          explain: 'Phủ định cần be + not: "is not" hoặc "isn\'t".',
        },
        {
          wrong: "I amn't tired.",
          answers: ['I am not tired.', "I'm not tired."],
          exact: true,
          explain: 'Không có "amn\'t"; dùng "I am not" hoặc "I\'m not".',
        },
        {
          wrong: "Are you a student? Yes, I'm.",
          answers: ['Are you a student? Yes, I am.'],
          exact: true,
          explain: 'Câu trả lời ngắn khẳng định không viết tắt: "Yes, I am."',
        },
      ],
    },
    {
      id: 'transform-be',
      title: 'Change the sentence',
      instruction: 'Viết lại câu theo gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'I am tired.',
          cue: 'phủ định',
          answers: ['I am not tired.', "I'm not tired."],
          exact: true,
          explain: 'Thêm "not" sau "am"; viết tắt là "I\'m not".',
        },
        {
          text: 'She is a teacher.',
          cue: 'câu hỏi',
          answers: ['Is she a teacher?'],
          explain: 'Đảo "is" lên trước chủ ngữ "she".',
        },
        {
          text: 'They are at home.',
          cue: 'phủ định',
          answers: ['They are not at home.', "They aren't at home.", "They're not at home."],
          explain: 'Thêm "not" sau "are"; có thể viết tắt "aren\'t" hoặc "they\'re not".',
        },
        {
          text: 'You are ready.',
          cue: 'câu hỏi',
          answers: ['Are you ready?'],
          explain: 'Đảo "are" lên trước chủ ngữ "you".',
        },
        {
          text: 'My brother is a doctor.',
          cue: 'phủ định',
          answers: ['My brother is not a doctor.', "My brother isn't a doctor.", "My brother's not a doctor."],
          explain: 'Thêm "not" sau "is"; viết tắt là "isn\'t" hoặc "brother\'s not".',
        },
        {
          text: 'He is hungry.',
          cue: 'she',
          answers: ['She is hungry.', "She's hungry."],
          explain: 'Đổi chủ ngữ "he" thành "she"; "is" giữ nguyên.',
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
          id: 'introduce-yourself',
          task: 'Viết 3–4 câu giới thiệu bản thân: bạn là ai, học gì hoặc làm gì, bao nhiêu tuổi, và một tính từ miêu tả bạn. Dùng am/is/are.',
          target: 'the verb to be: am, is, are',
          model: 'I am a student. I am twenty years old. I am not very tall, but I am happy today.',
        },
        {
          id: 'describe-a-family-member',
          task: 'Viết 2–3 câu về một người trong gia đình: người đó là ai, làm nghề gì, đang ở đâu, và một tính từ. Dùng is/are và ít nhất một câu phủ định.',
          target: 'be + noun, be + place, be + adjective; negative with be',
          model: 'My sister is a nurse. She is at work now. She is not very tall, but she is very kind.',
        },
      ],
    },
  ],
  references: [
    {
      label: "British Council LearnEnglish — Present simple: 'to be'",
      url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple-be',
    },
    {
      label: 'Cambridge Dictionary — Be',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/be',
    },
  ],
  ipa,
}
