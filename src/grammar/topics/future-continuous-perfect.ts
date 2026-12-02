import type { GrammarTopic } from '../types'
import { ipa } from './future-continuous-perfect.ipa'

export const futureContinuousPerfect: GrammarTopic = {
  id: 'future-continuous-perfect',
  summary:
    'Tương lai tiếp diễn (will be + V-ing) nói việc đang diễn ra tại một lúc trong tương lai; tương lai hoàn thành (will have + V3) nói việc đã xong trước một mốc tương lai.',
  theory: [
    {
      heading: 'Tương lai tiếp diễn: will be + V-ing',
      text: "Tương lai tiếp diễn (future continuous) nói một việc **đang diễn ra** tại **một thời điểm trong tương lai**: việc đã bắt đầu trước lúc đó và vẫn còn tiếp tục.\n\n**This time tomorrow, I'll be flying to Tokyo.** = Giờ này ngày mai, tôi đang bay (chuyến bay bắt đầu trước và còn tiếp tục).\n\nCông thức: **will be + V-ing** cho mọi chủ ngữ. Phủ định: **won't be + V-ing**. Câu hỏi: **Will + S + be + V-ing?**\n\nHay đi với **this time tomorrow / next week**, **at eight o'clock tonight**, **when you arrive**.",
      table: {
        columns: ['Loại câu', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'S + will be + V-ing', "I'll be working at eight."],
          ['Phủ định', "S + won't be + V-ing", "She won't be sleeping."],
          ['Câu hỏi', 'Will + S + be + V-ing?', 'Will you be using the car?'],
        ],
      },
      examples: [
        {
          en: "This time tomorrow, I'll be flying to Tokyo.",
          vi: 'Giờ này ngày mai, tôi đang bay đến Tokyo.',
          note: 'Việc đang diễn ra tại một lúc trong tương lai.',
        },
        { en: "Don't call at eight. We'll be having dinner.", vi: 'Đừng gọi lúc tám giờ. Lúc đó chúng tôi đang ăn tối.' },
        { en: "When you arrive, I'll be waiting at the gate.", vi: 'Khi bạn đến, tôi sẽ đang đợi ở cổng.' },
      ],
    },
    {
      heading: 'Will you be …? hỏi kế hoạch một cách lịch sự',
      text: "Tương lai tiếp diễn còn dùng để nói một việc **sẽ xảy ra theo kế hoạch, như lẽ thường**: **I'll be seeing Anna tomorrow, so I can give her the book.**\n\nĐặc biệt, **Will you be + V-ing?** là cách **hỏi kế hoạch của người khác một cách lịch sự**, nhất là trước khi nhờ vả: **Will you be using the car tonight?** (lịch sự hơn _Will you use the car?_, nghe giống một lời yêu cầu).",
      examples: [
        {
          en: "I'll be seeing Anna tomorrow, so I can give her the book.",
          vi: 'Mai tôi sẽ gặp Anna, nên tôi có thể đưa sách cho cô ấy.',
        },
        {
          en: 'Will you be using the car tonight?',
          vi: 'Tối nay bạn có dùng xe không?',
          note: 'Hỏi kế hoạch một cách lịch sự.',
        },
        { en: 'Will you be staying for dinner?', vi: 'Bạn có ở lại ăn tối không?' },
      ],
    },
    {
      heading: 'Tương lai hoàn thành: will have + V3',
      text: "Tương lai hoàn thành (future perfect) nói một việc **sẽ đã xong trước** một mốc trong tương lai. Ta đứng ở mốc đó và **nhìn lại**.\n\n**By Friday, I'll have finished the report.** = Trước (hoặc muộn nhất là) thứ Sáu, bản báo cáo đã xong.\n\nCông thức: **will have + V3** cho mọi chủ ngữ. Phủ định: **won't have + V3**. Câu hỏi: **Will + S + have + V3?**\n\nRất hay đi với **by + mốc thời gian** (by Friday, by next year, by the time you arrive): **by** = không muộn hơn.\n\nĐi với **for** để nói độ dài tính đến một mốc tương lai: **By next June, we'll have lived here for ten years.**",
      table: {
        columns: ['Loại câu', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'S + will have + V3', "I'll have finished by Friday."],
          ['Phủ định', "S + won't have + V3", "They won't have arrived by noon."],
          ['Câu hỏi', 'Will + S + have + V3?', 'Will you have finished by six?'],
        ],
      },
      examples: [
        { en: "By Friday, I'll have finished the report.", vi: 'Trước thứ Sáu, tôi sẽ làm xong bản báo cáo.' },
        {
          en: "By next June, we'll have lived here for ten years.",
          vi: 'Đến tháng Sáu năm sau, chúng tôi sẽ sống ở đây được mười năm.',
        },
        {
          en: "They won't have arrived by noon.",
          vi: 'Trước trưa họ sẽ chưa đến nơi đâu.',
          note: "Phủ định: won't have + V3.",
        },
      ],
    },
    {
      heading: 'So sánh và lỗi hay gặp',
      text: "- **will be + V-ing**: việc **đang diễn ra** lúc đó. **At nine, I'll be cooking dinner.**\n- **will have + V3**: việc **đã xong** trước lúc đó. **By nine, I'll have cooked dinner.**\n\nSau **by the time / when + mệnh đề** về tương lai, vế đó dùng **hiện tại đơn**, không dùng will (bài 22): **By the time you get here, we'll have left.** (không phải _By the time you will get here_).\n\nTương lai hoàn thành tiếp diễn (**will have been + V-ing**) nhấn mạnh độ dài: **By June, I'll have been working here for a year.** Chỉ cần nhận ra.\n\nLỗi hay gặp: thiếu **be** (_I will working_), thiếu **have** (_I will finished_), dùng quá khứ đơn sau **have** (_will have went_).",
      examples: [
        { en: "At nine, I'll be cooking dinner.", vi: 'Lúc chín giờ, tôi sẽ đang nấu bữa tối.' },
        { en: "By nine, I'll have cooked dinner.", vi: 'Trước chín giờ, tôi sẽ nấu xong bữa tối.' },
        {
          en: "By the time you get here, we'll have left.",
          vi: 'Khi bạn đến đây thì chúng tôi đã đi rồi.',
          note: '"By the time" + hiện tại đơn.',
        },
      ],
    },
  ],
  examples: [
    { en: "This time tomorrow, I'll be flying to Tokyo.", vi: 'Giờ này ngày mai, tôi đang bay đến Tokyo.' },
    { en: "Don't call at eight. We'll be having dinner.", vi: 'Đừng gọi lúc tám giờ. Lúc đó chúng tôi đang ăn tối.' },
    { en: "When you arrive, I'll be waiting at the gate.", vi: 'Khi bạn đến, tôi sẽ đang đợi ở cổng.' },
    { en: 'Will you be using the car tonight?', vi: 'Tối nay bạn có dùng xe không?' },
    { en: "She won't be working next Monday.", vi: 'Thứ Hai tới cô ấy sẽ không làm việc.' },
    { en: "By Friday, I'll have finished the report.", vi: 'Trước thứ Sáu, tôi sẽ làm xong bản báo cáo.' },
    { en: "By next June, we'll have lived here for ten years.", vi: 'Đến tháng Sáu năm sau, chúng tôi sẽ sống ở đây được mười năm.' },
    { en: "They won't have arrived by noon.", vi: 'Trước trưa họ sẽ chưa đến nơi đâu.' },
    { en: 'Will you have finished by six?', vi: 'Trước sáu giờ bạn sẽ xong chưa?' },
    { en: "By the time you get here, we'll have left.", vi: 'Khi bạn đến đây thì chúng tôi đã đi rồi.' },
  ],
  mistakes: [
    {
      wrong: 'This time tomorrow I will lie on the beach.',
      right: 'This time tomorrow I will be lying on the beach.',
      why: 'Việc đang diễn ra tại một lúc trong tương lai: will be + V-ing.',
    },
    {
      wrong: 'At eight I will working.',
      right: 'At eight I will be working.',
      why: 'Thiếu "be": will be + V-ing.',
    },
    {
      wrong: 'By Friday I will finished the project.',
      right: 'By Friday I will have finished the project.',
      why: 'Thiếu "have": will have + V3.',
    },
    {
      wrong: 'By next year she will have went to ten countries.',
      right: 'By next year she will have been to ten countries.',
      why: 'Sau "have" dùng quá khứ phân từ; "đã đến (rồi về)" là "been to".',
    },
    {
      wrong: "By the time you will arrive, we'll have eaten.",
      right: "By the time you arrive, we'll have eaten.",
      why: 'Vế "by the time" nói về tương lai dùng hiện tại đơn, không dùng will.',
    },
    {
      wrong: 'Will you use the car tonight? I need it.',
      right: 'Will you be using the car tonight? I need it.',
      why: 'Hỏi kế hoạch một cách lịch sự dùng "Will you be + V-ing?"; "Will you use…?" nghe như một lời yêu cầu.',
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
          text: "Don't call me at ten tonight. I ___.",
          options: ['will sleep', 'will be sleeping', 'will have slept'],
          answer: 1,
          explain: 'Lúc mười giờ việc ngủ đang diễn ra: will be sleeping.',
        },
        {
          text: 'By the end of this month, I ___ all my exams.',
          options: ['will be taking', 'will have taken', 'take'],
          answer: 1,
          explain: '"By the end of" + việc đã xong: will have taken.',
        },
        {
          text: 'This time next week, we ___ on the beach.',
          options: ['will be lying', 'will have lain', 'lie'],
          answer: 0,
          explain: '"This time next week": will be + V-ing.',
        },
        {
          text: 'By the time you get home, I ___ dinner.',
          options: ['will cook', 'will have cooked', 'will be cooked'],
          answer: 1,
          explain: 'Bữa tối đã nấu xong trước khi bạn về: will have cooked.',
        },
        {
          text: '___ the car this evening? I need to go to the shop.',
          options: ['Will you be using', 'Will you have used', 'Are you use'],
          answer: 0,
          explain: 'Hỏi kế hoạch một cách lịch sự: Will you be using …?',
        },
        {
          text: 'By next year, they ___ married for twenty years.',
          options: ['will be', 'will have been', 'will be being'],
          answer: 1,
          explain: '"By next year … for twenty years": will have been.',
        },
        {
          text: "I'm sorry, I ___ the work by Monday. It's too much.",
          options: ["won't have finished", "won't be finishing", "don't finish"],
          answer: 0,
          explain: 'Việc sẽ chưa xong trước mốc "by Monday": won\'t have finished.',
        },
        {
          text: 'Lúc bạn đến, tôi sẽ đang đợi ở sân bay.',
          options: [
            "When you arrive, I'll wait at the airport.",
            "When you arrive, I'll be waiting at the airport.",
            "When you will arrive, I'll be waiting at the airport.",
          ],
          answer: 1,
          explain: 'Việc đang diễn ra lúc bạn đến: will be waiting; vế "when" dùng hiện tại đơn.',
        },
      ],
    },
    {
      id: 'gap-verb-form',
      title: 'Complete the sentence',
      instruction: 'Điền dạng tương lai tiếp diễn hoặc tương lai hoàn thành của động từ trong ngoặc.',
      kind: 'gap',
      items: [
        {
          text: 'At noon tomorrow, I [will be driving] to the airport.',
          cue: '(drive)',
          explain: 'Đang diễn ra lúc trưa mai: will be driving.',
        },
        {
          text: 'By six, she [will have finished] her homework.',
          cue: '(finish)',
          explain: 'Đã xong trước sáu giờ: will have finished.',
        },
        {
          text: 'This time next month, we [will be living] in our new house.',
          cue: '(live)',
          explain: '"This time next month": will be living.',
        },
        {
          text: 'By the time we arrive, the movie [will have started].',
          cue: '(start)',
          explain: 'Phim đã bắt đầu trước khi chúng tôi đến: will have started.',
        },
        {
          text: "Don't worry, I [won't be working|will not be working] on Sunday.",
          cue: '(not work)',
          explain: "Phủ định tương lai tiếp diễn: won't be working.",
        },
        {
          text: 'By next year, he [will have saved] enough money for a car.',
          cue: '(save)',
          explain: '"By next year" + đã xong: will have saved.',
        },
        {
          text: '[Will you be going] to the party on Saturday?',
          cue: '(you go)',
          explain: 'Hỏi kế hoạch một cách lịch sự: Will you be going …?',
        },
        {
          text: "They [won't have arrived|will not have arrived] before dark.",
          cue: '(not arrive)',
          explain: "Phủ định tương lai hoàn thành: won't have arrived.",
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về tương lai tiếp diễn hoặc tương lai hoàn thành. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'At ten tomorrow, I will working in the office.',
          answers: ['At ten tomorrow, I will be working in the office.'],
          explain: 'Thiếu "be".',
        },
        {
          wrong: 'By Monday, we will finished the job.',
          answers: ['By Monday, we will have finished the job.'],
          explain: 'Thiếu "have".',
        },
        {
          wrong: 'By the end of the year, she will have wrote two books.',
          answers: ['By the end of the year, she will have written two books.'],
          explain: 'Sau "have" là quá khứ phân từ "written".',
        },
        {
          wrong: "By the time you will come back, I'll have cleaned the house.",
          answers: ["By the time you come back, I'll have cleaned the house."],
          explain: 'Vế "by the time" dùng hiện tại đơn.',
        },
        {
          wrong: 'This time tomorrow, I will sit in an exam room.',
          answers: ['This time tomorrow, I will be sitting in an exam room.'],
          explain: 'Đang diễn ra tại lúc đó: will be sitting.',
        },
        {
          wrong: 'By next summer, I will be finishing university.',
          answers: ['By next summer, I will have finished university.'],
          explain: '"By next summer" + việc đã xong: will have finished.',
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
          text: 'I will work at eight tomorrow.',
          cue: 'việc đang diễn ra lúc đó',
          answers: ['I will be working at eight tomorrow.'],
          explain: 'will be + working.',
        },
        {
          text: 'She will finish the book before Sunday.',
          cue: 'By Sunday …',
          answers: ['By Sunday, she will have finished the book.', 'By Sunday she will have finished the book.'],
          explain: 'By Sunday + will have finished.',
        },
        {
          text: 'They will be traveling next week.',
          cue: 'phủ định',
          answers: ["They won't be traveling next week.", 'They will not be traveling next week.'],
          explain: "won't be + V-ing.",
        },
        {
          text: 'You will have finished by five.',
          cue: 'câu hỏi',
          answers: ['Will you have finished by five?'],
          explain: 'Will + you + have + V3?',
        },
        {
          text: 'Are you using the printer this afternoon?',
          cue: 'Will you …',
          answers: ['Will you be using the printer this afternoon?'],
          explain: 'Hỏi kế hoạch lịch sự: Will you be using …?',
        },
        {
          text: 'We moved here eight years ago. Next month it will be nine years.',
          cue: 'By next month, we …',
          answers: ['By next month, we will have lived here for nine years.', 'By next month we will have lived here for nine years.'],
          explain: 'Độ dài tính đến mốc tương lai: will have lived … for nine years.',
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
          id: 'tomorrow-this-time',
          task: 'Viết 3 câu về những việc bạn sẽ đang làm vào ba thời điểm của ngày mai. Dùng will be + V-ing.',
          target: 'future continuous for actions in progress at a future time',
          model:
            "At eight tomorrow morning, I'll be riding to work. At noon, I'll be having lunch with my team. At nine in the evening, I'll be watching a movie.",
        },
        {
          id: 'by-next-year',
          task: 'Viết 2–3 câu về những việc bạn sẽ đã làm xong trước cuối năm sau. Dùng by + mốc thời gian và will have + V3.',
          target: 'future perfect with by',
          model:
            "By the end of next year, I'll have finished my English course. I'll have saved enough money for a trip, and I'll have read twenty books.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Future continuous (I will be working)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/future-continuous-i-will-be-working',
    },
    {
      label: 'Cambridge Dictionary — Future perfect simple (I will have worked eight hours)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/future-perfect-simple-i-will-have-worked-eight-hours',
    },
    { label: 'Cambridge Dictionary — Future', url: 'https://dictionary.cambridge.org/grammar/british-grammar/future' },
  ],
  ipa,
}
