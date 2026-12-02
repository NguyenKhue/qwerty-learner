import type { GrammarTopic } from '../types'
import { ipa } from './conditionals-3-mixed.ipa'

export const conditionals3Mixed: GrammarTopic = {
  id: 'conditionals-3-mixed',
  summary:
    'Câu điều kiện loại 3 (if + had + V3, would have + V3) tưởng tượng một quá khứ khác; câu điều kiện hỗn hợp nối quá khứ với hiện tại.',
  theory: [
    {
      heading: 'Loại 3: tưởng tượng một quá khứ đã không xảy ra',
      text: 'Câu điều kiện loại 3 nói về một việc **trong quá khứ** đã **không** xảy ra như vậy, và kết quả tưởng tượng của nó. Cả hai vế đều trái với sự thật.\n\nCông thức: **If + had + V3, would have + V3**.\n\n**If I had left earlier, I would have caught the train.** = Thật ra tôi đã không đi sớm, nên tôi lỡ tàu.\n\nDùng **could have + V3** cho khả năng (lẽ ra đã có thể) và **might have + V3** cho điều có lẽ đã xảy ra: **If you had asked me, I could have helped.**',
      table: {
        columns: ['Vế if', 'Vế kết quả', 'Sự thật'],
        rows: [
          ['If I had left earlier,', 'I would have caught the train.', "I didn't leave early. I missed the train."],
          ['If you had asked me,', 'I could have helped.', "You didn't ask. I didn't help."],
          ["If it hadn't rained,", 'we might have gone to the beach.', 'It rained. We stayed home.'],
        ],
      },
      examples: [
        {
          en: 'If I had left earlier, I would have caught the train.',
          vi: 'Nếu tôi đi sớm hơn thì tôi đã kịp chuyến tàu.',
          note: 'Thật ra tôi đi muộn và lỡ tàu.',
        },
        { en: 'If you had asked me, I could have helped.', vi: 'Nếu bạn hỏi tôi thì tôi đã có thể giúp.' },
        {
          en: "If it hadn't rained, we might have gone to the beach.",
          vi: 'Nếu trời không mưa thì có lẽ chúng tôi đã đi biển.',
        },
      ],
    },
    {
      heading: 'Phủ định, viết tắt và vị trí của vế if',
      text: "Phủ định thêm **not** vào **had** hoặc **would**: **If she hadn't called, I would have forgotten.**, **If we had known, we wouldn't have gone.**\n\nKhi nói, **would have** thường rút gọn thành **would've** hoặc **'d have**. **'d** trong vế if là **had**, còn trong vế kết quả là **would**: **If I'd known, I'd have told you.** = If I had known, I would have told you.\n\nVì **would've** nghe giống _would of_, nhiều người viết sai _would of_, _should of_. Luôn viết **would have**.\n\nVế if đứng trước thì có dấu phẩy; đứng sau thì không: **I would have told you if I had known.**",
      examples: [
        { en: "If she hadn't called, I would have forgotten.", vi: 'Nếu cô ấy không gọi thì tôi đã quên mất.' },
        {
          en: "If I'd known, I'd have told you.",
          vi: 'Nếu tôi biết thì tôi đã nói với bạn rồi.',
          note: '"I\'d known" = I had known; "I\'d have told" = I would have told.',
        },
        { en: 'I would have told you if I had known.', vi: 'Tôi đã nói với bạn nếu tôi biết.' },
      ],
    },
    {
      heading: 'Câu điều kiện hỗn hợp: quá khứ và hiện tại',
      text: 'Khi điều kiện và kết quả ở **hai thời điểm khác nhau**, ta trộn loại 2 và loại 3.\n\n- **Quá khứ → kết quả ở hiện tại**: **If + had + V3, would + động từ nguyên mẫu**. **If I had studied medicine, I would be a doctor now.** (Tôi đã không học y, nên bây giờ tôi không phải bác sĩ.)\n- **Sự thật hiện tại → kết quả trong quá khứ**: **If + quá khứ đơn, would have + V3**. **If I spoke French, I would have understood the guide yesterday.** (Tôi không biết tiếng Pháp, nên hôm qua tôi không hiểu hướng dẫn viên.)\n\nCách chọn: nhìn **thời gian** của từng vế. Vế nào nói về quá khứ thì dùng dạng loại 3 (had + V3 / would have + V3); vế nào nói về bây giờ hay một sự thật lâu dài thì dùng dạng loại 2 (quá khứ đơn / would + V).',
      table: {
        columns: ['Loại', 'Vế if', 'Vế kết quả', 'Ví dụ'],
        rows: [
          ['Loại 2', 'quá khứ đơn (hiện tại)', 'would + V (hiện tại)', 'If I had time, I would help.'],
          ['Loại 3', 'had + V3 (quá khứ)', 'would have + V3 (quá khứ)', 'If I had had time, I would have helped.'],
          ['Hỗn hợp', 'had + V3 (quá khứ)', 'would + V (hiện tại)', 'If I had saved money, I would be rich now.'],
          ['Hỗn hợp', 'quá khứ đơn (hiện tại)', 'would have + V3 (quá khứ)', 'If I were taller, I would have joined the team.'],
        ],
      },
      examples: [
        {
          en: 'If I had studied medicine, I would be a doctor now.',
          vi: 'Nếu hồi đó tôi học y thì bây giờ tôi đã là bác sĩ.',
          note: 'Việc học ở quá khứ, kết quả ở hiện tại ("now").',
        },
        {
          en: "If you hadn't missed the bus, you wouldn't be late now.",
          vi: 'Nếu bạn không lỡ xe buýt thì bây giờ bạn đã không bị muộn.',
        },
        {
          en: 'If I spoke French, I would have understood the guide yesterday.',
          vi: 'Nếu tôi biết tiếng Pháp thì hôm qua tôi đã hiểu hướng dẫn viên.',
          note: 'Không biết tiếng Pháp là sự thật hiện tại; kết quả ở quá khứ.',
        },
      ],
    },
    {
      heading: 'Những lỗi hay gặp và dạng trang trọng',
      text: 'Không dùng **would** trong vế if: _If I would have known_ là sai; phải là **If I had known**.\n\nKhông dùng quá khứ đơn cho việc trong quá khứ ở vế if: _If I knew, I would have told you_ chỉ đúng khi "biết" là sự thật hiện tại; nói về hôm qua thì phải là **If I had known**.\n\nSau **would have** luôn là **quá khứ phân từ**: **would have gone** (không phải _would have went_), không bao giờ _would had_.\n\nTrong văn trang trọng, có thể bỏ **if** và đảo **had** lên đầu: **Had I known, I would have called you.** (bài 37 nói kỹ hơn).',
      examples: [
        {
          en: 'If we had known about the traffic, we would have gone by train.',
          vi: 'Nếu chúng tôi biết là kẹt xe thì chúng tôi đã đi tàu.',
        },
        {
          en: 'She would have come if you had invited her.',
          vi: 'Cô ấy đã đến nếu bạn mời cô ấy.',
          note: 'Vế if có "had invited", không có "would".',
        },
        {
          en: 'Had I known, I would have called you.',
          vi: 'Nếu tôi biết thì tôi đã gọi cho bạn.',
          note: 'Dạng trang trọng: bỏ "if", đảo "had" lên đầu.',
        },
      ],
    },
  ],
  examples: [
    { en: 'If I had left earlier, I would have caught the train.', vi: 'Nếu tôi đi sớm hơn thì tôi đã kịp chuyến tàu.' },
    { en: 'If you had asked me, I could have helped.', vi: 'Nếu bạn hỏi tôi thì tôi đã có thể giúp.' },
    {
      en: "If it hadn't rained, we might have gone to the beach.",
      vi: 'Nếu trời không mưa thì có lẽ chúng tôi đã đi biển.',
    },
    { en: "If she hadn't called, I would have forgotten.", vi: 'Nếu cô ấy không gọi thì tôi đã quên mất.' },
    { en: "We wouldn't have won without your help.", vi: 'Không có sự giúp đỡ của bạn thì chúng tôi đã không thắng.' },
    { en: 'I would have told you if I had known.', vi: 'Tôi đã nói với bạn nếu tôi biết.' },
    {
      en: 'If I had studied medicine, I would be a doctor now.',
      vi: 'Nếu hồi đó tôi học y thì bây giờ tôi đã là bác sĩ.',
      note: 'Hỗn hợp: quá khứ → hiện tại.',
    },
    {
      en: "If you hadn't missed the bus, you wouldn't be late now.",
      vi: 'Nếu bạn không lỡ xe buýt thì bây giờ bạn đã không bị muộn.',
    },
    {
      en: 'If I spoke French, I would have understood the guide yesterday.',
      vi: 'Nếu tôi biết tiếng Pháp thì hôm qua tôi đã hiểu hướng dẫn viên.',
      note: 'Hỗn hợp: sự thật hiện tại → quá khứ.',
    },
    { en: 'Had I known, I would have called you.', vi: 'Nếu tôi biết thì tôi đã gọi cho bạn.' },
  ],
  mistakes: [
    {
      wrong: 'If I would have known, I would have told you.',
      right: 'If I had known, I would have told you.',
      why: 'Vế if không dùng "would"; loại 3 dùng had + V3.',
    },
    {
      wrong: 'If I knew about the party yesterday, I would have come.',
      right: 'If I had known about the party yesterday, I would have come.',
      why: 'Việc "biết" nằm trong quá khứ (yesterday), nên vế if dùng quá khứ hoàn thành "had known".',
    },
    {
      wrong: 'If she had asked, I would had helped her.',
      right: 'If she had asked, I would have helped her.',
      why: 'Sau "would" là "have", không bao giờ là "had".',
    },
    {
      wrong: 'If we had taken a taxi, we would have went faster.',
      right: 'If we had taken a taxi, we would have gone faster.',
      why: 'Sau "would have" là quá khứ phân từ "gone", không phải quá khứ đơn "went".',
    },
    {
      wrong: 'If you had told me, I would of waited.',
      right: 'If you had told me, I would have waited.',
      why: '"Would\'ve" nghe giống "would of", nhưng phải viết "would have".',
    },
    {
      wrong: 'If I had studied medicine, I would have been a doctor now.',
      right: 'If I had studied medicine, I would be a doctor now.',
      why: 'Có "now": kết quả ở hiện tại, nên dùng câu hỗn hợp với "would be", không dùng "would have been".',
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
          text: 'If I ___ earlier, I would have caught the train.',
          options: ['left', 'had left', 'would have left'],
          answer: 1,
          explain: 'Vế if của loại 3 dùng had + V3: had left.',
        },
        {
          text: 'If you had asked me, I ___ you.',
          options: ['would help', 'will help', 'would have helped'],
          answer: 2,
          explain: 'Việc trong quá khứ: would have + V3.',
        },
        {
          text: 'If she had taken the job, she ___ in London now.',
          options: ['would live', 'would have lived', 'had lived'],
          answer: 0,
          explain: 'Hỗn hợp: quá khứ (had taken) → hiện tại (now): would + V.',
        },
        {
          text: "I still don't speak French. If I ___ French, I would have understood the guide yesterday.",
          options: ['spoke', 'had spoken', 'would speak'],
          answer: 0,
          explain: 'Biết tiếng Pháp là sự thật hiện tại (bây giờ cũng không biết): quá khứ đơn "spoke".',
        },
        {
          text: 'If it ___ rained, we would have gone to the beach.',
          options: ["didn't", "hadn't", "wouldn't have"],
          answer: 1,
          explain: "Vế if loại 3 phủ định: hadn't + V3.",
        },
        {
          text: 'We would have won if you ___ us.',
          options: ['had helped', 'would have helped', 'helped'],
          answer: 0,
          explain: 'Vế if đứng sau vẫn dùng had + V3.',
        },
        {
          text: 'Nếu tôi biết số điện thoại của anh ấy thì tôi đã gọi rồi.',
          options: [
            'If I had known his number, I would have called him.',
            'If I would have known his number, I would have called him.',
            'If I knew his number, I would call him.',
          ],
          answer: 0,
          explain: 'Việc trong quá khứ: If + had known, would have called.',
        },
        {
          text: 'Nếu hồi đó tôi không lỡ xe buýt thì bây giờ tôi đã không bị muộn.',
          options: [
            "If I hadn't missed the bus, I wouldn't have been late now.",
            "If I hadn't missed the bus, I wouldn't be late now.",
            "If I didn't miss the bus, I wouldn't be late now.",
          ],
          answer: 1,
          explain: "Hỗn hợp: lỡ xe ở quá khứ → muộn ở hiện tại (now): wouldn't be.",
        },
      ],
    },
    {
      id: 'gap-verb-form',
      title: 'Complete the sentence',
      instruction: 'Điền dạng đúng của động từ trong ngoặc.',
      kind: 'gap',
      items: [
        {
          text: 'If we [had known] about the traffic, we would have left earlier.',
          cue: '(know)',
          explain: 'Vế if loại 3: had + known.',
        },
        {
          text: 'If you had called me, I [would have picked|could have picked] you up.',
          cue: '(pick)',
          explain: 'Vế kết quả loại 3: would have + picked.',
        },
        {
          text: "If she [hadn't forgotten|had not forgotten] her keys, she wouldn't have waited outside.",
          cue: '(not forget)',
          explain: "Vế if phủ định: hadn't + forgotten.",
        },
        {
          text: "If it hadn't snowed, the flight [wouldn't have been|would not have been] late.",
          cue: '(not be)',
          explain: "Vế kết quả phủ định: wouldn't have + been.",
        },
        {
          text: 'If I had saved more money, I [would be] rich now.',
          cue: '(be)',
          explain: 'Hỗn hợp: kết quả ở hiện tại (now): would + be.',
        },
        {
          text: 'If he [had gone] to bed early, he would not be so tired now.',
          cue: '(go)',
          explain: 'Hỗn hợp: việc đi ngủ ở quá khứ (tối qua): had gone.',
        },
        {
          text: 'If you had taken the map, you [would not have gotten|would not have got] lost.',
          cue: '(not get)',
          explain: 'Vế kết quả loại 3: would not have + gotten (tiếng Anh Mỹ) hoặc got.',
        },
        {
          text: 'She would have come if you [had invited] her.',
          cue: '(invite)',
          explain: 'Vế if đứng sau vẫn dùng had + invited.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về câu điều kiện loại 3 hoặc hỗn hợp. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'If I would have known, I would have told you.',
          answers: ['If I had known, I would have told you.'],
          explain: 'Vế if không dùng "would": had known.',
        },
        {
          wrong: 'If you told me yesterday, I would have helped you.',
          answers: ['If you had told me yesterday, I would have helped you.'],
          explain: 'Việc "nói" ở quá khứ (yesterday): had told.',
        },
        {
          wrong: 'If she had asked, I would had helped her.',
          answers: ['If she had asked, I would have helped her.'],
          explain: 'Sau "would" là "have": would have helped.',
        },
        {
          wrong: 'If we had taken a taxi, we would have went faster.',
          answers: ['If we had taken a taxi, we would have gone faster.'],
          explain: 'Sau "would have" là quá khứ phân từ "gone".',
        },
        {
          wrong: 'If you had told me, I would of waited.',
          answers: ['If you had told me, I would have waited.'],
          explain: 'Viết "would have", không viết "would of".',
        },
        {
          wrong: 'If I had studied medicine, I would have been a doctor now.',
          answers: ['If I had studied medicine, I would be a doctor now.'],
          explain: 'Có "now": kết quả ở hiện tại nên dùng "would be".',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại thành một câu điều kiện có cùng nghĩa, bắt đầu bằng If.',
      kind: 'transform',
      items: [
        {
          text: "I didn't study, so I failed the test.",
          cue: "If I had …, I wouldn't …",
          answers: ["If I had studied, I wouldn't have failed the test."],
          explain: "Quá khứ thật → loại 3: If I had studied, I wouldn't have failed.",
        },
        {
          text: "It rained, so we didn't go to the beach.",
          cue: "If it hadn't …",
          answers: ["If it hadn't rained, we would have gone to the beach."],
          explain: "Đảo nghĩa cả hai vế: hadn't rained, would have gone.",
        },
        {
          text: "You didn't tell me, so I didn't come.",
          cue: 'If you had …',
          answers: ['If you had told me, I would have come.'],
          explain: 'Loại 3: had told, would have come.',
        },
        {
          text: "She missed the bus, so she's late now.",
          cue: "If she hadn't … (bây giờ)",
          answers: ["If she hadn't missed the bus, she wouldn't be late now."],
          explain: "Hỗn hợp: quá khứ (missed) → hiện tại (now): wouldn't be.",
        },
        {
          text: "I don't speak French, so I didn't understand the guide.",
          cue: 'If I spoke …',
          answers: ['If I spoke French, I would have understood the guide.'],
          explain: 'Hỗn hợp: sự thật hiện tại → quá khứ: would have understood.',
        },
        {
          text: "We didn't take a map, so we got lost.",
          cue: 'If we had …',
          answers: ["If we had taken a map, we wouldn't have gotten lost.", "If we had taken a map, we wouldn't have got lost."],
          explain: "Loại 3: had taken, wouldn't have gotten lost.",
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
          id: 'a-different-past',
          task: 'Nghĩ về một việc trong quá khứ mà bạn muốn đã xảy ra khác đi. Viết 2–3 câu điều kiện loại 3.',
          target: 'third conditional: if + past perfect, would have + past participle',
          model:
            "If I had studied harder at school, I would have gone to a better university. If I hadn't moved to the city, I wouldn't have met my best friend.",
        },
        {
          id: 'past-and-now',
          task: 'Viết 2 câu điều kiện hỗn hợp: một việc trong quá khứ và kết quả của nó bây giờ.',
          target: 'mixed conditional: if + past perfect, would + base verb',
          model: "If I had learned to drive, I wouldn't need the bus now. If I had gone to bed earlier, I wouldn't be so tired today.",
        },
      ],
    },
  ],
  references: [
    { label: 'Cambridge Dictionary — Conditionals: if', url: 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals-if' },
    { label: 'Cambridge Dictionary — Conditionals', url: 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals' },
    {
      label: 'Cambridge Dictionary — Conditionals: typical errors',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/conditionals-typical-errors',
    },
  ],
  ipa,
}
