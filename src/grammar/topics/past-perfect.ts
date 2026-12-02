import type { GrammarTopic } from '../types'
import { ipa } from './past-perfect.ipa'

export const pastPerfect: GrammarTopic = {
  id: 'past-perfect',
  summary:
    'Thì quá khứ hoàn thành (had + quá khứ phân từ) nói một việc đã xong trước một việc khác trong quá khứ; không dùng cho một việc quá khứ đơn lẻ.',
  theory: [
    {
      heading: 'Cấu trúc: had + quá khứ phân từ cho mọi chủ ngữ',
      text: "Thì quá khứ hoàn thành (past perfect) có dạng **had + quá khứ phân từ (past participle, V3)**. **Had** dùng cho **mọi chủ ngữ**: I, you, he, she, it, we, they — không chia theo ngôi, không thêm -s.\n\n- Khẳng định: **S + had + V3**: **She had left.**\n- Phủ định: **S + had not / hadn't + V3**: **They hadn't eaten.**\n- Câu hỏi: **Had + S + V3?**: **Had you seen it?**\n\nDạng viết tắt **'d** = **had**: **I'd finished**, **she'd left**. Nhưng **'d** cũng có thể là **would** (**I'd go** = I would go), nên phải nhìn động từ theo sau: **'d + V3** là had, **'d + động từ nguyên mẫu** là would.\n\nSau **had** luôn là **quá khứ phân từ**, không phải quá khứ đơn: **had gone** (không phải _had went_), **had seen** (không phải _had saw_).",
      table: {
        columns: ['Loại câu', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'S + had + V3', 'She had left.'],
          ['Phủ định', "S + had not / hadn't + V3", "They hadn't eaten."],
          ['Câu hỏi', 'Had + S + V3?', 'Had you seen it?'],
          ['Viết tắt', "I'd / she'd = had", "I'd finished. / She'd left."],
        ],
      },
      examples: [
        { en: 'She had left.', vi: 'Cô ấy đã rời đi (trước lúc đó).' },
        { en: "They hadn't eaten.", vi: 'Họ chưa ăn.', note: '"Hadn\'t" = "had not", sau đó là quá khứ phân từ "eaten".' },
        { en: 'Had you seen it?', vi: 'Lúc đó bạn đã xem nó chưa?', note: 'Câu hỏi: Had + chủ ngữ + quá khứ phân từ.' },
      ],
    },
    {
      heading: 'Dùng khi nào: việc xảy ra trước một việc quá khứ khác',
      text: 'Dùng quá khứ hoàn thành khi cần nói rõ một việc **đã xong trước** một việc khác trong quá khứ, hoặc trước một mốc thời gian trong quá khứ. Việc xảy ra trước dùng **had + V3**; việc xảy ra sau dùng **quá khứ đơn**.\n\nNó hay đi với **when**, **by the time**, **before**, **after**, **already**, **just**, **never ... before**: **When we got to the station, the train had left.** (tàu rời trước khi chúng tôi đến), **By last summer she had moved to a new apartment.** (trước mùa hè năm ngoái cô ấy đã chuyển đến căn hộ mới).',
      table: {
        columns: ['Mốc quá khứ (việc sau)', 'Việc xảy ra trước (had + V3)'],
        rows: [
          ['When we got to the station,', 'the train had left.'],
          ['By last summer,', 'she had moved to a new apartment.'],
          ['When we arrived,', 'he had already eaten.'],
        ],
      },
      examples: [
        {
          en: 'When we got to the station, the train had left.',
          vi: 'Khi chúng tôi đến ga, tàu đã chạy rồi.',
          note: 'Tàu rời trước; chúng tôi đến sau.',
        },
        {
          en: 'By last summer she had moved to a new apartment.',
          vi: 'Trước mùa hè năm ngoái, cô ấy đã chuyển đến một căn hộ mới.',
          note: '"By + mốc quá khứ" nghĩa là trước mốc đó việc đã xong.',
        },
        { en: 'He had already eaten when we arrived.', vi: 'Anh ấy đã ăn rồi khi chúng tôi đến.' },
      ],
    },
    {
      heading: 'So sánh: hai việc quá khứ đơn hay một việc dùng had',
      text: 'Khi kể hai việc trong quá khứ, hai cách nói cho hai nghĩa khác nhau:\n\n- **When we arrived, the movie started.** = phim bắt đầu đúng lúc chúng tôi đến (hai việc gần như cùng lúc, kể theo thứ tự).\n- **When we arrived, the movie had started.** = phim đã bắt đầu **trước** khi chúng tôi đến; chúng tôi bị lỡ một đoạn.\n\nVậy quá khứ hoàn thành **lùi một việc về trước**. Nếu câu đã có **before** hoặc **after**, thứ tự đã rõ, nên quá khứ đơn cũng đúng: **After she finished work, she went home.** = **After she had finished work, she went home.** Cả hai đều đúng; dạng có **had** nhấn mạnh việc đã xong trước.',
      examples: [
        { en: 'When we arrived, the movie started.', vi: 'Khi chúng tôi đến, bộ phim bắt đầu.', note: 'Hai việc gần như cùng lúc.' },
        {
          en: 'When we arrived, the movie had started.',
          vi: 'Khi chúng tôi đến, bộ phim đã bắt đầu rồi.',
          note: 'Phim bắt đầu trước khi chúng tôi đến.',
        },
        {
          en: 'After she finished work, she went home.',
          vi: 'Sau khi làm xong việc, cô ấy về nhà.',
          note: '"After" đã cho biết thứ tự, nên quá khứ đơn là đủ; "had finished" cũng đúng.',
        },
      ],
    },
    {
      heading: 'Quá khứ hoàn thành là "quá khứ của hiện tại hoàn thành"',
      text: "Một cách dễ nhớ: thì hiện tại hoàn thành nói kết quả **ở hiện tại**; quá khứ hoàn thành nói kết quả **ở một mốc trong quá khứ**.\n\n- **I've lost my key.** (bây giờ tôi không có chìa khóa) → **I had lost my key, so I couldn't get in.** (lúc đó tôi không vào được).\n- **She has never seen snow.** → **She had never seen snow before that trip.**\n\nVì vậy **already**, **just**, **never** vẫn dùng được, chỉ đổi **have/has** thành **had**: **They had already left when we called.**",
      examples: [
        {
          en: "I had lost my key, so I couldn't get in.",
          vi: 'Tôi bị mất chìa khóa nên không vào được.',
          note: 'Kết quả ở quá khứ: lúc đó tôi không vào được.',
        },
        { en: 'She had never seen snow before that trip.', vi: 'Cô ấy chưa từng thấy tuyết trước chuyến đi đó.' },
        { en: 'They had already left when we called.', vi: 'Họ đã rời đi rồi khi chúng tôi gọi.' },
      ],
    },
    {
      heading: 'Khi nào không dùng quá khứ hoàn thành',
      text: 'Không dùng quá khứ hoàn thành cho **một việc quá khứ đơn lẻ**, không có việc nào xảy ra trước nó: **Yesterday I went to the cinema.** (không nói _Yesterday I had gone to the cinema._)\n\nĐây là lỗi rất hay gặp của người Việt, vì tiếng Việt dùng **"đã"** cho mọi việc trong quá khứ. Trong tiếng Anh, **"đã"** thường chỉ là **quá khứ đơn**; chỉ dùng **had + V3** khi thật sự cần chỉ ra việc này xong trước việc kia.\n\nNếu muốn nói một việc **kéo dài** trước một mốc quá khứ, dùng quá khứ hoàn thành tiếp diễn (past perfect continuous, **had been doing**) — thuộc bài khác, ở đây chỉ cần nhận ra.',
      examples: [
        { en: 'Yesterday I went to the cinema.', vi: 'Hôm qua tôi đi xem phim.', note: 'Một việc quá khứ đơn lẻ: chỉ dùng quá khứ đơn.' },
        { en: 'Last week I visited my aunt.', vi: 'Tuần trước tôi đến thăm dì tôi.' },
        { en: 'We had dinner at home and went to bed early.', vi: 'Chúng tôi ăn tối ở nhà và đi ngủ sớm.' },
      ],
    },
  ],
  examples: [
    { en: 'When we got to the station, the train had left.', vi: 'Khi chúng tôi đến ga, tàu đã chạy rồi.' },
    { en: 'By last summer she had moved to a new apartment.', vi: 'Trước mùa hè năm ngoái, cô ấy đã chuyển đến một căn hộ mới.' },
    { en: "I had lost my key, so I couldn't get in.", vi: 'Tôi bị mất chìa khóa nên không vào được.' },
    { en: 'He had already eaten when we arrived.', vi: 'Anh ấy đã ăn rồi khi chúng tôi đến.' },
    {
      en: 'Had you seen the movie before that night?',
      vi: 'Bạn đã xem bộ phim đó trước đêm hôm ấy chưa?',
      note: 'Câu hỏi: Had + chủ ngữ + quá khứ phân từ.',
    },
    { en: "She hadn't finished her homework, so she stayed home.", vi: 'Cô ấy chưa làm xong bài tập nên ở nhà.' },
    { en: 'We had never met before that day.', vi: 'Trước ngày hôm đó, chúng tôi chưa từng gặp nhau.' },
    { en: 'After she had finished work, she went home.', vi: 'Sau khi làm xong việc, cô ấy về nhà.' },
    {
      en: "I'd just sat down when the phone rang.",
      vi: 'Tôi vừa ngồi xuống thì điện thoại reo.',
      note: '"I\'d" ở đây là "I had", không phải "I would".',
    },
    {
      en: 'When we arrived, the movie started.',
      vi: 'Khi chúng tôi đến, bộ phim bắt đầu.',
      note: 'Hai việc gần như cùng lúc nên dùng quá khứ đơn; muốn nói phim đã bắt đầu trước thì dùng "had started".',
    },
  ],
  mistakes: [
    {
      wrong: 'Last week I had visited my aunt.',
      right: 'Last week I visited my aunt.',
      why: 'Chỉ có một việc trong quá khứ, không có việc nào trước đó, nên dùng quá khứ đơn. Tiếng Việt nói "đã" nhưng tiếng Anh không cần "had".',
    },
    {
      wrong: 'When I arrived, she has already left.',
      right: 'When I arrived, she had already left.',
      why: 'Câu kể ở quá khứ (when I arrived) nên dùng "had already left"; "has left" là hiện tại hoàn thành, chỉ nói kết quả ở hiện tại.',
    },
    {
      wrong: 'She had went home before I called.',
      right: 'She had gone home before I called.',
      why: 'Sau "had" phải là quá khứ phân từ "gone", không phải quá khứ đơn "went".',
    },
    {
      wrong: 'He had finish his work before dinner.',
      right: 'He had finished his work before dinner.',
      why: 'Sau "had" phải là quá khứ phân từ "finished", không phải động từ nguyên mẫu "finish".',
    },
    {
      wrong: 'By the time we arrived, the movie already started.',
      right: 'By the time we arrived, the movie had already started.',
      why: 'Thiếu "had": việc đã xong trước mốc "we arrived" nên phải là "had already started".',
    },
    {
      wrong: 'After she had finished work, she had gone home.',
      right: 'After she had finished work, she went home.',
      why: 'Chỉ việc xảy ra trước dùng "had finished"; việc xảy ra sau dùng quá khứ đơn "went".',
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
          text: 'He ___ already left when we arrived.',
          options: ['has', 'have', 'had'],
          answer: 2,
          explain: 'Việc xảy ra trước mốc "when we arrived" nên dùng "had", đi với mọi chủ ngữ.',
        },
        {
          text: 'She had ___ home before I called.',
          options: ['go', 'went', 'gone'],
          answer: 2,
          explain: 'Sau "had" phải là quá khứ phân từ "gone", không dùng "went".',
        },
        {
          text: 'By the time we arrived, the movie ___ started.',
          options: ['has', 'had', 'was'],
          answer: 1,
          explain: '"By the time + quá khứ" chỉ mốc trong quá khứ, nên dùng "had started".',
        },
        {
          text: 'It was the first time I ___ the sea.',
          options: ['saw', 'had seen', 'have seen'],
          answer: 1,
          explain: '"It was the first time" nói về một mốc quá khứ, nên dùng quá khứ hoàn thành "had seen".',
        },
        {
          text: 'Tàu đã rời trước khi chúng tôi đến ga.',
          options: [
            'When we got to the station, the train left.',
            'When we got to the station, the train had left.',
            'When we got to the station, the train has left.',
          ],
          answer: 1,
          explain: 'Việc xảy ra trước là tàu rời, nên dùng "had left".',
        },
        {
          text: 'Khi tôi đến, bữa tiệc đã kết thúc.',
          options: ['When I arrived, the party ended.', 'When I arrived, the party had ended.', 'When I arrived, the party has ended.'],
          answer: 1,
          explain: 'Bữa tiệc kết thúc trước khi tôi đến, nên dùng "had ended".',
        },
        {
          text: 'Khi tôi đến, cô ấy vẫn chưa làm xong bài tập.',
          options: [
            "When I arrived, she didn't finish her homework.",
            "When I arrived, she hadn't finished her homework.",
            "When I arrived, she hasn't finished her homework.",
          ],
          answer: 1,
          explain: 'Việc chưa xong tính đến mốc quá khứ "when I arrived", nên dùng "hadn\'t finished".',
        },
        {
          text: 'She ___ never seen the sea before that trip.',
          options: ['has', 'had', 'was'],
          answer: 1,
          explain: '"Before that trip" là mốc trong quá khứ, nên dùng "had never seen".',
        },
      ],
    },
    {
      id: 'gap-verb-form',
      title: 'Complete the sentence',
      instruction: 'Điền dạng đúng của động từ trong ngoặc; việc xảy ra trước dùng quá khứ hoàn thành.',
      kind: 'gap',
      items: [
        {
          text: 'When we got to the station, the train [had left].',
          cue: '(leave)',
          explain: 'Tàu rời trước khi chúng tôi đến: "had left".',
        },
        {
          text: 'By the time I was twenty, I [had lived] in three cities.',
          cue: '(live)',
          explain: 'Tính đến mốc "I was twenty" trong quá khứ: "had lived".',
        },
        {
          text: "She [hadn't finished|had not finished] her homework when I arrived.",
          cue: '(not finish)',
          explain: 'Phủ định: "had not / hadn\'t" + quá khứ phân từ "finished".',
        },
        {
          text: 'He [had] already eaten when we arrived.',
          cue: '(have)',
          explain: 'Việc ăn xong trước khi chúng tôi đến, nên dùng "had".',
        },
        {
          text: 'I [had] never seen snow before that trip.',
          cue: '(have)',
          explain: '"Never ... before" với mốc quá khứ: "had never seen".',
        },
        {
          text: '[Had] you ever seen snow before that trip?',
          cue: '(have)',
          explain: 'Câu hỏi quá khứ hoàn thành: Had + chủ ngữ + quá khứ phân từ.',
        },
        {
          text: 'It was the first time we [had met].',
          cue: '(meet)',
          explain: 'Sau "It was the first time" dùng quá khứ hoàn thành "had met".',
        },
        {
          text: 'After she [had finished|finished] work, she went home.',
          cue: '(finish)',
          explain: '"After" đã cho biết thứ tự nên "finished" cũng đúng; "had finished" nhấn mạnh việc đã xong trước.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về thì quá khứ hoàn thành. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'Last week I had visited my aunt.',
          answers: ['Last week I visited my aunt.'],
          explain: 'Chỉ một việc quá khứ, không có việc nào trước đó: dùng quá khứ đơn "visited".',
        },
        {
          wrong: 'She had went home before I called.',
          answers: ['She had gone home before I called.'],
          explain: 'Sau "had" dùng quá khứ phân từ "gone".',
        },
        {
          wrong: 'He had finish his work before dinner.',
          answers: ['He had finished his work before dinner.'],
          explain: 'Sau "had" dùng quá khứ phân từ "finished", không dùng "finish".',
        },
        {
          wrong: 'By the time we arrived, the movie already started.',
          answers: ['By the time we arrived, the movie had already started.', 'By the time we arrived, the movie had started already.'],
          explain: 'Thiếu "had": việc đã xong trước "we arrived" nên phải là "had already started".',
        },
        {
          wrong: 'After she had finished work, she had gone home.',
          answers: ['After she had finished work, she went home.'],
          explain: 'Chỉ việc trước dùng "had finished"; việc sau dùng quá khứ đơn "went".',
        },
        {
          wrong: 'When we got there, the train has left.',
          answers: ['When we got there, the train had left.'],
          explain: 'Câu kể ở quá khứ nên dùng "had left", không dùng hiện tại hoàn thành "has left".',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu theo gợi ý, dùng thì quá khứ hoàn thành.',
      kind: 'transform',
      items: [
        {
          text: 'She finished work. Then she went home.',
          cue: 'after',
          answers: ['After she had finished work, she went home.', 'She went home after she had finished work.'],
          explain: 'Việc xong trước (finish work) dùng "had finished"; việc sau dùng quá khứ đơn.',
        },
        {
          text: 'I have lost my key.',
          cue: 'đổi sang quá khứ hoàn thành',
          answers: ['I had lost my key.'],
          explain: 'Quá khứ hoàn thành là "quá khứ của hiện tại hoàn thành": "have lost" → "had lost".',
        },
        {
          text: 'They ate dinner. We arrived after that.',
          cue: 'by the time',
          answers: ['They had eaten dinner by the time we arrived.', 'By the time we arrived, they had eaten dinner.'],
          explain: '"By the time" + quá khứ, việc xong trước dùng "had eaten".',
        },
        {
          text: 'She has never seen snow.',
          cue: 'before that trip',
          answers: ['She had never seen snow before that trip.'],
          explain: '"Have seen" lùi thành "had seen" khi mốc là "before that trip" trong quá khứ.',
        },
        {
          text: 'He finished the report.',
          cue: 'phủ định, dùng had',
          answers: ["He hadn't finished the report.", 'He had not finished the report.'],
          explain: 'Phủ định: "had not / hadn\'t" + quá khứ phân từ "finished".',
        },
        {
          text: 'You saw the movie.',
          cue: 'câu hỏi, dùng had',
          answers: ['Had you seen the movie?'],
          explain: 'Câu hỏi: đảo "had" lên trước chủ ngữ, sau đó là quá khứ phân từ "seen".',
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
          id: 'missed-train',
          task: 'Viết 2–3 câu kể một lần bạn đến muộn. Dùng when hoặc by the time với thì quá khứ hoàn thành cho việc đã xảy ra trước khi bạn đến.',
          target: 'past perfect for an earlier past action: had + past participle with when / by the time',
          model: 'When I got to the station, the train had left. By the time I arrived, my friends had already gone inside.',
        },
        {
          id: 'past-of-present-perfect',
          task: 'Viết 2–3 câu kể một chuyện trong quá khứ: một việc bạn đã làm xong hoặc chưa từng làm trước đó, và kết quả lúc đó.',
          target: 'past perfect as the past of the present perfect: had + past participle, never ... before',
          model: "I had lost my key, so I couldn't get into my apartment. I had never lost a key before that day.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Past perfect simple (I had worked)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/past-perfect-simple-i-had-worked',
    },
    {
      label: 'Cambridge Dictionary — Past perfect simple or past simple?',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/past-perfect-simple-or-past-simple',
    },
  ],
  ipa,
}
