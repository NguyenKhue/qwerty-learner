import type { GrammarTopic } from '../types'
import { ipa } from './present-perfect.ipa'

export const presentPerfect: GrammarTopic = {
  id: 'present-perfect',
  summary:
    'Thì hiện tại hoàn thành (have/has + quá khứ phân từ) nói về trải nghiệm, việc vừa xảy ra còn kết quả ở hiện tại và tình huống bắt đầu trong quá khứ vẫn tiếp tục; không dùng với thời gian đã kết thúc như yesterday.',
  theory: [
    {
      heading: 'Cấu trúc: have/has + quá khứ phân từ',
      text: "Thì hiện tại hoàn thành (present perfect) được tạo từ trợ động từ **have/has** và **quá khứ phân từ (past participle, V3)**: **S + have/has + V3**.\n\n- **have** đi với I, you, we, they; **has** đi với he, she, it.\n- Động từ có quy tắc có V3 giống quá khứ đơn: **work → worked**, **live → lived**, **finish → finished**.\n- Động từ bất quy tắc có V3 riêng, học ở mục sau: **see → seen**, **eat → eaten**.\n\nPhủ định: **S + have/has + not + V3**, viết tắt là **haven't / hasn't**. Câu hỏi: **Have/Has + S + V3?** Trả lời ngắn: **Yes, S + have/has.** hoặc **No, S + haven't/hasn't.**\n\nKhi nói, người ta hay dùng dạng viết tắt **'ve / 's**: **I've finished.**, **She's finished.** Ở đây **she's** là **she has**, không phải **she is**.",
      table: {
        columns: ['Loại câu', 'I / you / we / they', 'he / she / it'],
        rows: [
          ['Khẳng định', "I have finished. / I've finished.", "She has finished. / She's finished."],
          ['Phủ định', "I haven't finished. / I have not finished.", "She hasn't finished. / She has not finished."],
          ['Câu hỏi', 'Have you finished?', 'Has she finished?'],
          ['Trả lời ngắn', "Yes, I have. / No, I haven't.", "Yes, she has. / No, she hasn't."],
        ],
      },
      examples: [
        { en: "I've finished my homework.", vi: 'Tôi đã làm xong bài tập về nhà.', note: '"I\'ve" là viết tắt của "I have".' },
        {
          en: "She hasn't called me.",
          vi: 'Cô ấy chưa gọi cho tôi.',
          note: '"Hasn\'t" = "has not"; sau đó là quá khứ phân từ "called".',
        },
        { en: 'Have you eaten?', vi: 'Bạn ăn chưa?', note: 'Câu hỏi: Have/Has + chủ ngữ + quá khứ phân từ.' },
      ],
    },
    {
      heading: 'Quá khứ phân từ của động từ bất quy tắc',
      text: 'Quá khứ phân từ (past participle) là dạng thứ ba của động từ (V3). Với động từ bất quy tắc (irregular verbs), V3 thường **khác** quá khứ đơn (V2), nên không được lấy V2 thay vào.\n\nMột số động từ thông dụng:\n\n- **be → been**, **go → gone**, **do → done**\n- **see → seen**, **eat → eaten**, **write → written**\n- **take → taken**, **speak → spoken**, **break → broken**\n- **lose → lost**, **make → made**, **have → had**\n\nLỗi hay gặp là dùng V2 sau have/has: _Have you ever went to Japan?_ sai, phải là **Have you ever been to Japan?**',
      table: {
        columns: ['Nguyên mẫu', 'Quá khứ đơn', 'Quá khứ phân từ'],
        rows: [
          ['be', 'was / were', 'been'],
          ['go', 'went', 'gone'],
          ['do', 'did', 'done'],
          ['see', 'saw', 'seen'],
          ['eat', 'ate', 'eaten'],
          ['write', 'wrote', 'written'],
          ['take', 'took', 'taken'],
          ['speak', 'spoke', 'spoken'],
          ['lose', 'lost', 'lost'],
          ['make', 'made', 'made'],
        ],
      },
      examples: [
        { en: 'I have done my work.', vi: 'Tôi đã làm xong việc của mình.' },
        { en: 'She has written a long letter.', vi: 'Cô ấy đã viết một lá thư dài.', note: 'V3 của "write" là "written".' },
        { en: 'We have eaten at this place before.', vi: 'Chúng tôi đã ăn ở chỗ này trước đây rồi.' },
      ],
    },
    {
      heading: 'Trải nghiệm với ever / never và been / gone',
      text: "Thì hiện tại hoàn thành dùng để nói về **trải nghiệm trong đời**: việc gì đó đã xảy ra hay chưa, **không quan trọng khi nào**.\n\n- **ever** (đã từng) dùng trong câu hỏi, đứng **trước V3**: **Have you ever been to Japan?**\n- **never** (chưa bao giờ) dùng trong câu khẳng định nhưng mang nghĩa phủ định: **I've never seen snow.** Không nói _I haven't never seen snow._\n\nPhân biệt **been** và **gone**: **She has been to Paris.** = cô ấy đã đến Paris và đã về (một kinh nghiệm). **She has gone to Paris.** = cô ấy đã đi Paris và đang ở đó (chưa về).",
      examples: [
        { en: 'Have you ever been to Japan?', vi: 'Bạn đã từng đến Nhật chưa?' },
        { en: "I've never seen snow.", vi: 'Tôi chưa bao giờ thấy tuyết.', note: '"Never" đứng giữa "have" và V3.' },
        {
          en: "She's gone to Paris.",
          vi: 'Cô ấy đã đi Paris rồi.',
          note: '"Has gone to" = đã đi và đang ở đó; "has been to" = đã đến rồi về.',
        },
      ],
    },
    {
      heading: 'Kết quả ở hiện tại: just, already, yet',
      text: "Thì hiện tại hoàn thành cũng dùng cho việc **xảy ra trong quá khứ nhưng kết quả còn ở hiện tại**: **I've lost my keys.** (mất chìa khóa và bây giờ vẫn không có).\n\n- **just** (vừa mới) luôn đứng **giữa have/has và V3**; **already** (đã ... rồi) thường đứng ở đó, cũng có thể đứng cuối câu: **She has just left.**, **We have already eaten.**\n- **yet** (chưa) đứng **cuối câu phủ định và câu hỏi**: **She hasn't called yet.**, **Have you finished yet?**\n\nKhông đặt already/yet lung tung: _She has left already the office_ sai, phải là **She has already left the office.** Tiếng Anh Mỹ cũng rất hay dùng quá khứ đơn với yet (**Did you eat yet?**), nhưng bài này luyện dạng hiện tại hoàn thành.",
      examples: [
        { en: "I've lost my keys.", vi: 'Tôi mất chìa khóa rồi.', note: 'Kết quả bây giờ: tôi vẫn không mở được cửa.' },
        { en: 'She has just left.', vi: 'Cô ấy vừa mới đi.' },
        { en: 'Have you finished yet?', vi: 'Bạn làm xong chưa?', note: '"Yet" đứng cuối câu hỏi.' },
      ],
    },
    {
      heading: 'for / since và thời gian đã kết thúc',
      text: 'Khi một tình huống **bắt đầu trong quá khứ và còn tiếp tục đến bây giờ**, dùng hiện tại hoàn thành, thường với **for** hoặc **since**:\n\n- **for + khoảng thời gian**: **for five years**, **for two months**, **for a long time**.\n- **since + mốc thời gian bắt đầu**: **since March**, **since last year**, **since high school**.\n\nKhông dùng hiện tại đơn ở đây: _I live here since March_ sai, phải là **I have lived here since March.**\n\nNgược lại, thì này **không đi với thời gian đã kết thúc** như **yesterday**, **last week**, **last year**. Với thời gian đã kết thúc, dùng quá khứ đơn (past simple): **I saw him yesterday.**, không nói _I have seen him yesterday._\n\nNếu muốn nhấn mạnh việc còn đang tiếp diễn, có thì hiện tại hoàn thành tiếp diễn (present perfect continuous), học ở bài sau.',
      table: {
        columns: ['Từ', 'Đi với', 'Ví dụ'],
        rows: [
          ['for', 'khoảng thời gian', 'for five years, for two months'],
          ['since', 'mốc thời gian bắt đầu', 'since March, since last year'],
        ],
      },
      examples: [
        { en: "I've lived here for five years.", vi: 'Tôi đã sống ở đây được năm năm.' },
        { en: 'She has worked here since March.', vi: 'Cô ấy đã làm việc ở đây từ tháng Ba.' },
        {
          en: 'I saw him yesterday.',
          vi: 'Hôm qua tôi đã gặp anh ấy.',
          note: '"Yesterday" là thời gian đã kết thúc nên dùng quá khứ đơn.',
        },
      ],
    },
  ],
  examples: [
    { en: 'I have finished my homework.', vi: 'Tôi đã làm xong bài tập về nhà.' },
    {
      en: "She hasn't called me today.",
      vi: 'Hôm nay cô ấy chưa gọi cho tôi.',
      note: '"Today" chưa kết thúc nên dùng hiện tại hoàn thành.',
    },
    { en: 'Have you ever been to Japan?', vi: 'Bạn đã từng đến Nhật chưa?' },
    { en: "I've never seen snow.", vi: 'Tôi chưa bao giờ thấy tuyết.' },
    { en: 'He has just left.', vi: 'Anh ấy vừa mới đi.' },
    { en: 'We have already eaten.', vi: 'Chúng tôi đã ăn rồi.' },
    { en: 'Have you finished yet?', vi: 'Bạn làm xong chưa?' },
    { en: "I've lived here for five years.", vi: 'Tôi đã sống ở đây được năm năm.' },
    { en: 'She has gone to Paris.', vi: 'Cô ấy đã đi Paris rồi.', note: '"Gone" nghĩa là đã đi và đang ở đó, chưa về.' },
    { en: 'I saw him yesterday.', vi: 'Hôm qua tôi đã gặp anh ấy.', note: 'Có "yesterday" thì dùng quá khứ đơn.' },
  ],
  mistakes: [
    {
      wrong: 'I have seen him yesterday.',
      right: 'I saw him yesterday.',
      why: '"Yesterday" là thời gian đã kết thúc, nên dùng quá khứ đơn, không dùng hiện tại hoàn thành.',
    },
    {
      wrong: 'I live here since March.',
      right: 'I have lived here since March.',
      why: 'Việc bắt đầu trong quá khứ và còn tiếp tục đến bây giờ phải dùng hiện tại hoàn thành.',
    },
    {
      wrong: 'I have lived here since five years.',
      right: 'I have lived here for five years.',
      why: '"For" đi với khoảng thời gian (five years); "since" đi với mốc thời gian (since March).',
    },
    {
      wrong: 'Have you ever went to Japan?',
      right: 'Have you ever been to Japan?',
      why: 'Sau have/has phải dùng quá khứ phân từ "been", không dùng quá khứ đơn "went".',
    },
    {
      wrong: 'He have finished his work.',
      right: 'He has finished his work.',
      why: 'Chủ ngữ he/she/it đi với "has", không đi với "have".',
    },
    {
      wrong: 'She has left already the office.',
      right: 'She has already left the office.',
      why: '"Already" đứng giữa "has" và quá khứ phân từ "left", không đứng trước tân ngữ.',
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
          text: 'She ___ finished her homework.',
          options: ['have', 'has', 'is'],
          answer: 1,
          explain: 'Chủ ngữ "she" đi với "has"; sau đó là quá khứ phân từ "finished".',
        },
        {
          text: 'I ___ never seen snow.',
          options: ['have', 'has', 'am'],
          answer: 0,
          explain: 'Chủ ngữ "I" đi với "have".',
        },
        {
          text: 'Have you ever ___ to Japan?',
          options: ['go', 'went', 'been'],
          answer: 2,
          explain: 'Sau "have" dùng quá khứ phân từ "been", không dùng "went".',
        },
        {
          text: 'We have ___ eaten, so we are not hungry.',
          options: ['yet', 'already', 'ever'],
          answer: 1,
          explain: '"Already" (đã ... rồi) đứng giữa "have" và "eaten".',
        },
        {
          text: '___ Anna finished her work?',
          options: ['Have', 'Has', 'Is'],
          answer: 1,
          explain: '"Anna" là số ít nên dùng "Has"; sau đó là "finished".',
        },
        {
          text: 'Tôi đã sống ở đây từ năm ngoái.',
          options: ['I live here since last year.', 'I have lived here since last year.', 'I have lived here for last year.'],
          answer: 1,
          explain: 'Việc còn tiếp tục đến bây giờ dùng hiện tại hoàn thành; "since" đi với mốc "last year".',
        },
        {
          text: 'Cô ấy vừa mới đi.',
          options: ['She has just left.', 'She just has left.', 'She has left just.'],
          answer: 0,
          explain: '"Just" đứng giữa "has" và quá khứ phân từ "left".',
        },
        {
          text: 'Chúng tôi chưa ăn tối.',
          options: ["We haven't eaten dinner yet.", "We haven't ate dinner yet.", "We don't have eaten dinner yet."],
          answer: 0,
          explain: 'Phủ định dùng "haven\'t" + "eaten"; "yet" đứng cuối câu.',
        },
      ],
    },
    {
      id: 'gap-participle',
      title: 'Complete with the past participle',
      instruction: 'Điền dạng đúng của động từ trong ngoặc.',
      kind: 'gap',
      items: [
        { text: 'I have [seen] this movie before.', cue: '(see)', explain: 'V3 của "see" là "seen".' },
        { text: 'She has [written] three letters today.', cue: '(write)', explain: 'V3 của "write" là "written".' },
        { text: 'They have already [eaten].', cue: '(eat)', explain: 'V3 của "eat" là "eaten".' },
        { text: 'He [has] finished his work.', cue: '(have)', explain: 'Chủ ngữ "he" đi với "has".' },
        { text: 'She has [lived] here for three years.', cue: '(live)', explain: 'Động từ có quy tắc: V3 là "lived".' },
        {
          text: "They [haven't arrived|have not arrived] yet.",
          cue: '(not arrive)',
          explain: 'Phủ định: "haven\'t" + V3 "arrived"; "yet" đứng cuối câu.',
        },
        {
          text: 'We have [known] each other since high school.',
          cue: '(know)',
          explain: 'V3 của "know" là "known"; "since" đi với mốc thời gian.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về thì hiện tại hoàn thành. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'I have seen him yesterday.',
          answers: ['I saw him yesterday.'],
          explain: '"Yesterday" là thời gian đã kết thúc nên dùng quá khứ đơn.',
        },
        {
          wrong: 'I live here since March.',
          answers: ['I have lived here since March.'],
          explain: 'Việc còn tiếp tục đến bây giờ dùng hiện tại hoàn thành: "have lived".',
        },
        {
          wrong: 'I have lived here since five years.',
          answers: ['I have lived here for five years.'],
          explain: 'Khoảng thời gian "five years" đi với "for", không đi với "since".',
        },
        {
          wrong: 'Have you ever went to Japan?',
          answers: ['Have you ever been to Japan?', 'Have you ever gone to Japan?'],
          explain: 'Sau "have" dùng quá khứ phân từ "been" (hoặc "gone"), không dùng quá khứ đơn "went".',
        },
        {
          wrong: 'He have finished his work.',
          answers: ['He has finished his work.'],
          explain: 'Chủ ngữ "he" đi với "has".',
        },
        {
          wrong: 'She has left already the office.',
          answers: ['She has already left the office.', 'She has left the office already.'],
          explain: '"Already" đứng giữa "has" và "left", hoặc ở cuối câu, không đứng trước tân ngữ.',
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
          text: 'I have finished my homework.',
          cue: 'phủ định',
          answers: ["I haven't finished my homework.", 'I have not finished my homework.'],
          explain: 'Phủ định: "have" + "not" + V3, viết tắt là "haven\'t".',
        },
        {
          text: 'She has called her mother.',
          cue: 'câu hỏi',
          answers: ['Has she called her mother?'],
          explain: 'Câu hỏi yes/no đảo "has" lên trước chủ ngữ: "Has she called ...?"',
        },
        {
          text: 'They have eaten dinner.',
          cue: 'phủ định, thêm yet',
          answers: ["They haven't eaten dinner yet.", 'They have not eaten dinner yet.'],
          explain: 'Phủ định dùng "haven\'t" + V3; "yet" đứng cuối câu.',
        },
        {
          text: 'He has gone to the store.',
          cue: 'been',
          answers: ['He has been to the store.'],
          explain: '"Has been to" nghĩa là đã đến và đã về; "has gone to" là đã đi và còn ở đó.',
        },
        {
          text: 'I live in this city.',
          cue: 'since last year',
          answers: ['I have lived in this city since last year.'],
          explain: 'Việc còn tiếp tục đến bây giờ: "have lived"; "since" đi với mốc "last year".',
        },
        {
          text: 'She has seen this movie.',
          cue: 'never',
          answers: ['She has never seen this movie.'],
          explain: '"Never" đứng giữa "has" và quá khứ phân từ "seen".',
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
          id: 'my-experience',
          task: 'Viết 2–3 câu về trải nghiệm của bạn: một nơi bạn đã từng đến và một việc bạn chưa từng làm. Dùng hiện tại hoàn thành với ever hoặc never.',
          target: 'present perfect for life experience: have/has + past participle, ever, never',
          model: 'I have been to the beach many times. I have never seen snow, and I have never eaten Japanese food.',
        },
        {
          id: 'news-and-time',
          task: 'Viết 2–3 câu về một việc bạn vừa làm xong và một tình huống kéo dài đến bây giờ. Dùng just, already hoặc yet, và for hoặc since.',
          target: 'present perfect with just, already, yet, for and since',
          model:
            'I have just finished my homework. I have lived in this city for five years, and I have known my best friend since high school.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Present perfect simple (I have worked)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-perfect-simple-i-have-worked',
    },
    {
      label: 'Cambridge Dictionary — Past simple or present perfect?',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/past-simple-or-present-perfect',
    },
    {
      label: 'British Council LearnEnglish — Present perfect',
      url: 'https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/present-perfect',
    },
  ],
  ipa,
}
