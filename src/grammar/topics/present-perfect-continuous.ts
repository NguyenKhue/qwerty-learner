import type { GrammarTopic } from '../types'
import { ipa } from './present-perfect-continuous.ipa'

export const presentPerfectContinuous: GrammarTopic = {
  id: 'present-perfect-continuous',
  summary:
    'Thì hiện tại hoàn thành tiếp diễn (have/has + been + V-ing) nói về việc bắt đầu trong quá khứ và còn tiếp diễn, việc vừa dừng lại để lại kết quả ở hiện tại, hoặc việc lặp lại đến bây giờ; nó nhấn mạnh hoạt động và khoảng thời gian, còn hiện tại hoàn thành đơn nhấn mạnh kết quả và số lượng.',
  theory: [
    {
      heading: 'Cấu trúc: have/has + been + V-ing',
      text: "Thì hiện tại hoàn thành tiếp diễn (present perfect continuous) được tạo từ **have/has + been + động từ thêm -ing**: **S + have/has + been + V-ing**.\n\n- **have** đi với I, you, we, they; **has** đi với he, she, it.\n- **been** luôn phải có, không được bỏ.\n- Sau **been** là dạng **-ing**, không phải động từ nguyên mẫu hay quá khứ phân từ.\n\nPhủ định: **S + have/has + not + been + V-ing**, viết tắt là **haven't / hasn't been**. Câu hỏi: **Have/Has + S + been + V-ing?** Trả lời ngắn: **Yes, S + have/has.** hoặc **No, S + haven't/hasn't.**\n\nKhi nói, người ta hay dùng dạng viết tắt **'ve / 's**: **I've been waiting.**, **She's been working.** Ở đây **she's** là **she has**, không phải **she is**.",
      table: {
        columns: ['Loại câu', 'I / you / we / they', 'he / she / it'],
        rows: [
          ['Khẳng định', "I have been waiting. / I've been waiting.", "She has been waiting. / She's been waiting."],
          ['Phủ định', "I haven't been waiting. / I have not been waiting.", "She hasn't been waiting. / She has not been waiting."],
          ['Câu hỏi', 'Have you been waiting?', 'Has she been waiting?'],
          ['Trả lời ngắn', "Yes, I have. / No, I haven't.", "Yes, she has. / No, she hasn't."],
        ],
      },
      examples: [
        { en: "I've been waiting for the bus.", vi: 'Tôi đợi xe buýt nãy giờ.', note: '"I\'ve" là viết tắt của "I have".' },
        { en: "She's been working all day.", vi: 'Cô ấy đã làm việc cả ngày.' },
        {
          en: 'Have you been crying?',
          vi: 'Bạn vừa khóc à?',
          note: 'Câu hỏi: Have/Has + chủ ngữ + been + V-ing.',
        },
      ],
    },
    {
      heading: 'Việc bắt đầu trong quá khứ và vẫn đang tiếp diễn',
      text: 'Dùng khi việc gì đó **bắt đầu trong quá khứ và vẫn đang tiếp diễn ở hiện tại**. Tiếng Việt nói _Tôi học tiếng Anh được ba năm rồi_ mà không đổi dạng động từ, nên người học hay dùng nhầm hiện tại tiếp diễn hoặc hiện tại đơn.\n\nĐi với **for + khoảng thời gian** (**for three years**, **for two hours**), **since + mốc bắt đầu** (**since last year**, **since Monday**) và câu hỏi **How long …?** (**How long have you been waiting?**).\n\nKhông dùng hiện tại tiếp diễn hay hiện tại đơn ở đây: _I am learning English for three years_ và _I learn English for three years_ đều sai; phải là **I have been learning English for three years.** Cách dùng for và since được nói kỹ ở bài 14.',
      examples: [
        {
          en: "I've been learning English for three years.",
          vi: 'Tôi đã học tiếng Anh được ba năm.',
          note: 'Việc bắt đầu ba năm trước và vẫn tiếp tục.',
        },
        {
          en: 'How long have you been waiting?',
          vi: 'Bạn đợi bao lâu rồi?',
          note: 'Câu hỏi How long ...? hỏi khoảng thời gian kéo dài.',
        },
        {
          en: "We've been living here since college.",
          vi: 'Chúng tôi đã sống ở đây từ thời đại học.',
          note: '"Live" dùng được cả "have lived" và "have been living".',
        },
      ],
    },
    {
      heading: 'Việc vừa dừng lại, kết quả còn thấy ở hiện tại',
      text: "Cũng dùng khi việc **vừa mới dừng lại và để lại kết quả nhìn thấy được ở hiện tại**. Người nói không quan tâm việc đó xảy ra lúc nào, chỉ quan tâm kết quả trước mắt.\n\n- **You're out of breath. Have you been running?** (kết quả: đang thở gấp)\n- **It's been raining, so the streets are wet.** (kết quả: đường ướt)\n- **Her eyes are red. She's been crying.** (kết quả: mắt đỏ)\n\nNếu muốn nói việc đã **xong hẳn**, dùng hiện tại hoàn thành đơn: **I've painted the door.** (cửa đã sơn xong); còn **I've been painting the door.** nói về hoạt động, có thể chưa xong.",
      examples: [
        {
          en: "You're out of breath. Have you been running?",
          vi: 'Bạn thở không ra hơi. Bạn vừa chạy à?',
          note: 'Hỏi về hoạt động vừa xảy ra, dựa vào kết quả trước mắt.',
        },
        { en: "It's been raining, so the streets are wet.", vi: 'Trời vừa mưa nên đường ướt.' },
        { en: "Her eyes are red. She's been crying.", vi: 'Mắt cô ấy đỏ. Cô ấy vừa khóc.' },
      ],
    },
    {
      heading: 'Việc lặp lại nhiều lần đến bây giờ',
      text: "Dùng cho việc **lặp đi lặp lại nhiều lần từ trước đến nay**, thường đi với **all morning**, **all day**, **lately**, **recently**. Cách nói này nhấn mạnh việc lặp lại kéo dài, không nhấn mạnh số lần.\n\n**She's been calling me all morning.** nghĩa là cô ấy gọi suốt cả buổi sáng, có thể vẫn đang gọi.\n\nNếu muốn nêu **số lần hoặc số lượng**, dùng hiện tại hoàn thành đơn: **She has called me five times this morning.**",
      examples: [
        { en: "She's been calling me all morning.", vi: 'Cô ấy gọi cho tôi suốt cả buổi sáng.' },
        { en: "He's been playing tennis a lot lately.", vi: 'Dạo này anh ấy chơi quần vợt nhiều.' },
        { en: "They've been arguing again.", vi: 'Họ lại cãi nhau rồi.' },
      ],
    },
    {
      heading: 'So với hiện tại hoàn thành đơn; động từ trạng thái',
      text: "**Hiện tại hoàn thành tiếp diễn** nhấn mạnh **bản thân hoạt động và khoảng thời gian**; **hiện tại hoàn thành đơn** nhấn mạnh **kết quả đã xong hoặc số lượng**.\n\n- **I've been reading this book for two hours.** (hoạt động kéo dài hai tiếng) — **I've read fifty pages.** (kết quả: đọc được bao nhiêu trang)\n- **I've been writing emails all morning.** (hoạt động) — **I've written three emails.** (đã viết xong ba cái)\n\n**Động từ trạng thái (state verbs)** như **know, like, believe, own, want, need, understand** **không dùng ở dạng tiếp diễn**, kể cả ở thì này: **I've known her for years.** (không phải _I've been knowing her_).\n\nMột số động từ như **live, work, study** dùng được cả hai gần như không khác nghĩa: **I've lived here since college.** = **I've been living here since college.**",
      table: {
        columns: ['Hiện tại hoàn thành tiếp diễn', 'Hiện tại hoàn thành đơn'],
        rows: [
          ['Nhấn mạnh hoạt động và khoảng thời gian', 'Nhấn mạnh kết quả và số lượng'],
          ["I've been reading for two hours.", "I've read fifty pages."],
          ["She's been writing emails.", 'She has written three emails.'],
        ],
      },
      examples: [
        { en: "I've been reading this book for two hours.", vi: 'Tôi đã đọc cuốn sách này được hai tiếng.' },
        {
          en: "I've read fifty pages.",
          vi: 'Tôi đã đọc được năm mươi trang.',
          note: 'Số lượng đã xong nên dùng hiện tại hoàn thành đơn.',
        },
        {
          en: "I've known her for years.",
          vi: 'Tôi quen cô ấy nhiều năm rồi.',
          note: '"Know" là động từ trạng thái, không dùng "have been knowing".',
        },
      ],
    },
  ],
  examples: [
    { en: "I've been waiting for the bus for twenty minutes.", vi: 'Tôi đã đợi xe buýt được hai mươi phút.' },
    { en: "She's been working here since last year.", vi: 'Cô ấy đã làm việc ở đây từ năm ngoái.' },
    { en: 'How long have you been learning English?', vi: 'Bạn học tiếng Anh bao lâu rồi?' },
    { en: "He hasn't been sleeping well.", vi: 'Dạo này anh ấy ngủ không ngon.' },
    {
      en: "You're out of breath. Have you been running?",
      vi: 'Bạn thở không ra hơi. Bạn vừa chạy à?',
      note: 'Kết quả nhìn thấy được: đang thở gấp.',
    },
    { en: "It's been raining, so the streets are wet.", vi: 'Trời vừa mưa nên đường ướt.' },
    { en: "She's been calling me all morning.", vi: 'Cô ấy gọi cho tôi suốt cả buổi sáng.' },
    { en: "I've been reading this book for two hours.", vi: 'Tôi đã đọc cuốn sách này được hai tiếng.' },
    { en: "I've read fifty pages.", vi: 'Tôi đã đọc được năm mươi trang.', note: 'Số lượng đã xong: hiện tại hoàn thành đơn.' },
    {
      en: "I've known her for years.",
      vi: 'Tôi quen cô ấy nhiều năm rồi.',
      note: '"Know" là động từ trạng thái, không dùng ở dạng tiếp diễn.',
    },
  ],
  mistakes: [
    {
      wrong: 'I am learning English for three years.',
      right: 'I have been learning English for three years.',
      why: 'Việc bắt đầu trong quá khứ và còn tiếp diễn phải dùng hiện tại hoàn thành tiếp diễn, không dùng hiện tại tiếp diễn, dù tiếng Việt nói "đang học ... được ba năm".',
    },
    {
      wrong: 'I live here since last year.',
      right: 'I have been living here since last year.',
      why: 'Có "since" chỉ mốc bắt đầu và việc còn tiếp diễn thì dùng hiện tại hoàn thành (tiếp diễn), không dùng hiện tại đơn.',
    },
    {
      wrong: "I've been knowing him for years.",
      right: 'I have known him for years.',
      why: '"Know" là động từ trạng thái, không có dạng -ing; dùng hiện tại hoàn thành đơn.',
    },
    {
      wrong: "I've been wait for an hour.",
      right: 'I have been waiting for an hour.',
      why: 'Sau "been" phải là động từ thêm -ing, không phải động từ nguyên mẫu.',
    },
    {
      wrong: 'I have waiting for you.',
      right: 'I have been waiting for you.',
      why: 'Thiếu "been": công thức là have/has + been + V-ing.',
    },
    {
      wrong: "I've been writing three emails.",
      right: 'I have written three emails.',
      why: 'Nêu số lượng đã hoàn thành thì dùng hiện tại hoàn thành đơn, không dùng tiếp diễn.',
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
          text: 'She ___ been working all day.',
          options: ['have', 'has', 'is'],
          answer: 1,
          explain: 'Chủ ngữ "she" đi với "has"; sau đó là "been working".',
        },
        {
          text: 'I ___ been waiting for the bus for ten minutes.',
          options: ['have', 'has', 'am'],
          answer: 0,
          explain: 'Chủ ngữ "I" đi với "have".',
        },
        {
          text: '___ you been crying?',
          options: ['Have', 'Has', 'Are'],
          answer: 0,
          explain: 'Câu hỏi với "you" dùng "Have"; sau đó là "been crying".',
        },
        {
          text: 'He ___ been sleeping well lately.',
          options: ["hasn't", "haven't", "isn't"],
          answer: 0,
          explain: 'Chủ ngữ "he" đi với "has"; phủ định là "hasn\'t been".',
        },
        {
          text: "They've been ___ for the bus.",
          options: ['wait', 'waiting', 'waited'],
          answer: 1,
          explain: 'Sau "been" phải là dạng -ing: "waiting".',
        },
        {
          text: 'Tôi đã học tiếng Anh được ba năm.',
          options: [
            'I am learning English for three years.',
            'I have been learning English for three years.',
            'I learn English for three years.',
          ],
          answer: 1,
          explain: 'Việc còn tiếp diễn với "for three years" dùng hiện tại hoàn thành tiếp diễn.',
        },
        {
          text: 'Cô ấy quen anh ấy nhiều năm rồi.',
          options: ['She has been knowing him for years.', 'She has known him for years.', 'She knows him for years.'],
          answer: 1,
          explain: '"Know" là động từ trạng thái nên dùng hiện tại hoàn thành đơn "has known".',
        },
        {
          text: 'Bạn đợi lâu chưa?',
          options: ['How long have you been waiting?', 'How long are you waiting?', 'How long do you wait?'],
          answer: 0,
          explain: 'Hỏi khoảng thời gian kéo dài dùng "How long + have/has + S + been + V-ing?".',
        },
      ],
    },
    {
      id: 'gap-verb-form',
      title: 'Complete with the right form',
      instruction: 'Điền dạng đúng của động từ trong ngoặc.',
      kind: 'gap',
      items: [
        {
          text: 'I [have been waiting] for the bus for ten minutes.',
          cue: '(wait)',
          explain: 'Công thức: have + been + V-ing.',
        },
        {
          text: 'She [has been working] here since last year.',
          cue: '(work)',
          explain: 'Chủ ngữ "she" đi với "has"; sau "been" là "working".',
        },
        {
          text: 'How long [have you been learning] English?',
          cue: '(you learn)',
          explain: 'Câu hỏi: How long + have + S + been + V-ing?',
        },
        {
          text: "He [hasn't been sleeping|has not been sleeping] well lately.",
          cue: '(not sleep)',
          explain: 'Phủ định: "hasn\'t" + "been" + V-ing.',
        },
        {
          text: "You're out of breath. [Have you been running]?",
          cue: '(you run)',
          explain: 'Hỏi về hoạt động vừa xảy ra: Have + S + been + V-ing?',
        },
        {
          text: 'It [has been raining] all morning.',
          cue: '(rain)',
          explain: 'Chủ ngữ "it" đi với "has"; sau "been" là "raining".',
        },
        {
          text: 'They [have been calling] me all morning.',
          cue: '(call)',
          explain: 'Việc lặp lại đến bây giờ: have + been + V-ing.',
        },
        {
          text: 'I [have known] her for years.',
          cue: '(know)',
          explain: '"Know" là động từ trạng thái nên dùng hiện tại hoàn thành đơn "have known".',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về thì hiện tại hoàn thành tiếp diễn. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'I am learning English for three years.',
          answers: ['I have been learning English for three years.'],
          explain: 'Việc còn tiếp diễn với "for three years" dùng "have been learning", không dùng "am learning".',
        },
        {
          wrong: 'I live here since last year.',
          answers: ['I have been living here since last year.', 'I have lived here since last year.'],
          explain: 'Có "since last year" và việc còn tiếp diễn: dùng "have been living" (hoặc "have lived").',
        },
        {
          wrong: "I've been knowing him for years.",
          answers: ['I have known him for years.'],
          explain: '"Know" là động từ trạng thái, không dùng "been knowing".',
        },
        {
          wrong: "I've been wait for an hour.",
          answers: ['I have been waiting for an hour.'],
          explain: 'Sau "been" phải là "waiting", không phải "wait".',
        },
        {
          wrong: 'I have waiting for you.',
          answers: ['I have been waiting for you.'],
          explain: 'Thiếu "been": phải là "have been waiting".',
        },
        {
          wrong: "I've been writing three emails.",
          answers: ['I have written three emails.'],
          explain: 'Có số lượng "three emails" đã xong nên dùng hiện tại hoàn thành đơn "have written".',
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
          text: 'I am waiting for the bus.',
          cue: 'for twenty minutes',
          answers: ['I have been waiting for the bus for twenty minutes.'],
          explain: 'Thêm khoảng thời gian "for twenty minutes" thì dùng "have been waiting".',
        },
        {
          text: 'She works here.',
          cue: 'since last year',
          answers: ['She has been working here since last year.', 'She has worked here since last year.'],
          explain: 'Việc bắt đầu từ "last year" và còn tiếp diễn: "has been working" (hoặc "has worked").',
        },
        {
          text: 'He has been working today.',
          cue: 'phủ định',
          answers: ["He hasn't been working today.", 'He has not been working today.'],
          explain: 'Phủ định: "has" + "not" + "been" + V-ing.',
        },
        {
          text: 'He has been running.',
          cue: 'câu hỏi',
          answers: ['Has he been running?'],
          explain: 'Câu hỏi yes/no đảo "has" lên trước chủ ngữ.',
        },
        {
          text: 'Her eyes are red.',
          cue: 'she / cry',
          answers: ['She has been crying.', "She's been crying."],
          explain: 'Kết quả trước mắt (mắt đỏ) nên dùng "has been crying".',
        },
        {
          text: 'You are learning English.',
          cue: 'How long …?',
          answers: ['How long have you been learning English?'],
          explain: 'Hỏi khoảng thời gian: How long + have + S + been + V-ing?',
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
          id: 'how-long-now',
          task: 'Viết 2–3 câu về một việc bạn đang làm dở và đã kéo dài bao lâu. Dùng hiện tại hoàn thành tiếp diễn với for hoặc since.',
          target: 'present perfect continuous with for and since',
          model:
            'I have been learning English for three years. I have been reading a good book since Monday, and I have been living in this city since last year.',
        },
        {
          id: 'how-long-questions',
          task: 'Viết 2–3 câu hỏi How long …? về người khác và câu trả lời cho mỗi câu. Dùng hiện tại hoàn thành tiếp diễn.',
          target: 'How long + present perfect continuous',
          model:
            'How long have you been waiting? I have been waiting for twenty minutes. How long has Anna been working here? She has been working here since last year.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Present perfect continuous (I have been working)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-perfect-continuous-i-have-been-working',
    },
    {
      label: 'Cambridge Dictionary — Present perfect simple or present perfect continuous?',
      url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/present-perfect-simple-or-present-perfect-continuous',
    },
  ],
  ipa,
}
