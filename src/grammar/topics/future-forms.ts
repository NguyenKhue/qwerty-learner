import type { GrammarTopic } from '../types'
import { ipa } from './future-forms.ipa'

export const futureForms: GrammarTopic = {
  id: 'future-forms',
  summary:
    'Tương lai: will cho quyết định ngay lúc nói, lời hứa và dự đoán theo ý kiến; be going to cho kế hoạch đã có trước và dự đoán có bằng chứng; hiện tại tiếp diễn cho lịch hẹn đã sắp xếp.',
  theory: [
    {
      heading: 'will: quyết định ngay, lời hứa, lời đề nghị',
      text: "**will + động từ nguyên mẫu (base verb)** dùng khi ta quyết định **ngay lúc đang nói**, khi **đề nghị giúp** và khi **hứa**. Động từ sau will không có **to**, không thêm **-s**, không thêm **-ing**: **I will go**, không phải _I will to go_.\n\nDạng đầy đủ là **will**, dạng ngắn là **'ll** (I'll, she'll, they'll). Phủ định **will not** hầu như luôn viết tắt là **won't**. Trong câu hỏi, **will** đứng trước chủ ngữ: **Will you help me?**\n\nTiếng Việt không chia động từ, nên người học hay quên rằng sau will phải là động từ nguyên mẫu.",
      table: {
        columns: ['Dạng', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'Chủ ngữ + will + động từ', 'I will call you.'],
          ['Phủ định', "Chủ ngữ + will not (won't) + động từ", "She won't come."],
          ['Câu hỏi', 'Will + chủ ngữ + động từ?', 'Will you help me?'],
        ],
      },
      examples: [
        { en: "I'm tired. I'll go to bed.", vi: 'Tôi mệt quá. Tôi đi ngủ đây.', note: 'Quyết định ngay lúc nói.' },
        { en: "I'll help you with those bags.", vi: 'Để tôi giúp bạn xách mấy cái túi.', note: 'Lời đề nghị giúp.' },
        { en: "I won't tell anyone.", vi: 'Tôi sẽ không nói với ai đâu.', note: "Lời hứa; won't = will not." },
      ],
    },
    {
      heading: 'be going to: kế hoạch đã có trước, dự đoán có bằng chứng',
      text: "**be going to + động từ nguyên mẫu** dùng cho hai việc.\n\n- **Kế hoạch, ý định đã quyết định trước khi nói**: **I'm going to visit my grandparents next weekend.** (tôi đã định từ trước)\n- **Dự đoán dựa trên bằng chứng ngay trước mắt**: **Look at those clouds. It's going to rain.**\n\n**be** chia theo chủ ngữ: **am / is / are**. Phủ định thêm **not** sau be (**isn't going to**), câu hỏi đưa be lên trước (**Are you going to come?**).\n\nTrong lời nói nhanh, người Mỹ đọc _going to_ thành **gonna**; chỉ cần nghe hiểu, **không viết gonna** trong bài.",
      table: {
        columns: ['Dạng', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'Chủ ngữ + am/is/are + going to + động từ', "I'm going to work."],
          ['Phủ định', 'Chủ ngữ + am/is/are + not + going to + động từ', "He isn't going to come."],
          ['Câu hỏi', 'Am/Is/Are + chủ ngữ + going to + động từ?', 'Are you going to come?'],
        ],
      },
      examples: [
        {
          en: "I'm going to visit my grandparents next weekend.",
          vi: 'Cuối tuần sau tôi định đi thăm ông bà.',
          note: 'Kế hoạch đã có từ trước.',
        },
        { en: "We aren't going to stay at a hotel.", vi: 'Chúng tôi không định ở khách sạn.' },
        {
          en: "Look at those clouds. It's going to rain.",
          vi: 'Nhìn mấy đám mây kia. Trời sắp mưa rồi.',
          note: 'Dự đoán vì có bằng chứng trước mắt.',
        },
      ],
    },
    {
      heading: 'Hiện tại tiếp diễn (present continuous) cho lịch hẹn đã sắp xếp',
      text: "**am/is/are + động từ-ing** cũng nói về tương lai, nhưng chỉ khi việc đó **đã được sắp xếp**: đã hẹn, đã mua vé, đã đặt bàn. Câu thường có **thời gian cụ thể** và **người khác** cùng tham gia.\n\n**I'm meeting Anna at six tomorrow.** (đã hẹn với Anna lúc sáu giờ)\n\nPhủ định thêm **not** sau be (**She isn't coming.**); câu hỏi đưa be lên trước (**Are you meeting him tomorrow?**).\n\nKhác với **be going to**: going to chỉ là ý định trong đầu; hiện tại tiếp diễn là việc đã chốt trong lịch. Nếu chỉ mới nghĩ đến thì dùng **going to**, đừng dùng hiện tại tiếp diễn. Ngược lại, với việc đã chốt lịch thì dùng **going to** cũng không sai: **I'm going to meet Anna at six.**",
      examples: [
        { en: "I'm meeting Anna at six tomorrow.", vi: 'Sáu giờ mai tôi gặp Anna.', note: 'Đã hẹn trước.' },
        { en: "We're having dinner with my parents on Sunday.", vi: 'Chủ nhật chúng tôi ăn tối với bố mẹ tôi.' },
        {
          en: "She isn't coming to the party.",
          vi: 'Cô ấy không đến bữa tiệc.',
          note: 'Đã có lịch nên dùng hiện tại tiếp diễn.',
        },
        {
          en: "I'm meeting the recruiter at 3 p.m. tomorrow.",
          vi: 'Ba giờ chiều mai tôi gặp người tuyển dụng.',
          note: 'Buổi hẹn đã chốt giờ với người khác.',
        },
      ],
    },
    {
      heading: 'Chọn dạng nào?',
      text: "Nhìn vào **lúc quyết định** và **lý do dự đoán**:\n\n- Quyết định ngay lúc nói, lời hứa, lời đề nghị → **will**.\n- Kế hoạch, ý định đã quyết định trước → **be going to**.\n- Lịch hẹn đã chốt, có giờ và có người khác → **hiện tại tiếp diễn**.\n- Dự đoán theo ý kiến (think, probably, I'm sure) → **will**; dự đoán vì thấy bằng chứng → **be going to**.\n\n**Thấy dấu hiệu chưa chắc đã là going to.** Quy tắc \"thấy bằng chứng → be going to\" chỉ dành cho **dự đoán** (đoán điều sẽ xảy ra). Nếu dấu hiệu khiến bạn **quyết định ngay** mình sẽ làm gì thì vẫn dùng **will**: **Oh, the traffic is awful. I'll take a different route.** Cùng một cảnh có thể dùng cả hai: **We're going to be late** là dự đoán, **I'll take a different route** là quyết định. Vì vậy hãy hỏi trước: mình đang **đoán** hay đang **quyết**?\n\n**won't** là dạng phủ định của will, dùng cho lời hứa và lời từ chối: **I won't tell anyone.**\n\nTiếng Việt chỉ dùng một chữ _sẽ_ cho mọi trường hợp tương lai, còn tiếng Anh phải chọn **will**, **be going to** hay **hiện tại tiếp diễn** tùy hoàn cảnh.\n\nTương lai tiếp diễn, tương lai hoàn thành, hiện tại đơn cho thời gian biểu, mệnh đề thời gian (when, before, after) và câu điều kiện loại 1 sẽ học ở các bài khác.",
      table: {
        columns: ['Dùng khi', 'Dạng', 'Ví dụ'],
        rows: [
          ['Quyết định ngay lúc nói, lời hứa, lời đề nghị', 'will', "I'll get it."],
          ['Kế hoạch hoặc ý định đã quyết định trước', 'be going to', "I'm going to visit her next week."],
          ['Dự đoán vì có bằng chứng trước mắt', 'be going to', "Look! It's going to fall."],
          ['Dự đoán theo ý kiến (think, probably, I am sure)', 'will', 'I think it will rain.'],
          ['Lịch hẹn đã chốt, có giờ và có người khác', 'hiện tại tiếp diễn', "I'm meeting Anna at six."],
        ],
      },
      examples: [
        { en: 'I think it will rain tomorrow.', vi: 'Tôi nghĩ mai trời sẽ mưa.', note: 'Dự đoán theo ý kiến, dùng will.' },
        { en: "I'm sure she'll pass the test.", vi: 'Tôi chắc là cô ấy sẽ đỗ bài kiểm tra.', note: "will sau I'm sure." },
        {
          en: "I'm seeing the doctor on Monday.",
          vi: 'Thứ hai tôi đi khám bác sĩ.',
          note: 'Đã có lịch hẹn, dùng hiện tại tiếp diễn.',
        },
        {
          en: "Oh, the traffic is awful. I'll take a different route.",
          vi: 'Ôi, tắc đường kinh khủng. Thôi tôi đi đường khác.',
          note: 'Thấy tắc đường rồi quyết ngay việc mình làm: will, không phải going to.',
        },
        {
          en: "The traffic is awful. We're going to be late.",
          vi: 'Tắc đường kinh khủng. Chúng ta sắp muộn rồi.',
          note: 'Cũng là tắc đường, nhưng đây là dự đoán có bằng chứng: going to.',
        },
      ],
    },
    {
      heading: 'Mẹo nhớ nhanh',
      text: 'Tự hỏi lần lượt ba câu:\n\n- **Ghi được vào lịch không?** (có giờ, có người khác) → **hiện tại tiếp diễn**.\n- **Đã có từ trước không?** (ý định đã định sẵn, hoặc dấu hiệu cho một dự đoán) → **be going to**.\n- **Còn lại** (vừa quyết lúc nói, hoặc chỉ là ý kiến) → **will**.\n\nHoặc **dịch ngược sang tiếng Việt**: câu bạn định nói có những chữ như trong bảng thì chọn dạng tương ứng. Dễ nhớ theo hình ảnh: **will** ở **trong đầu** (vừa nghĩ ra, chỉ là ý kiến), **going to** ở **trước mắt** (kế hoạch đã vạch, dấu hiệu nhìn thấy), **hiện tại tiếp diễn** ở **trong lịch**.',
      table: {
        columns: ['Tiếng Việt bạn định nói', 'Dạng', 'Ví dụ'],
        rows: [
          ['"Thôi, để tôi…" (vừa quyết)', 'will', "I'll take the bus."],
          ['"Chắc là sẽ…"', 'will', 'I think it will rain.'],
          ['"Tôi định…"', 'be going to', "I'm going to visit her next week."],
          ['"Sắp… rồi kìa!"', 'be going to', "Look! It's going to fall."],
          ['"Tôi có hẹn…"', 'hiện tại tiếp diễn', "I'm meeting Anna at six."],
        ],
      },
    },
  ],
  examples: [
    { en: "I'll get it.", vi: 'Để tôi lấy.', note: 'Quyết định ngay lúc nói.' },
    { en: "I'm tired. I think I'll go to bed.", vi: 'Tôi mệt quá. Tôi nghĩ mình đi ngủ đây.' },
    { en: "I'll help you with your bags.", vi: 'Để tôi giúp bạn xách túi.' },
    { en: "I won't tell anyone.", vi: 'Tôi sẽ không nói với ai đâu.', note: "won't = will not; lời hứa." },
    { en: 'I think it will rain tomorrow.', vi: 'Tôi nghĩ mai trời sẽ mưa.' },
    {
      en: "She'll probably be late.",
      vi: 'Có lẽ cô ấy sẽ đến muộn.',
      note: 'probably đứng sau will, trước động từ.',
    },
    {
      en: "I'm going to visit my grandparents next weekend.",
      vi: 'Cuối tuần sau tôi định đi thăm ông bà.',
      note: 'Kế hoạch đã có từ trước.',
    },
    { en: "We aren't going to stay at a hotel.", vi: 'Chúng tôi không định ở khách sạn.' },
    {
      en: "Look at those clouds. It's going to rain.",
      vi: 'Nhìn mấy đám mây kia. Trời sắp mưa rồi.',
      note: 'Dự đoán vì có bằng chứng.',
    },
    { en: "I'm meeting Anna at six tomorrow.", vi: 'Sáu giờ mai tôi gặp Anna.', note: 'Lịch hẹn đã sắp xếp.' },
    {
      en: "I'll send you my portfolio today.",
      vi: 'Hôm nay tôi sẽ gửi anh chị portfolio của tôi.',
      note: 'Lời hứa cuối buổi phỏng vấn: will.',
    },
    {
      en: "I'm going to focus on mobile development this year.",
      vi: 'Năm nay tôi định tập trung vào lập trình di động.',
      note: 'Trả lời câu hỏi về kế hoạch: ý định đã có từ trước nên dùng be going to.',
    },
  ],
  mistakes: [
    {
      wrong: 'Tomorrow I go to Hanoi.',
      right: "Tomorrow I'm going to Hanoi.",
      why: 'Kế hoạch tương lai không dùng hiện tại đơn; dùng be going to, hoặc hiện tại tiếp diễn khi đã có lịch.',
    },
    { wrong: 'She will to call you.', right: 'She will call you.', why: 'Sau will là động từ nguyên mẫu, không có to.' },
    {
      wrong: "I'm going to went to the store.",
      right: "I'm going to go to the store.",
      why: 'Sau going to là động từ nguyên mẫu, không dùng dạng quá khứ went.',
    },
    {
      wrong: 'I will going to visit my aunt.',
      right: "I'm going to visit my aunt.",
      why: 'Không ghép will với going to; chọn một dạng tương lai.',
    },
    {
      wrong: 'Will you to come with us?',
      right: 'Will you come with us?',
      why: 'Câu hỏi với will: will + chủ ngữ + động từ, không có to.',
    },
    {
      wrong: 'I will visit my grandma next week. I bought the ticket yesterday.',
      right: "I'm going to visit my grandma next week. I bought the ticket yesterday.",
      why: 'Việc đã quyết định và mua vé từ trước thì dùng be going to, không dùng will.',
    },
  ],
  exercises: [
    {
      id: 'choose-form',
      title: 'Choose the right form',
      instruction: 'Chọn đáp án đúng: câu tiếng Anh đúng nghĩa, hoặc dạng đúng cho chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: 'Tôi mệt quá. Tôi nghĩ mình sẽ đi ngủ.',
          options: ["I'm tired. I think I go to bed.", "I'm tired. I think I'll go to bed.", "I'm tired. I think I will to go to bed."],
          answer: 1,
          explain: "Quyết định ngay lúc nói dùng will + động từ nguyên mẫu; I'll là dạng ngắn của I will.",
        },
        {
          text: 'I ___ my grandparents next weekend. I bought the tickets yesterday.',
          options: ['visit', 'will visit', 'am going to visit'],
          answer: 2,
          explain: 'Việc đã quyết định và mua vé từ trước dùng be going to, không dùng hiện tại đơn hay will.',
        },
        {
          text: "Don't worry. I ___ anyone.",
          options: ["won't tell", "don't tell", "won't to tell"],
          answer: 0,
          explain: "Lời hứa dùng will; phủ định là won't + động từ nguyên mẫu, không có to.",
        },
        {
          text: 'Look at those clouds! It ___ any minute.',
          options: ['is going to rain', 'is going rain', 'going to rain'],
          answer: 0,
          explain: 'Dự đoán vì thấy bằng chứng dùng be going to; sau going to là động từ nguyên mẫu.',
        },
        {
          text: 'Oh, the traffic is awful. I ___ a different route. Let me check the map.',
          options: ["'ll take", "'m going to take", "'m taking"],
          answer: 0,
          explain: 'Tắc đường là lý do để quyết định ngay lúc nói, không phải bằng chứng cho một dự đoán, nên dùng will.',
        },
        {
          text: 'Anna and I ___ at the coffee shop at six tomorrow.',
          options: ['meet', 'are meeting', 'will to meet'],
          answer: 1,
          explain: 'Lịch hẹn đã sắp xếp, có giờ và có người khác, dùng hiện tại tiếp diễn.',
        },
        {
          text: "We ___ in a hotel. We're staying with my aunt.",
          options: ["aren't going to stay", "don't stay", "won't staying"],
          answer: 0,
          explain: 'Phủ định của be going to: be + not + going to + động từ nguyên mẫu.',
        },
        {
          text: '___ she ___ the tickets?',
          options: ['Is / going to buy', 'Does / going to buy', 'Is / going buy'],
          answer: 0,
          explain: 'Câu hỏi với be going to: Is/Are + chủ ngữ + going to + động từ.',
        },
      ],
    },
    {
      id: 'gap-form',
      title: 'Fill in the gap',
      instruction: 'Điền dạng đúng của động từ vào chỗ trống. Gõ cả trợ động từ (auxiliary verb) nếu cần (ví dụ: will go, is going).',
      kind: 'gap',
      items: [
        {
          text: "I'm tired. I [will go|'ll go] to bed now.",
          cue: '(go)',
          explain: 'Quyết định ngay lúc nói: will + động từ nguyên mẫu.',
        },
        {
          text: "I [won't tell|will not tell] anyone. I promise.",
          cue: '(not tell)',
          explain: "Lời hứa ở phủ định: won't (will not) + động từ nguyên mẫu.",
        },
        {
          text: "My sister [is going to sell|'s going to sell] her car next month.",
          cue: '(sell)',
          explain: 'Kế hoạch đã có trước: be going to + động từ nguyên mẫu.',
        },
        {
          text: "We [aren't going to buy|are not going to buy] a new TV this year.",
          cue: '(not buy)',
          explain: 'Phủ định của be going to: be + not + going to + động từ.',
        },
        {
          text: '[Are you going to come|Are you coming|Will you come] to the party on Friday?',
          cue: '(you, come)',
          explain:
            'Câu hỏi với be going to: đưa are lên trước chủ ngữ. "Are you coming" (kế hoạch đã sắp xếp) và "Will you come" cũng đúng.',
        },
        {
          text: "I [am meeting|'m meeting] Anna at six tomorrow.",
          cue: '(meet – present continuous)',
          explain: 'Lịch hẹn đã sắp xếp dùng hiện tại tiếp diễn: am/is/are + động từ-ing.',
        },
        {
          text: "I think it [will rain|'ll rain|is going to rain|'s going to rain] tomorrow.",
          cue: '(rain)',
          explain: 'Dự đoán dùng will hoặc be going to; điều quan trọng là đúng dạng sau trợ động từ.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về dạng tương lai. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'She will to call you tonight.',
          answers: ['She will call you tonight.'],
          explain: 'Sau will là động từ nguyên mẫu, không có to.',
        },
        {
          wrong: "I'm going to went to the store.",
          answers: ["I'm going to go to the store."],
          explain: 'Sau going to là động từ nguyên mẫu, không dùng quá khứ went.',
        },
        {
          wrong: 'I will going to visit my aunt.',
          answers: ['I will visit my aunt.', "I'm going to visit my aunt."],
          explain: 'Không ghép will với going to; chọn một dạng tương lai.',
        },
        {
          wrong: 'Will you to come with us?',
          answers: ['Will you come with us?'],
          explain: 'Câu hỏi với will: will + chủ ngữ + động từ, không có to.',
        },
        {
          wrong: 'Next week I visit my grandma.',
          answers: ["Next week I'm going to visit my grandma.", 'Next week I will visit my grandma.', "Next week I'm visiting my grandma."],
          explain: 'Kế hoạch tương lai không dùng hiện tại đơn; dùng be going to, will hoặc hiện tại tiếp diễn khi đã có lịch.',
        },
        {
          wrong: 'I will visit my grandma next week. I bought the ticket yesterday.',
          answers: [
            "I'm going to visit my grandma next week. I bought the ticket yesterday.",
            "I'm visiting my grandma next week. I bought the ticket yesterday.",
          ],
          explain: 'Việc đã quyết định và mua vé từ trước dùng be going to hoặc hiện tại tiếp diễn, không dùng will.',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Transform the sentence',
      instruction: 'Viết lại câu theo gợi ý trong ngoặc.',
      kind: 'transform',
      items: [
        {
          text: "I'll tell her the news.",
          cue: 'phủ định',
          answers: ["I won't tell her the news.", 'I will not tell her the news.'],
          explain: "Phủ định của will là won't (will not), sau đó là động từ nguyên mẫu.",
        },
        {
          text: 'She is going to study tonight.',
          cue: 'câu hỏi',
          answers: ['Is she going to study tonight?'],
          explain: 'Câu hỏi với be going to: đưa is lên trước chủ ngữ.',
        },
        {
          text: 'They will come to the party.',
          cue: 'phủ định',
          answers: ["They won't come to the party.", 'They will not come to the party.'],
          explain: "will not = won't; động từ theo sau giữ nguyên mẫu.",
        },
        {
          text: 'You are meeting Anna at six.',
          cue: 'câu hỏi',
          answers: ['Are you meeting Anna at six?'],
          explain: 'Hiện tại tiếp diễn: đưa are lên trước chủ ngữ.',
        },
        {
          text: "I'm going to buy a new phone.",
          cue: 'she',
          answers: ["She's going to buy a new phone.", 'She is going to buy a new phone.'],
          explain: 'Đổi chủ ngữ sang she thì be đổi thành is.',
        },
        {
          text: 'We will visit my grandparents next weekend.',
          cue: 'be going to',
          answers: ["We're going to visit my grandparents next weekend.", 'We are going to visit my grandparents next weekend.'],
          explain: 'Thay will + động từ bằng be going to + động từ.',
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
          id: 'weekend-plans',
          task: 'Viết 2–3 câu về kế hoạch cuối tuần của bạn. Dùng be going to cho những việc bạn đã định làm.',
          target: 'be going to for plans',
          model: "I'm going to visit my grandparents on Saturday. On Sunday, I'm going to study for my test.",
        },
        {
          id: 'offer-and-prediction',
          task: 'Viết 2–3 câu: một lời đề nghị giúp ai đó (dùng will) và một dự đoán (dùng will hoặc be going to).',
          target: 'will for offers; will or be going to for predictions',
          model: "I'll help you with your bags. Look at the sky — I think it's going to rain.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Future',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/future',
    },
    {
      label: 'Cambridge Dictionary — Future: be going to (I am going to work)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/will-or-be-going-to',
    },
    {
      label: "Cambridge Dictionary — Future: present continuous to talk about the future (I'm working tomorrow)",
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/future-present-continuous-to-talk-about-the-future-i-m-working-tomorrow',
    },
  ],
  ipa,
}
