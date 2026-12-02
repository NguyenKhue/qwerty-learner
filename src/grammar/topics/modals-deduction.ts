import type { GrammarTopic } from '../types'
import { ipa } from './modals-deduction.ipa'

export const modalsDeduction: GrammarTopic = {
  id: 'modals-deduction',
  summary:
    "Must, can't, might, may, could dùng để phỏng đoán dựa vào dấu hiệu: chắc là có, chắc là không, hay có lẽ; thêm have + V3 để phỏng đoán về quá khứ.",
  theory: [
    {
      heading: 'Phỏng đoán ở hiện tại: chắc chắn đến đâu?',
      text: "Khi đoán một điều dựa vào **dấu hiệu**, ta chọn động từ khuyết thiếu theo **mức độ chắc chắn**:\n\n- **must** = chắc là đúng (gần như chắc chắn): **You've been working all day. You must be tired.**\n- **might / may / could** = có lẽ, có thể (không chắc): **He might be at home.**, **It could be the wrong key.**\n- **can't** = chắc là không đúng: **That can't be Anna. She's in Paris.**\n\nSau các từ này luôn là **động từ nguyên mẫu không to**: **must be**, không phải _must to be_.\n\nTiếng Việt nói _chắc là_, _có lẽ_, _chắc chắn không_; tiếng Anh dùng động từ khuyết thiếu cho đúng mức đó.",
      table: {
        columns: ['Mức độ', 'Từ', 'Ví dụ'],
        rows: [
          ['Chắc là đúng (khoảng 95%)', 'must', 'You must be tired.'],
          ['Có lẽ (khoảng 50%)', 'might / may / could', 'He might be at home.'],
          ['Có lẽ không', 'might not / may not', 'She might not know.'],
          ['Chắc là không (khoảng 5%)', "can't / couldn't", "That can't be Anna."],
        ],
      },
      examples: [
        {
          en: "You've been working all day. You must be tired.",
          vi: 'Bạn làm việc cả ngày rồi. Chắc bạn mệt lắm.',
          note: 'Dấu hiệu: làm cả ngày → chắc là mệt.',
        },
        { en: 'He might be at home.', vi: 'Có lẽ anh ấy đang ở nhà.' },
        {
          en: "That can't be Anna. She's in Paris.",
          vi: 'Đó không thể là Anna. Cô ấy đang ở Paris.',
        },
      ],
    },
    {
      heading: "Phủ định: can't, không phải mustn't",
      text: 'Phủ định của **must** (khi đoán) là **can\'t**, không phải **mustn\'t**. **Mustn\'t** nghĩa là **cấm** (bài 19): _He mustn\'t be at home_ không phải là "chắc anh ấy không ở nhà".\n\n- **He can\'t be at home. The lights are off.** = chắc chắn anh ấy không ở nhà.\n- **He might not be at home.** / **He may not be at home.** = có lẽ anh ấy không ở nhà.\n\nCẩn thận với **couldn\'t**: nó giống **can\'t** (chắc là không), không phải "có lẽ không". Muốn nói "có lẽ không" thì dùng **might not** hoặc **may not**.\n\nCũng đừng dùng **can** cho một phỏng đoán ở hiện tại: _He can be at home_ không có nghĩa "có lẽ anh ấy ở nhà"; dùng **might**, **may** hoặc **could**.',
      examples: [
        {
          en: "He can't be at home. The lights are off.",
          vi: 'Chắc chắn anh ấy không ở nhà. Đèn tắt hết rồi.',
          note: 'Phỏng đoán phủ định dùng "can\'t".',
        },
        { en: 'She might not know about the meeting.', vi: 'Có lẽ cô ấy không biết về cuộc họp.' },
        { en: 'It could be the wrong key.', vi: 'Có thể đó là nhầm chìa khóa.' },
      ],
    },
    {
      heading: "Việc đang diễn ra: must / might / can't + be + V-ing",
      text: "Để đoán một việc **đang diễn ra lúc này**, dùng **must / might / can't + be + V-ing**:\n\n- **She isn't answering. She must be sleeping.**\n- **They might be having lunch.**\n- **You can't be serious!** (chắc bạn đang đùa)\n\nCấu trúc vẫn là động từ khuyết thiếu + **be**, sau đó là dạng **-ing**.",
      examples: [
        { en: "She isn't answering. She must be sleeping.", vi: 'Cô ấy không trả lời. Chắc cô ấy đang ngủ.' },
        { en: 'They might be having lunch.', vi: 'Có lẽ họ đang ăn trưa.' },
        { en: "He can't be working today. It's Sunday.", vi: 'Hôm nay chắc anh ấy không làm việc đâu. Chủ nhật mà.' },
      ],
    },
    {
      heading: 'Phỏng đoán về quá khứ: modal + have + V3',
      text: "Để đoán một việc **đã xảy ra**, thêm **have + quá khứ phân từ (V3)** sau động từ khuyết thiếu:\n\n- **must have + V3** = chắc là đã: **She must have left already.**\n- **might / may / could have + V3** = có lẽ đã: **They might have missed the bus.**\n- **can't / couldn't have + V3** = chắc là đã không: **He can't have seen us.**\n\nKhông dùng quá khứ đơn sau must: _She must left_, _He must was tired_ đều sai. Sau **have** luôn là **V3**: **must have gone** (không phải _must have went_).\n\nKhi nói, **must have** nghe như **must've**, nên nhiều người viết sai _must of_. Luôn viết **must have**.\n\n**Could have + V3** còn có nghĩa \"lẽ ra đã có thể\" (một cơ hội đã không xảy ra): **You could have called me.** Bài này tập trung vào nghĩa phỏng đoán.",
      table: {
        columns: ['Nghĩa', 'Dạng', 'Ví dụ'],
        rows: [
          ['Chắc là đã', 'must have + V3', 'She must have left already.'],
          ['Có lẽ đã', 'might / may / could have + V3', 'They might have missed the bus.'],
          ['Chắc là đã không', "can't / couldn't have + V3", "He can't have seen us."],
        ],
      },
      examples: [
        {
          en: 'The lights are off. She must have left already.',
          vi: 'Đèn tắt rồi. Chắc cô ấy đã về rồi.',
          note: 'Phỏng đoán quá khứ: must have + left.',
        },
        { en: 'They might have missed the bus.', vi: 'Có lẽ họ đã lỡ xe buýt.' },
        {
          en: "He can't have seen us. He didn't say hello.",
          vi: 'Chắc anh ấy đã không thấy chúng tôi. Anh ấy không chào.',
        },
      ],
    },
  ],
  examples: [
    { en: "You've been working all day. You must be tired.", vi: 'Bạn làm việc cả ngày rồi. Chắc bạn mệt lắm.' },
    { en: 'He might be at home.', vi: 'Có lẽ anh ấy đang ở nhà.' },
    { en: "That can't be Anna. She's in Paris.", vi: 'Đó không thể là Anna. Cô ấy đang ở Paris.' },
    { en: 'It may rain later.', vi: 'Có lẽ lát nữa trời sẽ mưa.' },
    { en: "She isn't answering. She must be sleeping.", vi: 'Cô ấy không trả lời. Chắc cô ấy đang ngủ.' },
    { en: 'She must have left already.', vi: 'Chắc cô ấy đã về rồi.' },
    { en: 'They might have missed the bus.', vi: 'Có lẽ họ đã lỡ xe buýt.' },
    { en: "He can't have seen us.", vi: 'Chắc anh ấy đã không thấy chúng tôi.' },
    { en: 'I may have left my phone in the car.', vi: 'Có lẽ tôi đã để quên điện thoại trong xe.' },
    {
      en: 'The door is open. Someone must have forgotten to lock it.',
      vi: 'Cửa đang mở. Chắc ai đó đã quên khóa.',
    },
  ],
  mistakes: [
    {
      wrong: "He mustn't be at home. The lights are off.",
      right: "He can't be at home. The lights are off.",
      why: 'Phỏng đoán phủ định dùng "can\'t"; "mustn\'t" nghĩa là cấm.',
    },
    {
      wrong: 'You must to be tired.',
      right: 'You must be tired.',
      why: 'Sau "must" là động từ nguyên mẫu không "to".',
    },
    {
      wrong: 'He can be at home now.',
      right: 'He might be at home now.',
      why: 'Phỏng đoán "có lẽ" ở hiện tại dùng might / may / could, không dùng "can".',
    },
    {
      wrong: 'She must left early.',
      right: 'She must have left early.',
      why: 'Phỏng đoán về quá khứ: must + have + V3.',
    },
    {
      wrong: 'They must have went home.',
      right: 'They must have gone home.',
      why: 'Sau "have" là quá khứ phân từ "gone", không phải "went".',
    },
    {
      wrong: 'He must of forgotten.',
      right: 'He must have forgotten.',
      why: '"Must\'ve" nghe giống "must of", nhưng phải viết "must have".',
    },
  ],
  exercises: [
    {
      id: 'choose-modal',
      title: 'Choose the right modal',
      instruction: 'Chọn từ đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: "You haven't eaten all day. You ___ be hungry.",
          options: ['must', "can't", 'might not'],
          answer: 0,
          explain: 'Dấu hiệu rõ (không ăn cả ngày) → chắc là đói: must.',
        },
        {
          text: "That ___ be Tom. He's on vacation in Spain.",
          options: ['must', "can't", 'might'],
          answer: 1,
          explain: "Chắc chắn không phải Tom: can't.",
        },
        {
          text: "I'm not sure where Anna is. She ___ be in the library.",
          options: ['must', 'might', "can't"],
          answer: 1,
          explain: 'Không chắc → có lẽ: might.',
        },
        {
          text: 'The phone is ringing. It ___ be my mom. She always calls at this time.',
          options: ["can't", 'must', "mustn't"],
          answer: 1,
          explain: 'Dấu hiệu rõ (mẹ luôn gọi giờ này): must.',
        },
        {
          text: 'The street is wet. It ___ rained last night.',
          options: ['must have', 'must', "can't have"],
          answer: 0,
          explain: 'Phỏng đoán chắc chắn về quá khứ: must have + V3.',
        },
        {
          text: "He ___ the email. He hasn't replied.",
          options: ['must have read', "can't have read", 'must read'],
          answer: 1,
          explain: "Chưa trả lời → chắc là chưa đọc: can't have read.",
        },
        {
          text: "I can't find my keys. I ___ left them at work.",
          options: ['might have', 'might', 'must to have'],
          answer: 0,
          explain: 'Không chắc, về quá khứ: might have + V3.',
        },
        {
          text: 'Có lẽ họ đang ăn tối.',
          options: ['They might be having dinner.', 'They must have dinner.', 'They can be having dinner.'],
          answer: 0,
          explain: 'Có lẽ + đang làm: might be + V-ing.',
        },
      ],
    },
    {
      id: 'gap-modal',
      title: 'Complete the sentence',
      instruction: "Điền must, might, can't (có thể kèm have / be) và dạng đúng của động từ trong ngoặc.",
      kind: 'gap',
      items: [
        {
          text: "She's wearing a uniform. She [must be] a nurse.",
          cue: '(be – chắc là)',
          explain: 'Chắc là đúng: must + be.',
        },
        {
          text: "He [can't be|cannot be] hungry. He just had a big lunch.",
          cue: '(be – chắc là không)',
          explain: "Chắc là không: can't + be.",
        },
        {
          text: 'Take an umbrella. It [might rain|may rain|could rain] later.',
          cue: '(rain – có lẽ)',
          explain: 'Có lẽ: might / may / could + rain.',
        },
        {
          text: 'Nobody is answering. They [must be sleeping].',
          cue: '(sleep – chắc là đang)',
          explain: 'Chắc là đang: must be + V-ing.',
        },
        {
          text: 'Her car is not here. She [must have gone] home.',
          cue: '(go – chắc là đã)',
          explain: 'Chắc là đã: must have + gone.',
        },
        {
          text: "I'm not sure why he's late. He [might have missed|may have missed|could have missed] the bus.",
          cue: '(miss – có lẽ đã)',
          explain: 'Có lẽ đã: might / may / could have + missed.',
        },
        {
          text: "She [can't have seen|couldn't have seen|cannot have seen] the movie. It only came out today.",
          cue: '(see – chắc là đã không)',
          explain: "Chắc là đã không: can't have + seen.",
        },
        {
          text: 'You [must have been] very happy when you won.',
          cue: '(be – chắc là đã)',
          explain: 'Chắc là đã: must have + been.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: "Mỗi câu có đúng một lỗi về phỏng đoán với must, might, can't. Gõ lại câu đúng.",
      kind: 'fix',
      items: [
        {
          wrong: "That mustn't be Anna. She's in Paris.",
          answers: ["That can't be Anna. She's in Paris.", "That couldn't be Anna. She's in Paris."],
          explain: "Chắc là không: can't, không dùng mustn't.",
        },
        {
          wrong: 'You must to be tired after the trip.',
          answers: ['You must be tired after the trip.'],
          explain: 'Sau "must" không có "to".',
        },
        {
          wrong: 'She must was at the office yesterday.',
          answers: ['She must have been at the office yesterday.'],
          explain: 'Phỏng đoán quá khứ: must have + been.',
        },
        {
          wrong: 'They might have went to the beach.',
          answers: ['They might have gone to the beach.'],
          explain: 'Sau "have" là quá khứ phân từ "gone".',
        },
        {
          wrong: 'He must of forgotten my birthday.',
          answers: ['He must have forgotten my birthday.'],
          explain: 'Viết "must have", không viết "must of".',
        },
        {
          wrong: "I'm not sure, but she can be in the garden.",
          answers: [
            "I'm not sure, but she might be in the garden.",
            "I'm not sure, but she may be in the garden.",
            "I'm not sure, but she could be in the garden.",
          ],
          explain: 'Có lẽ ở hiện tại: might / may / could, không dùng "can".',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu với động từ khuyết thiếu trong gợi ý, giữ nguyên nghĩa.',
      kind: 'transform',
      items: [
        {
          text: "I'm sure he is at work.",
          cue: 'must',
          answers: ['He must be at work.'],
          explain: 'Chắc là đúng: must be.',
        },
        {
          text: "I'm sure it isn't true.",
          cue: "can't",
          answers: ["It can't be true.", 'It cannot be true.'],
          explain: "Chắc là không: can't be.",
        },
        {
          text: 'Perhaps she is busy.',
          cue: 'might',
          answers: ['She might be busy.'],
          explain: 'Có lẽ: might be.',
        },
        {
          text: "I'm sure they forgot about the meeting.",
          cue: 'must',
          answers: ['They must have forgotten about the meeting.'],
          explain: 'Chắc là đã (quá khứ): must have + forgotten.',
        },
        {
          text: 'Perhaps he lost his phone.',
          cue: 'might',
          answers: ['He might have lost his phone.'],
          explain: 'Có lẽ đã: might have + lost.',
        },
        {
          text: "I'm sure she didn't see the message.",
          cue: "can't",
          answers: ["She can't have seen the message.", 'She cannot have seen the message.'],
          explain: "Chắc là đã không: can't have + seen.",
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
          id: 'guess-now',
          task: "Nhìn ra ngoài cửa sổ hoặc quanh phòng, rồi viết 3 câu phỏng đoán về những người bạn thấy. Dùng must, might và can't.",
          target: "must, might and can't for deductions about the present",
          model:
            "The man in the blue shirt must be a teacher. He is carrying a lot of books. The woman next to him might be his wife. They can't be in a hurry because they are walking very slowly.",
        },
        {
          id: 'guess-past',
          task: "Bạn về nhà và thấy cửa mở, đèn sáng. Viết 2–3 câu đoán chuyện gì đã xảy ra. Dùng must have, might have và can't have + V3.",
          target: "must have, might have and can't have + past participle",
          model:
            "Someone must have come home early. It might have been my brother. It can't have been my parents because they are on vacation.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Modality: meanings and uses',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/modality-meanings-and-uses',
    },
    { label: 'Cambridge Dictionary — Must', url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/must' },
    { label: 'Cambridge Dictionary — Might', url: 'https://dictionary.cambridge.org/grammar/british-grammar/might' },
  ],
  ipa,
}
