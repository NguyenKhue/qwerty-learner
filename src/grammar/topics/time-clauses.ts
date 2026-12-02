import type { GrammarTopic } from '../types'
import { ipa } from './time-clauses.ipa'

export const timeClauses: GrammarTopic = {
  id: 'time-clauses',
  summary:
    'Mệnh đề thời gian (when, while, before, after, until, as soon as) nối hai sự việc; khi nói về tương lai, mệnh đề này dùng hiện tại đơn hoặc hiện tại hoàn thành, không dùng will.',
  theory: [
    {
      heading: 'Mệnh đề thời gian nối hai sự việc',
      text: "Mệnh đề thời gian (time clause) là mệnh đề phụ bắt đầu bằng một liên từ chỉ thời gian: **when** (khi), **while** (trong khi), **before** (trước khi), **after** (sau khi), **until** (đến khi), **as soon as** (ngay khi). Nó cho biết một việc xảy ra lúc nào so với việc kia.\n\nMệnh đề thời gian có thể đứng **sau** mệnh đề chính; khi đó **không có dấu phẩy**: **I'll call you when I get home.** Nó cũng có thể đứng **trước**; khi đó cần **dấu phẩy** sau mệnh đề thời gian: **When I get home, I'll call you.**\n\nTiếng Việt thường nói _khi tôi về đến nhà_ mà không đổi dạng động từ. Tiếng Anh phải chia động từ theo thì của cả câu, và mệnh đề thời gian có quy tắc riêng ở phần sau.",
      table: {
        columns: ['Vị trí', 'Dấu phẩy', 'Ví dụ'],
        rows: [
          ['Mệnh đề thời gian đứng sau', 'Không có', "I'll call you when I get home."],
          ['Mệnh đề thời gian đứng trước', 'Có, sau mệnh đề thời gian', "When I get home, I'll call you."],
        ],
      },
      examples: [
        {
          en: "I'll call you when I get home.",
          vi: 'Tôi sẽ gọi cho bạn khi tôi về đến nhà.',
          note: 'Mệnh đề thời gian đứng sau nên không có dấu phẩy.',
        },
        {
          en: "When I get home, I'll call you.",
          vi: 'Khi về đến nhà, tôi sẽ gọi cho bạn.',
          note: 'Mệnh đề thời gian đứng trước nên có dấu phẩy.',
        },
        {
          en: 'She read a book while she was waiting for the bus.',
          vi: 'Cô ấy đọc sách trong lúc đang chờ xe buýt.',
          note: '"While" đi với hành động kéo dài.',
        },
      ],
    },
    {
      heading: 'Tương lai: hiện tại đơn trong mệnh đề thời gian',
      text: "Khi nói về việc **trong tương lai**, mệnh đề thời gian dùng **hiện tại đơn (present simple)**, không dùng **will**. Mệnh đề chính mới là nơi đặt **will + động từ** hoặc một **câu mệnh lệnh (imperative)**:\n\n- **When I finish work, I'll call you.** (không nói _When I will finish work_)\n- **I'll wait until you come back.** (không nói _until you will come_)\n- **Wash your hands before you eat.**\n\nNếu mệnh đề chính là câu mệnh lệnh, nó không có chủ ngữ: **Call me when you arrive.** Tiếng Việt hay dịch thẳng _khi tôi sẽ xong việc_, nên đây là lỗi rất phổ biến.",
      table: {
        columns: ['Mệnh đề chính', 'Mệnh đề thời gian', 'Ví dụ'],
        rows: [
          ['will + động từ', 'hiện tại đơn', "I'll call you when I get home."],
          ['will not + động từ', 'hiện tại đơn', "I won't leave until you come back."],
          ['mệnh lệnh (imperative)', 'hiện tại đơn', 'Wash your hands before you eat.'],
          ['hiện tại đơn (thói quen)', 'hiện tại đơn', 'He listens to music while he works.'],
        ],
      },
      examples: [
        {
          en: "When I finish work, I'll call you.",
          vi: 'Khi tôi xong việc, tôi sẽ gọi cho bạn.',
          note: '"Finish" ở hiện tại đơn, không phải "will finish".',
        },
        {
          en: "I'll wait until you come back.",
          vi: 'Tôi sẽ đợi đến khi bạn quay lại.',
          note: '"Until" đi với hiện tại đơn khi nói về tương lai.',
        },
        {
          en: 'Wash your hands before you eat.',
          vi: 'Rửa tay trước khi ăn.',
          note: 'Mệnh đề chính là câu mệnh lệnh.',
        },
      ],
    },
    {
      heading: 'Hiện tại hoàn thành: việc này xong trước việc kia',
      text: "Khi muốn nhấn mạnh rằng **một việc đã hoàn thành xong** trước việc kia, mệnh đề thời gian có thể dùng **hiện tại hoàn thành (present perfect)**: **have/has + quá khứ phân từ (past participle)**.\n\n- **I'll go out after I've finished my homework.** (làm xong bài rồi mới ra ngoài)\n- **Call me when you've eaten.**\n\nCách này **không bắt buộc**: **after I finish my homework** và **after I've finished my homework** đều đúng. Hiện tại hoàn thành chỉ làm rõ việc thứ nhất đã xong. Trong mệnh đề chính vẫn dùng **will** cho tương lai, không dùng hiện tại hoàn thành.",
      examples: [
        {
          en: "I'll go out after I've finished my homework.",
          vi: 'Tôi sẽ ra ngoài sau khi làm xong bài tập về nhà.',
          note: 'Hiện tại hoàn thành nhấn mạnh bài tập đã xong trước.',
        },
        {
          en: "Call me when you've eaten.",
          vi: 'Gọi cho tôi khi bạn ăn xong.',
          note: '"You\'ve eaten" là viết tắt của "you have eaten".',
        },
        {
          en: "We'll start dinner after the guests have arrived.",
          vi: 'Chúng tôi sẽ bắt đầu bữa tối sau khi khách đến.',
          note: 'Cùng nghĩa với "after the guests arrive", nhưng nhấn mạnh khách đã đến xong.',
        },
      ],
    },
    {
      heading: 'before / after + -ing khi cùng chủ ngữ',
      text: 'Khi hai mệnh đề có **cùng chủ ngữ**, có thể rút gọn mệnh đề thời gian thành **before / after + V-ing**. Cách này gọn và rất tự nhiên.\n\n- **Before leaving, she locked the door.** (= Before she left, she locked the door.)\n- **After eating, we went for a walk.** (= After we ate, we went for a walk.)\n\nKhông dùng động từ nguyên mẫu sau before/after: _Before go to bed_ sai, phải là **Before going to bed** hoặc **Before you go to bed**. Nếu hai mệnh đề **khác chủ ngữ**, phải giữ mệnh đề đầy đủ: **Before she left, I called her.** (không dùng _Before leaving, I called her_ nếu người đi là cô ấy, vì _leaving_ sẽ hiểu là việc của tôi).',
      examples: [
        {
          en: 'Before leaving, she locked the door.',
          vi: 'Trước khi đi, cô ấy khóa cửa.',
          note: 'Cùng chủ ngữ "she" nên dùng "before + V-ing".',
        },
        {
          en: 'After eating, we went for a walk.',
          vi: 'Sau khi ăn, chúng tôi đi dạo.',
          note: 'Cùng chủ ngữ "we" nên dùng "after + V-ing".',
        },
        {
          en: 'Wash your hands before eating.',
          vi: 'Rửa tay trước khi ăn.',
          note: 'Người rửa tay và người ăn là một.',
        },
      ],
    },
    {
      heading: 'while, when và until',
      text: "**While** nhấn mạnh một **khoảng thời gian** hoặc hành động kéo dài: **She read a book while she was waiting.** **When** nhấn mạnh một **thời điểm** hay hành động ngắn: **The phone rang when I opened the door.** Trong nhiều câu kể, hai từ này có thể thay nhau; bài mười ba (past continuous) nói kỹ hơn.\n\n**Until** = **up to the time when** (đến khi, cho đến khi). Nó thường đi với **wait**, **stay**, **work** hoặc dạng phủ định **not ... until**: **Wait until I come back.** và **I won't leave until you come back.** **As soon as** = **ngay khi**: **We left as soon as the movie ended.**\n\n**Once** và **as long as** cũng nối mệnh đề thời gian, nhưng bài này không luyện.",
      examples: [
        { en: 'Wait until I come back.', vi: 'Đợi đến khi tôi quay lại.', note: '"Until" = cho đến khi.' },
        { en: 'We left as soon as the movie ended.', vi: 'Chúng tôi rời đi ngay khi bộ phim kết thúc.' },
        {
          en: 'The phone rang when I opened the door.',
          vi: 'Điện thoại reo khi tôi mở cửa.',
          note: '"When" đi với một hành động ngắn.',
        },
      ],
    },
  ],
  examples: [
    { en: "I'll call you when I get home.", vi: 'Tôi sẽ gọi cho bạn khi tôi về đến nhà.' },
    { en: 'She read a book while she was waiting for the bus.', vi: 'Cô ấy đọc sách trong lúc đang chờ xe buýt.' },
    { en: 'Wash your hands before you eat.', vi: 'Rửa tay trước khi ăn.' },
    {
      en: "When I finish work, I'll call you.",
      vi: 'Khi tôi xong việc, tôi sẽ gọi cho bạn.',
      note: 'Mệnh đề thời gian đứng trước cần dấu phẩy.',
    },
    {
      en: "I'll go out after I've finished my homework.",
      vi: 'Tôi sẽ ra ngoài sau khi làm xong bài tập về nhà.',
      note: 'Hiện tại hoàn thành cho thấy việc thứ nhất đã xong.',
    },
    { en: 'Wait until I come back.', vi: 'Đợi đến khi tôi quay lại.' },
    { en: "As soon as I get there, I'll send you a message.", vi: 'Ngay khi tôi đến đó, tôi sẽ gửi tin nhắn cho bạn.' },
    {
      en: 'Before leaving, she locked the door.',
      vi: 'Trước khi đi, cô ấy khóa cửa.',
      note: 'Cùng chủ ngữ nên dùng "before + V-ing".',
    },
    { en: 'After eating, we went for a walk.', vi: 'Sau khi ăn, chúng tôi đi dạo.' },
    {
      en: 'We stayed inside until the rain stopped.',
      vi: 'Chúng tôi ở trong nhà cho đến khi mưa tạnh.',
      note: '"Until" = cho đến khi.',
    },
  ],
  mistakes: [
    {
      wrong: 'When I will arrive, I will call you.',
      right: "When I arrive, I'll call you.",
      why: 'Mệnh đề thời gian nói về tương lai dùng hiện tại đơn, không dùng will.',
    },
    {
      wrong: 'I will wait until you will come.',
      right: "I'll wait until you come.",
      why: 'Sau "until" cũng dùng hiện tại đơn, không dùng will.',
    },
    {
      wrong: 'After I finish my homework, I will to go out.',
      right: "After I finish my homework, I'll go out.",
      why: 'Sau will là động từ nguyên mẫu không có to: will go, không phải will to go.',
    },
    {
      wrong: 'Before go to bed, brush your teeth.',
      right: 'Before going to bed, brush your teeth.',
      why: 'Cùng chủ ngữ thì dùng "before + V-ing", không dùng động từ nguyên mẫu.',
    },
    {
      wrong: 'As soon as I will get there, I will call you.',
      right: "As soon as I get there, I'll call you.",
      why: '"As soon as" mở đầu mệnh đề thời gian nên theo sau là hiện tại đơn.',
    },
    {
      wrong: "After finish work, I'll call you.",
      right: "After finishing work, I'll call you.",
      why: 'Sau "after" dùng V-ing (cùng chủ ngữ) hoặc một mệnh đề đầy đủ: "after finishing work" hoặc "after I finish work".',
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
          text: "I'll call you when I ___ home.",
          options: ['will get', 'get', 'got'],
          answer: 1,
          explain: 'Mệnh đề thời gian nói về tương lai dùng hiện tại đơn: "get".',
        },
        {
          text: 'She read a book while she ___ for the bus.',
          options: ['waits', 'was waiting', 'will wait'],
          answer: 1,
          explain: '"While" đi với hành động đang kéo dài trong quá khứ: "was waiting".',
        },
        {
          text: '___ your hands before you eat.',
          options: ['Washing', 'To wash', 'Wash'],
          answer: 2,
          explain: 'Mệnh đề chính là câu mệnh lệnh nên dùng "Wash".',
        },
        {
          text: "I'll wait until you ___ back.",
          options: ['come', 'will come', 'came'],
          answer: 0,
          explain: 'Sau "until" dùng hiện tại đơn khi nói về tương lai.',
        },
        {
          text: "We'll leave as soon as the movie ___.",
          options: ['ends', 'will end', 'ended'],
          answer: 0,
          explain: '"As soon as" + hiện tại đơn, mệnh đề chính dùng will.',
        },
        {
          text: 'Sau khi ăn, chúng tôi đi dạo.',
          options: ['After eat, we went for a walk.', 'After eating, we went for a walk.', 'After we eating, we went for a walk.'],
          answer: 1,
          explain: 'Cùng chủ ngữ nên dùng "after + V-ing": "After eating".',
        },
        {
          text: 'Trước khi đi, cô ấy khóa cửa.',
          options: [
            'Before leave, she locked the door.',
            'Before she leaving, she locked the door.',
            'Before leaving, she locked the door.',
          ],
          answer: 2,
          explain: 'Cùng chủ ngữ nên dùng "before + V-ing": "Before leaving".',
        },
      ],
    },
    {
      id: 'gap-time-clause',
      title: 'Complete the time clause',
      instruction: 'Điền dạng đúng của động từ trong ngoặc.',
      kind: 'gap',
      items: [
        { text: "I'll call you when I [get] home.", cue: '(get)', explain: 'Mệnh đề thời gian dùng hiện tại đơn: "get".' },
        { text: "She'll wait until you [come] back.", cue: '(come)', explain: 'Sau "until" dùng hiện tại đơn: "come".' },
        {
          text: "We'll start dinner after the guests [have arrived|arrive].",
          cue: '(arrive)',
          explain: 'Hiện tại hoàn thành "have arrived" nhấn mạnh khách đã đến xong; hiện tại đơn "arrive" cũng đúng.',
        },
        { text: "As soon as I [get] there, I'll send you a message.", cue: '(get)', explain: 'Sau "as soon as" dùng hiện tại đơn: "get".' },
        { text: 'Wash your hands before you [eat].', cue: '(eat)', explain: 'Mệnh đề thời gian dùng hiện tại đơn: "eat".' },
        {
          text: 'She locked the door before [leaving].',
          cue: '(leave)',
          explain: 'Cùng chủ ngữ nên dùng "before + V-ing": "leaving".',
        },
        { text: 'After [eating], we went for a walk.', cue: '(eat)', explain: 'Cùng chủ ngữ nên dùng "after + V-ing": "eating".' },
        {
          text: "I [won't leave|will not leave] until you come back.",
          cue: '(not leave)',
          explain: 'Mệnh đề chính dùng will + not + động từ; "until" + hiện tại đơn.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về mệnh đề thời gian. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'When I will finish work, I will call you.',
          answers: ['When I finish work, I will call you.', 'I will call you when I finish work.'],
          explain: 'Bỏ "will" trong mệnh đề thời gian: "when I finish work".',
        },
        {
          wrong: 'I will wait until you will come back.',
          answers: ['I will wait until you come back.'],
          explain: 'Sau "until" dùng hiện tại đơn: "until you come back".',
        },
        {
          wrong: 'Before go to bed, brush your teeth.',
          answers: ['Before going to bed, brush your teeth.', 'Before you go to bed, brush your teeth.'],
          explain: 'Cùng chủ ngữ thì dùng "before + V-ing", hoặc giữ mệnh đề đầy đủ "before you go".',
        },
        {
          wrong: 'As soon as I will get there, I will call you.',
          answers: ['As soon as I get there, I will call you.', 'I will call you as soon as I get there.'],
          explain: 'Sau "as soon as" dùng hiện tại đơn: "I get there".',
        },
        {
          wrong: 'After finish work, I will call you.',
          answers: [
            'After finishing work, I will call you.',
            'After I finish work, I will call you.',
            'I will call you after I finish work.',
          ],
          explain: 'Sau "after" dùng V-ing hoặc mệnh đề đầy đủ: "after finishing work", "after I finish work".',
        },
        {
          wrong: 'After I finish my homework, I will to go out.',
          answers: ['After I finish my homework, I will go out.', 'I will go out after I finish my homework.'],
          explain: 'Sau "will" là động từ nguyên mẫu không có to: "will go".',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Rewrite the sentence',
      instruction: 'Viết lại câu theo gợi ý.',
      kind: 'transform',
      items: [
        {
          text: "I'll call you when I get home.",
          cue: 'When I get home đứng đầu câu',
          answers: ["When I get home, I'll call you."],
          explain: 'Mệnh đề thời gian đứng trước thì thêm dấu phẩy sau nó.',
        },
        {
          text: 'She read a book. She was waiting for the bus.',
          cue: 'while',
          answers: ['She read a book while she was waiting for the bus.', 'While she was waiting for the bus, she read a book.'],
          explain: '"While" nối hai việc xảy ra cùng lúc; hành động dài dùng quá khứ tiếp diễn.',
        },
        {
          text: "I'll go out after I finish my homework.",
          cue: 'hiện tại hoàn thành',
          answers: ["I'll go out after I've finished my homework.", "After I've finished my homework, I'll go out."],
          explain: 'Đổi "finish" thành "have finished" để nhấn mạnh bài tập đã xong.',
        },
        {
          text: 'Before she left, she locked the door.',
          cue: 'before + -ing',
          answers: ['Before leaving, she locked the door.', 'She locked the door before leaving.'],
          explain: 'Cùng chủ ngữ "she" nên rút gọn thành "before leaving".',
        },
        {
          text: 'We ate. Then we went for a walk.',
          cue: 'after + -ing',
          answers: ['After eating, we went for a walk.', 'We went for a walk after eating.'],
          explain: 'Cùng chủ ngữ "we" nên rút gọn thành "after eating".',
        },
        {
          text: "I'll eat before the guests arrive.",
          cue: 'phủ định',
          answers: ["I won't eat before the guests arrive.", 'I will not eat before the guests arrive.'],
          explain: 'Phủ định mệnh đề chính: "will not" (won\'t) + động từ; mệnh đề thời gian giữ nguyên.',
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
          id: 'tomorrow-plan',
          task: 'Viết 2–3 câu về việc bạn sẽ làm ngày mai. Dùng when hoặc as soon as ở đầu câu, và dùng hiện tại đơn trong mệnh đề thời gian.',
          target: 'future time clause: present simple after when / as soon as, will in the main clause',
          model: "When I get home tomorrow, I'll call my mother. As soon as I finish my homework, I'll go to the gym.",
        },
        {
          id: 'daily-routine-order',
          task: 'Viết 2–3 câu về thói quen hằng ngày của bạn với before, after hoặc until. Dùng before / after + -ing khi chủ ngữ giống nhau.',
          target: 'time clauses with before, after, until; before / after + -ing',
          model:
            'Before leaving for work, I always check my bag. After eating dinner, I wash the dishes. I stay up until my sister comes home.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Conjunctions: time',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/conjunctions-time',
    },
    {
      label: 'Cambridge Dictionary — As, when or while?',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/as-when-or-while',
    },
  ],
  ipa,
}
