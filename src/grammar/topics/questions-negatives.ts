import type { GrammarTopic } from '../types'
import { ipa } from './questions-negatives.ipa'

export const questionsNegatives: GrammarTopic = {
  id: 'questions-negatives',
  summary:
    'Câu hỏi tiếng Anh đảo trợ động từ lên trước chủ ngữ (Is she here?, Do you like it?, Where do you live?), còn câu phủ định dùng not hoặc don\'t/doesn\'t/didn\'t — tiếng Việt chỉ thêm "không" hoặc "à" mà không đổi trật tự.',
  theory: [
    {
      heading: 'Câu hỏi yes/no với be, can, will',
      text: "Câu hỏi có/không (yes/no questions) là câu hỏi mà câu trả lời là **yes** hoặc **no**. Với **be**, **can** và **will**, ta đảo trợ động từ lên trước chủ ngữ: **Be/Can/Will + S + ...?**\n\n- **Is she here?** — **Yes, she is.** / **No, she isn't.**\n- **Can you swim?** — **Yes, I can.** / **No, I can't.**\n- **Will they come?** — **Yes, they will.** / **No, they won't.**\n\nCâu trả lời ngắn lặp lại đúng trợ động từ đầu tiên, không lặp lại cả câu: **Yes, she is.** (không phải _Yes, she is here._). Câu trả lời ngắn khẳng định **không viết tắt**: **Yes, I am.**, **Yes, she is.**; còn phủ định thì viết tắt được: **No, I'm not.**, **No, she isn't.**\n\nTiếng Việt hỏi bằng cách giữ nguyên câu rồi thêm **không** hoặc **à** ở cuối (_Cô ấy ở đây không?_). Tiếng Anh **phải đảo trợ động từ**: **Is she here?** (không phải _She is here?_).",
      examples: [
        { en: 'Is she here?', vi: 'Cô ấy có ở đây không?' },
        { en: 'Can you swim?', vi: 'Bạn có biết bơi không?', note: '"Can" đứng trước chủ ngữ "you".' },
        { en: 'Yes, she is.', vi: 'Vâng, đúng vậy.', note: 'Trả lời ngắn, không viết tắt thành "Yes, she\'s".' },
      ],
    },
    {
      heading: 'Câu hỏi yes/no với do, does, did',
      text: "Với động từ thường ở thì hiện tại đơn (present simple) và quá khứ đơn (past simple), câu hỏi cần trợ động từ **do**, **does** hoặc **did**: **Do/Does/Did + S + động từ nguyên mẫu?**\n\n- **Do you like it?** — **Yes, I do.** / **No, I don't.**\n- **Does she work here?** — **Yes, she does.** / **No, she doesn't.**\n- **Did they call?** — **Yes, they did.** / **No, they didn't.**\n\n**Do** đi với **I/you/we/they**, **does** đi với **he/she/it**. Sau **does** và **did**, động từ **không** chia và **không** ở quá khứ: **Does she work here?** (không phải _Does she works here?_), **Did they call?** (không phải _Did they called?_). Thì quá khứ đã nằm trong **did** rồi.\n\nTiếng Việt không có trợ động từ: _Bạn thích nó không?_ Tiếng Anh phải thêm **do**: **Do you like it?**",
      examples: [
        { en: 'Do you like it?', vi: 'Bạn có thích nó không?' },
        { en: 'Does she work here?', vi: 'Cô ấy có làm việc ở đây không?', note: 'Sau "does", "work" giữ nguyên.' },
        { en: 'Did they call you?', vi: 'Họ có gọi cho bạn không?', note: 'Sau "did", "call" giữ nguyên, không thêm -ed.' },
      ],
    },
    {
      heading: 'Câu hỏi wh-: từ hỏi + trợ động từ + chủ ngữ + động từ',
      text: 'Từ hỏi (**what, where, when, why, who, how**) đứng đầu câu, rồi đến trợ động từ, chủ ngữ và động từ: **Wh- + trợ động từ + S + động từ?**\n\n- **Where do you live?**\n- **What does she do?**\n- **Why did you leave?**\n\nTiếng Việt đặt từ hỏi ở cuối (_Bạn sống ở đâu?_) và không đảo trật tự. Tiếng Anh đưa từ hỏi lên **đầu câu** và vẫn đảo trợ động từ: **Where do you live?** (không phải _Where you live?_).\n\nKhi **who** hoặc **what** chính là **chủ ngữ**, câu đi như câu khẳng định, **không thêm do/does/did**: **Who called you?**, **What happened?**',
      examples: [
        { en: 'Where do you live?', vi: 'Bạn sống ở đâu?' },
        { en: 'What does she do?', vi: 'Cô ấy làm nghề gì?', note: 'Hỏi nghề nghiệp: "What does she do?"' },
        { en: 'Who called you?', vi: 'Ai đã gọi cho bạn?', note: '"Who" là chủ ngữ nên không dùng "did".' },
      ],
    },
    {
      heading: "Phủ định: not sau be và modal, don't/doesn't/didn't với động từ thường",
      text: "Với **be** và động từ khuyết thiếu (modal: can, will), thêm **not** ngay sau: **She is not here.**, **He cannot swim.**, **They will not come.** Viết tắt: **isn't**, **can't**, **won't**.\n\nVới động từ thường, dùng **don't/doesn't/didn't + động từ nguyên mẫu**: **I don't like it.**, **She doesn't work here.**, **They didn't call.**\n\nTiếng Việt chỉ thêm **không** sau động từ (_Cô ấy không thích nó_). Tiếng Anh cần trợ động từ: **She doesn't like it.** (không phải _She not like it_).\n\nTrong tiếng Anh chuẩn chỉ có **một** từ phủ định trong câu: **I don't know anything.** hoặc **I know nothing.** — không nói _I don't know nothing_. (Câu hỏi đuôi và câu hỏi phủ định như _Don't you…?_ có bài riêng.)",
      table: {
        columns: ['Dạng câu', 'be', 'can / will', 'động từ thường'],
        rows: [
          ['Khẳng định', 'She is here.', 'She can swim.', 'She works here.'],
          ['Phủ định', "She isn't here.", "She can't swim.", "She doesn't work here."],
          ['Câu hỏi yes/no', 'Is she here?', 'Can she swim?', 'Does she work here?'],
        ],
      },
      examples: [
        {
          en: "My brother isn't at home.",
          vi: 'Anh trai tôi không ở nhà.',
          note: 'Phủ định của be: "is not" / "isn\'t".',
        },
        {
          en: "He doesn't work here.",
          vi: 'Anh ấy không làm việc ở đây.',
          note: 'Sau "doesn\'t", động từ giữ nguyên.',
        },
        {
          en: "I don't know anything.",
          vi: 'Tôi không biết gì cả.',
          note: 'Chỉ một từ phủ định; không nói "I don\'t know nothing".',
        },
      ],
    },
  ],
  examples: [
    { en: 'Is she here?', vi: 'Cô ấy có ở đây không?', note: 'Câu hỏi với be: đảo "is" lên trước chủ ngữ.' },
    { en: 'Do you like coffee?', vi: 'Bạn có thích cà phê không?' },
    { en: 'Did they call you?', vi: 'Họ có gọi cho bạn không?', note: 'Sau "did", động từ "call" giữ nguyên.' },
    { en: 'Can you swim?', vi: 'Bạn có biết bơi không?' },
    { en: 'Yes, she is.', vi: 'Vâng, đúng vậy.', note: 'Trả lời ngắn cho "Is she here?".' },
    { en: "No, I don't.", vi: 'Không, tôi không thích.', note: 'Trả lời ngắn cho "Do you like coffee?".' },
    { en: 'Where do you live?', vi: 'Bạn sống ở đâu?' },
    { en: 'What does she do?', vi: 'Cô ấy làm nghề gì?' },
    { en: 'Who called you?', vi: 'Ai đã gọi cho bạn?', note: '"Who" là chủ ngữ nên không dùng "did".' },
    {
      en: "I don't know anything.",
      vi: 'Tôi không biết gì cả.',
      note: 'Chỉ một từ phủ định; không nói "I don\'t know nothing".',
    },
  ],
  mistakes: [
    {
      wrong: 'You like coffee?',
      right: 'Do you like coffee?',
      why: 'Tiếng Việt chỉ thêm "không"/"à" ở cuối và giữ nguyên trật tự; câu hỏi tiếng Anh với động từ thường cần trợ động từ "do" đứng trước chủ ngữ. Người bản ngữ đôi khi nói "You like coffee?" để tỏ ngạc nhiên, nhưng câu hỏi chuẩn phải có "do".',
    },
    {
      wrong: 'Where you live?',
      right: 'Where do you live?',
      why: 'Từ hỏi lên đầu câu rồi vẫn phải đảo trợ động từ: where + do + you + live.',
    },
    {
      wrong: 'She not like it.',
      right: "She doesn't like it.",
      why: 'Phủ định động từ thường cần "doesn\'t" (does not) + động từ nguyên mẫu, không chỉ thêm "not".',
    },
    {
      wrong: 'What you did yesterday?',
      right: 'What did you do yesterday?',
      why: 'Câu hỏi wh- cần trợ động từ "did" trước chủ ngữ; sau "did" dùng động từ nguyên mẫu "do", không dùng "did".',
    },
    {
      wrong: 'Does she works here?',
      right: 'Does she work here?',
      why: 'Sau "does", động từ không chia: "work", không phải "works".',
    },
    {
      wrong: "I don't know nothing.",
      right: "I don't know anything.",
      why: 'Tiếng Anh chuẩn chỉ dùng một từ phủ định; "not" đã phủ định rồi nên dùng "anything", hoặc nói "I know nothing".',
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
          text: '___ she here?',
          options: ['Is', 'Does', 'Do'],
          answer: 0,
          explain: 'Câu hỏi với be: đảo "is" lên trước chủ ngữ "she".',
        },
        {
          text: '___ you like coffee?',
          options: ['Do', 'Are', 'Does'],
          answer: 0,
          explain: 'Động từ thường "like", chủ ngữ "you" nên dùng "do".',
        },
        {
          text: '___ they call you yesterday?',
          options: ['Did', 'Do', 'Were'],
          answer: 0,
          explain: '"Yesterday" là quá khứ nên dùng "did"; sau đó "call" giữ nguyên.',
        },
        {
          text: '___ she work here?',
          options: ['Does', 'Do', 'Is'],
          answer: 0,
          explain: 'Chủ ngữ số ít "she" đi với "does"; "work" giữ nguyên.',
        },
        {
          text: 'Where ___ you live?',
          options: ['do', 'does', 'are'],
          answer: 0,
          explain: 'Từ hỏi + trợ động từ + chủ ngữ: "Where do you live?"',
        },
        {
          text: 'Ai đã gọi cho bạn?',
          options: ['Who called you?', 'Who did called you?', 'Who does called you?'],
          answer: 0,
          explain: '"Who" là chủ ngữ nên không dùng do/does/did; động từ "called" chia ở quá khứ.',
        },
        {
          text: 'Tôi không biết gì cả.',
          options: ["I don't know nothing.", "I don't know anything.", 'I not know anything.'],
          answer: 1,
          explain: 'Chỉ một từ phủ định: "don\'t" + "anything".',
        },
        {
          text: 'Cô ấy không thích nó.',
          options: ['She not like it.', "She doesn't like it.", "She doesn't likes it."],
          answer: 1,
          explain: 'Phủ định động từ thường: "doesn\'t" + động từ nguyên mẫu "like".',
        },
      ],
    },
    {
      id: 'gap-auxiliary',
      title: 'Complete the question or negative',
      instruction: 'Điền trợ động từ hoặc dạng phủ định đúng vào chỗ trống.',
      kind: 'gap',
      items: [
        { text: '[Is] she here?', cue: '(be)', explain: 'Câu hỏi với be: "is" đứng trước "she".' },
        { text: '[Do] you like coffee?', cue: '(do)', explain: 'Chủ ngữ "you" đi với "do".' },
        {
          text: '[Does] she work here?',
          cue: '(do)',
          explain: 'Chủ ngữ số ít "she" đi với "does"; "work" giữ nguyên.',
        },
        {
          text: '[Did] they call you yesterday?',
          cue: '(do)',
          explain: 'Quá khứ dùng "did"; động từ "call" giữ nguyên.',
        },
        {
          text: "I [don't|do not] know anything.",
          cue: '(not)',
          explain: 'Phủ định hiện tại với "I" là "don\'t" + động từ nguyên mẫu.',
        },
        { text: "She [isn't|is not] here.", cue: '(not be)', explain: 'Phủ định của be: "is not" hoặc "isn\'t".' },
        { text: "He [cannot|can't] swim.", cue: '(not can)', explain: 'Phủ định của "can" là "cannot" hoặc "can\'t".' },
        { text: '[Where] do you live?', cue: '(nơi chốn)', explain: 'Từ hỏi đứng đầu câu, sau đó là trợ động từ "do".' },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về câu hỏi hoặc câu phủ định. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'You like coffee?',
          answers: ['Do you like coffee?'],
          explain: 'Thiếu trợ động từ "do" đứng trước chủ ngữ.',
        },
        { wrong: 'Where you live?', answers: ['Where do you live?'], explain: 'Sau từ hỏi phải đảo trợ động từ "do".' },
        {
          wrong: 'She not like it.',
          answers: ["She doesn't like it.", 'She does not like it.'],
          explain: 'Phủ định động từ thường cần "doesn\'t" + động từ nguyên mẫu.',
        },
        {
          wrong: 'What you did yesterday?',
          answers: ['What did you do yesterday?'],
          explain: 'Câu hỏi wh-: what + did + you + do.',
        },
        {
          wrong: 'Does she works here?',
          answers: ['Does she work here?'],
          explain: 'Sau "does", động từ không chia: "work".',
        },
        {
          wrong: "I don't know nothing.",
          answers: ["I don't know anything.", 'I do not know anything.'],
          explain: 'Chỉ một từ phủ định: dùng "anything", không dùng "nothing".',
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
          text: 'She is here.',
          cue: 'phủ định',
          answers: ['She is not here.', "She isn't here."],
          explain: 'Thêm "not" sau "is"; viết tắt là "isn\'t".',
        },
        {
          text: 'You like coffee.',
          cue: 'câu hỏi',
          answers: ['Do you like coffee?'],
          explain: 'Đảo trợ động từ "do" lên trước chủ ngữ.',
        },
        {
          text: 'They called you.',
          cue: 'câu hỏi',
          answers: ['Did they call you?'],
          explain: 'Quá khứ: did + they + call.',
        },
        {
          text: 'She works here.',
          cue: 'phủ định',
          answers: ["She doesn't work here.", 'She does not work here.'],
          explain: 'Dùng "doesn\'t" + động từ nguyên mẫu "work".',
        },
        {
          text: 'He can swim.',
          cue: 'câu hỏi',
          answers: ['Can he swim?'],
          explain: 'Đảo "can" lên trước chủ ngữ "he".',
        },
        {
          text: 'She lives in a small town.',
          cue: 'where',
          answers: ['Where does she live?'],
          explain: 'Where + does + she + live; sau "does", "lives" thành "live".',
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
          id: 'ask-a-friend',
          task: 'Viết 4 câu hỏi để làm quen với một người bạn mới: tên, nơi ở, công việc hoặc việc học, và sở thích. Dùng cả câu hỏi với be và câu hỏi với do/does.',
          target: 'yes/no and wh- questions with be, do and does',
          model: 'What is your name? Where do you live? Do you work or study? What do you do in your free time?',
        },
        {
          id: 'say-no',
          task: "Viết 3–4 câu phủ định về thói quen của bạn hoặc của một người trong gia đình. Dùng don't/doesn't với động từ thường và isn't/aren't với be, mỗi câu chỉ một từ phủ định.",
          target: 'negative sentences with be and do/does; one negative per sentence',
          model: "I don't drink coffee. My brother doesn't eat meat. He isn't very active, and he doesn't like sports.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Questions: yes-no questions',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/questions-yes-no-questions-are-you-feeling-cold',
    },
    {
      label: 'Cambridge Dictionary — Forming negative statements, questions and imperatives',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/forming-negative-statements-questions-and-imperatives',
    },
    {
      label: 'British Council LearnEnglish — Question forms',
      url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/question-forms',
    },
  ],
  ipa,
}
