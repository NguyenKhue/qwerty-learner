import type { GrammarTopic } from '../types'
import { ipa } from './find-make-keep.ipa'

export const findMakeKeep: GrammarTopic = {
  id: 'find-make-keep',
  summary:
    'find / make / keep + tân ngữ + tính từ: find nói mình thấy ai, cái gì thế nào sau khi đã trải nghiệm; make là làm cho trở thành; keep là giữ ở trạng thái đó. Sau tân ngữ là tính từ, không phải trạng từ.',
  theory: [
    {
      heading: 'find + tân ngữ + tính từ: thấy ai, cái gì thế nào',
      text: '**find + tân ngữ (object) + tính từ (adjective)** nói cảm nhận của mình **sau khi đã trải nghiệm**: đã đọc, đã dùng, đã gặp rồi mới thấy vậy. **I find this book really interesting.** (tôi đọc rồi, thấy hay)\n\nSo với câu **I think this book is interesting.**, think chỉ là một ý kiến, có thể chưa đọc; find cho thấy bạn đã tự trải nghiệm. Khi nói về trải nghiệm của mình, find nghe tự nhiên hơn.\n\nTính từ đứng **ngay sau tân ngữ**, không cần **is**: **I find her friendly.** (không nói _I find her is friendly_). Quá khứ của find là **found**: **I found the interview difficult.**\n\nTiếng Việt nói _tôi thấy cuốn sách này hay_, nên người học hay chen **is** vào giữa. Dạng có **that** (**I find that this book is interesting.**) vẫn đúng, nhưng dạng ngắn không có is tự nhiên hơn.',
      table: {
        columns: ['Dạng', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'Chủ ngữ + find(s) + tân ngữ + tính từ', 'I find this book really interesting.'],
          ['Quá khứ', 'Chủ ngữ + found + tân ngữ + tính từ', 'I found the interview difficult.'],
          ['Phủ định', "Chủ ngữ + don't/doesn't find + tân ngữ + tính từ", "I don't find it hard to work late."],
          ['Câu hỏi', 'Do/Does + chủ ngữ + find + tân ngữ + tính từ?', 'Do you find the new screen confusing?'],
        ],
      },
      examples: [
        { en: 'I find this book really interesting.', vi: 'Tôi thấy cuốn sách này rất hay.', note: 'Đã đọc rồi mới thấy hay.' },
        { en: 'I found the interview difficult.', vi: 'Tôi thấy buổi phỏng vấn khó.', note: 'found là quá khứ của find.' },
        {
          en: 'Do you find the new screen confusing?',
          vi: 'Bạn có thấy màn hình mới khó hiểu không?',
          note: 'Không có is giữa "the new screen" và "confusing".',
        },
      ],
    },
    {
      heading: 'find it + tính từ + to + động từ: thấy làm việc gì thế nào',
      text: "Khi điều bạn nhận xét là **một việc làm**, đặt **it** vào chỗ tân ngữ rồi đưa việc đó ra sau: **find it + tính từ + to + động từ**. **I find it hard to wake up early.** (Tôi thấy khó mà dậy sớm.)\n\n**it** ở đây là tân ngữ giả (preparatory object): nó giữ chỗ cho **to wake up early**. Không được bỏ **it**: không nói _I find hard to wake up early_.\n\nTính từ hay gặp: **hard**, **difficult**, **easy**, **useful**, **helpful**, **strange**, **rewarding**. Phủ định và câu hỏi giống phần trên: **I don't find it hard to work late.** / **Do you find it easy to focus at home?**",
      examples: [
        { en: 'I find it hard to wake up early.', vi: 'Tôi thấy khó mà dậy sớm.', note: 'it giữ chỗ cho "to wake up early".' },
        {
          en: 'Many developers find it difficult to apply SOLID to old code.',
          vi: 'Nhiều lập trình viên thấy khó áp dụng SOLID vào code cũ.',
        },
        {
          en: 'I find it rewarding to mentor junior developers.',
          vi: 'Tôi thấy việc hướng dẫn các bạn junior rất đáng làm.',
          note: 'Câu hay dùng khi phỏng vấn.',
        },
      ],
    },
    {
      heading: 'make, keep, leave + tân ngữ + tính từ',
      text: 'Cùng mẫu **động từ + tân ngữ + tính từ** còn có ba động từ hay gặp:\n\n- **make + tân ngữ + tính từ**: làm cho ai, cái gì **trở thành** thế nào. **The news made me very happy.**\n- **keep + tân ngữ + tính từ**: **giữ** ai, cái gì **ở** trạng thái đó. **Small functions keep the code clean.**\n- **leave + tân ngữ + tính từ**: **để nguyên** như vậy. **Please leave the window open.**\n\nVới **make**, nếu sau tân ngữ là động từ thì dùng **động từ nguyên mẫu không có to**: **The song makes me feel happy.** (không nói _makes me to feel_). Ngắn hơn nữa là **The song makes me happy.**',
      table: {
        columns: ['Động từ', 'Nghĩa', 'Ví dụ'],
        rows: [
          ['find', 'thấy (theo trải nghiệm)', 'I find the job exhausting.'],
          ['make', 'làm cho trở thành', 'The news made me very happy.'],
          ['keep', 'giữ ở trạng thái đó', 'Small functions keep the code clean.'],
          ['leave', 'để nguyên như vậy', 'Please leave the window open.'],
        ],
      },
      examples: [
        { en: 'The news made me very happy.', vi: 'Tin đó làm tôi rất vui.', note: 'made là quá khứ của make.' },
        { en: 'Small functions keep the code clean.', vi: 'Các hàm nhỏ giữ cho code gọn gàng.' },
        { en: 'Please leave the window open.', vi: 'Làm ơn cứ để cửa sổ mở.' },
      ],
    },
    {
      heading: 'Tính từ, không phải trạng từ; đuôi -ing hay -ed?',
      text: 'Từ đứng sau tân ngữ mô tả **tân ngữ**, không mô tả hành động, nên phải là **tính từ**: **I find it easy.** (không nói _I find it easily_). **The test made me nervous.** (không nói _made me nervously_).\n\nVới cặp tính từ đuôi **-ing** và **-ed**, nhìn vào tân ngữ:\n\n- Tân ngữ là **sự việc gây ra cảm giác** → **-ing**: **I find the job exhausting.** / **I find this movie boring.**\n- Tân ngữ là **người có cảm giác** (thường sau make) → **-ed**: **The long meeting made me exhausted.**\n\nKhông nói _I find the job exhausted_, vì công việc không tự thấy mệt; nó làm người ta mệt.',
      table: {
        columns: ['Tân ngữ', 'Đuôi', 'Ví dụ'],
        rows: [
          ['Sự việc gây ra cảm giác', '-ing', 'I find the job exhausting.'],
          ['Người có cảm giác', '-ed', 'The long meeting made me exhausted.'],
        ],
      },
      examples: [
        { en: 'I find this movie boring.', vi: 'Tôi thấy bộ phim này chán.', note: 'Bộ phim gây chán: boring.' },
        {
          en: 'The long meeting made me exhausted.',
          vi: 'Cuộc họp dài làm tôi kiệt sức.',
          note: 'Tôi là người thấy mệt: exhausted.',
        },
      ],
    },
  ],
  examples: [
    { en: 'I find this book really interesting.', vi: 'Tôi thấy cuốn sách này rất hay.' },
    { en: 'I found the interview difficult.', vi: 'Tôi thấy buổi phỏng vấn khó.', note: 'found là quá khứ của find.' },
    { en: 'Do you find the new screen confusing?', vi: 'Bạn có thấy màn hình mới khó hiểu không?' },
    {
      en: "I don't find it hard to work late.",
      vi: 'Tôi không thấy khó khi làm việc muộn.',
      note: "Phủ định: don't find it + tính từ + to + động từ.",
    },
    { en: 'I find it hard to wake up early.', vi: 'Tôi thấy khó mà dậy sớm.', note: 'Không bỏ it.' },
    {
      en: 'Many developers find it difficult to apply SOLID to old code.',
      vi: 'Nhiều lập trình viên thấy khó áp dụng SOLID vào code cũ.',
    },
    { en: 'I find it rewarding to mentor junior developers.', vi: 'Tôi thấy việc hướng dẫn các bạn junior rất đáng làm.' },
    {
      en: 'I find the job exhausting, but I love it.',
      vi: 'Tôi thấy công việc làm mình kiệt sức, nhưng tôi yêu nó.',
      note: 'Công việc gây mệt: exhausting.',
    },
    { en: 'The news made me very happy.', vi: 'Tin đó làm tôi rất vui.' },
    {
      en: 'Clear names make the code easier to read.',
      vi: 'Tên rõ ràng làm code dễ đọc hơn.',
      note: 'make + tân ngữ + tính từ so sánh hơn.',
    },
    { en: 'Small functions keep the code clean.', vi: 'Các hàm nhỏ giữ cho code gọn gàng.' },
    { en: 'Please leave the window open.', vi: 'Làm ơn cứ để cửa sổ mở.' },
  ],
  mistakes: [
    {
      wrong: 'I find it easily to learn English.',
      right: 'I find it easy to learn English.',
      why: 'Sau tân ngữ là tính từ (easy), không dùng trạng từ (easily).',
    },
    {
      wrong: 'I find difficult to wake up early.',
      right: 'I find it difficult to wake up early.',
      why: 'Khi nhận xét một việc làm, phải có tân ngữ giả it: find it + tính từ + to + động từ.',
    },
    {
      wrong: 'I find this book is interesting.',
      right: 'I find this book interesting.',
      why: 'Không chen is giữa tân ngữ và tính từ. Muốn giữ is thì phải dùng find that: I find that this book is interesting.',
    },
    {
      wrong: 'I find the job exhausted.',
      right: 'I find the job exhausting.',
      why: 'Công việc là sự việc gây mệt nên dùng đuôi -ing; -ed dành cho người thấy mệt.',
    },
    {
      wrong: 'The song makes me to feel happy.',
      right: 'The song makes me feel happy.',
      why: 'make + tân ngữ + động từ nguyên mẫu không có to. Ngắn hơn: The song makes me happy.',
    },
  ],
  exercises: [
    {
      id: 'choose-form',
      title: 'Choose the right form',
      instruction: 'Chọn từ hoặc câu tiếng Anh đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: 'I find this app very ___.',
          options: ['useful', 'usefully', 'use'],
          answer: 0,
          explain: 'Sau tân ngữ "this app" là tính từ: useful.',
        },
        {
          text: 'I find ___ hard to focus in a noisy office.',
          options: ['it', 'is', 'so'],
          answer: 0,
          explain: 'find it + tính từ + to + động từ; it là tân ngữ giả.',
        },
        {
          text: 'I find the job ___, but I love it.',
          options: ['exhausting', 'exhausted', 'exhaust'],
          answer: 0,
          explain: 'Công việc gây mệt nên dùng đuôi -ing.',
        },
        {
          text: 'The long meeting made me ___.',
          options: ['tired', 'tiredly', 'to tired'],
          answer: 0,
          explain: 'Tôi là người thấy mệt: make + tân ngữ + tính từ -ed.',
        },
        {
          text: 'Tôi thấy buổi phỏng vấn khá khó.',
          options: [
            'I found the interview quite difficult.',
            'I found the interview quite difficultly.',
            'I found quite difficult the interview.',
          ],
          answer: 0,
          explain: 'found + tân ngữ + tính từ: tân ngữ đứng trước, tính từ đứng sau.',
        },
        {
          text: 'The good news made her ___.',
          options: ['happy', 'happily', 'to happy'],
          answer: 0,
          explain: 'make + tân ngữ + tính từ: made her happy.',
        },
        {
          text: 'Please keep the door ___.',
          options: ['closed', 'closely', 'to close'],
          answer: 0,
          explain: 'keep + tân ngữ + tính từ: keep the door closed (giữ cửa đóng).',
        },
        {
          text: 'Do you ___ the new screen confusing?',
          options: ['find', 'think', 'feel'],
          answer: 0,
          explain: 'find + tân ngữ + tính từ. Dùng think thì phải có is: Do you think the new screen is confusing?',
        },
      ],
    },
    {
      id: 'fill-the-gap',
      title: 'Fill in the gap',
      instruction: 'Gõ từ còn thiếu. Nếu có gợi ý trong ngoặc, đổi nó sang dạng đúng.',
      kind: 'gap',
      items: [
        { text: 'I find [it] hard to wake up early.', explain: 'Tân ngữ giả it giữ chỗ cho "to wake up early".' },
        { text: 'I find this book really [interesting].', cue: '(interest)', explain: 'Cuốn sách gây hứng thú: interesting.' },
        { text: 'I [found] the interview difficult.', cue: '(find, quá khứ)', explain: 'Quá khứ của find là found.' },
        { text: 'Most users find the new screen [confusing].', cue: '(confuse)', explain: 'Màn hình gây khó hiểu: confusing.' },
        { text: 'The long meeting made me [exhausted].', cue: '(exhaust)', explain: 'Tôi là người thấy mệt: exhausted.' },
        {
          text: 'I find it [easy] to learn new tools.',
          cue: '(easily)',
          explain: 'Sau "find it" là tính từ easy, không phải trạng từ easily.',
        },
        { text: 'Small functions [keep] the code clean.', cue: '(giữ)', explain: 'keep + tân ngữ + tính từ: giữ cho code gọn.' },
        { text: 'The news [made] me very happy.', cue: '(make, quá khứ)', explain: 'Quá khứ của make là made.' },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về find, make hoặc keep + tân ngữ + tính từ. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'I find it easily to learn English.',
          answers: ['I find it easy to learn English.'],
          explain: 'Dùng tính từ easy, không dùng trạng từ easily.',
        },
        {
          wrong: 'I find difficult to focus in a noisy office.',
          answers: ['I find it difficult to focus in a noisy office.'],
          explain: 'Thiếu tân ngữ giả it: find it difficult to focus.',
        },
        {
          wrong: 'I find this book is interesting.',
          answers: ['I find this book interesting.', 'I find that this book is interesting.'],
          explain: 'Bỏ is: find + tân ngữ + tính từ. Hoặc giữ is và thêm that.',
        },
        {
          wrong: 'I find the job exhausted.',
          answers: ['I find the job exhausting.'],
          explain: 'Công việc gây mệt nên dùng exhausting.',
        },
        {
          wrong: 'The song makes me to feel happy.',
          answers: ['The song makes me feel happy.'],
          explain: 'make + tân ngữ + động từ nguyên mẫu không có to.',
        },
        {
          wrong: 'The test made me nervously.',
          answers: ['The test made me nervous.'],
          explain: 'Sau tân ngữ là tính từ nervous, không phải trạng từ nervously.',
        },
      ],
    },
    {
      id: 'rewrite',
      title: 'Rewrite the sentence',
      instruction: 'Viết lại câu bắt đầu bằng gợi ý, giữ nguyên nghĩa.',
      kind: 'transform',
      items: [
        {
          text: 'Waking up early is hard for me.',
          cue: 'I find it ... to',
          answers: ['I find it hard to wake up early.'],
          explain: 'find it + tính từ + to + động từ.',
        },
        {
          text: 'The interview was difficult for me.',
          cue: 'I found ...',
          answers: ['I found the interview difficult.'],
          explain: 'found + tân ngữ + tính từ.',
        },
        {
          text: 'When I heard the news, I was very happy.',
          cue: 'The news made ...',
          answers: ['The news made me very happy.', 'The news made me happy.'],
          explain: 'make + tân ngữ + tính từ.',
        },
        {
          text: 'Mentoring junior developers is rewarding for me.',
          cue: 'I find it ... to',
          answers: ['I find it rewarding to mentor junior developers.'],
          explain: 'Đưa việc làm ra sau dạng to + động từ, it đứng ở chỗ tân ngữ.',
        },
        {
          text: 'Is the new screen confusing for you?',
          cue: 'Do you find ...',
          answers: ['Do you find the new screen confusing?'],
          explain: 'Câu hỏi: Do + chủ ngữ + find + tân ngữ + tính từ?',
        },
        {
          text: "Don't open the door.",
          cue: 'Keep ... closed',
          answers: ['Keep the door closed.', 'Please keep the door closed.'],
          explain: 'keep + tân ngữ + tính từ: giữ cửa ở trạng thái đóng.',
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
          id: 'my-work',
          task: 'Viết 3–4 câu về công việc hoặc việc học của bạn. Dùng find + tân ngữ + tính từ, find it + tính từ + to + động từ, và một câu với make + tân ngữ + tính từ.',
          target: 'find/make + object + adjective; find it + adjective + to-infinitive',
          model:
            'I find my job interesting, but I find it hard to focus in a noisy office. Long meetings make me tired. I find it rewarding to help junior developers.',
        },
        {
          id: 'interview-answer',
          task: 'Trả lời câu hỏi phỏng vấn "What do you find most challenging about your work?" trong 2–3 câu. Dùng find it + tính từ + to + động từ và keep + tân ngữ + tính từ.',
          target: 'find it + adjective + to-infinitive; keep + object + adjective',
          model:
            'I find it challenging to estimate big tasks. I split them into small steps, and that keeps the plan clear. I also find it useful to ask for feedback early.',
        },
      ],
    },
  ],
  references: [
    {
      label: "Oxford Learner's Dictionaries — find (American English)",
      url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/find',
    },
    {
      label: 'Longman Dictionary of Contemporary English — find',
      url: 'https://www.ldoceonline.com/dictionary/find',
    },
    {
      label: "Oxford Learner's Dictionaries — make (American English)",
      url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/make_1',
    },
    {
      label: "Oxford Learner's Dictionaries — keep (American English)",
      url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/keep_1',
    },
  ],
  ipa,
}
