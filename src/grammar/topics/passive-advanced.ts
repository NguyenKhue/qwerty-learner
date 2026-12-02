import type { GrammarTopic } from '../types'
import { ipa } from './passive-advanced.ipa'

export const passiveAdvanced: GrammarTopic = {
  id: 'passive-advanced',
  summary:
    'Hai cấu trúc gần với bị động: It is said that … / He is said to … để kể điều người ta nói, và have / get something done khi người khác làm việc gì đó cho mình.',
  theory: [
    {
      heading: 'It is said that …: kể điều người ta nói, tin, nghĩ',
      text: 'Khi muốn nói điều **mọi người nói, tin, nghĩ** mà không nêu ai nói, ta dùng bị động của động từ tường thuật: **It is said / believed / thought / reported / known that + mệnh đề**.\n\n**It is said that the castle is haunted.** = Người ta nói lâu đài có ma.\n\nCấu trúc này hay gặp trong **tin tức** và **văn viết trang trọng**. Tiếng Việt nói _người ta nói rằng_; tiếng Anh không cần chủ ngữ "people", chỉ cần **It is said that**.\n\nNếu việc tường thuật ở quá khứ, đổi **is** thành **was**: **It was believed that the earth was flat.**',
      examples: [
        { en: 'It is said that the castle is haunted.', vi: 'Người ta nói rằng lâu đài có ma.' },
        {
          en: 'It is believed that the fire started in the kitchen.',
          vi: 'Người ta tin rằng đám cháy bắt đầu từ trong bếp.',
        },
        { en: 'It was believed that the earth was flat.', vi: 'Ngày xưa người ta tin rằng trái đất phẳng.' },
      ],
    },
    {
      heading: 'He is said to …: chủ ngữ + bị động + to V',
      text: 'Cách thứ hai đưa **người hoặc vật được nói tới** lên làm chủ ngữ: **chủ ngữ + is said / believed / thought / known + to + động từ**.\n\n**The castle is said to be haunted.** (cùng nghĩa với It is said that the castle is haunted.)\n\nChọn dạng **to** theo thời gian của việc được nói tới:\n\n- việc ở **hiện tại** hoặc luôn đúng: **to + V**: **He is said to be very rich.**\n- việc **đang diễn ra**: **to be + V-ing**: **He is thought to be living abroad.**\n- việc **đã xảy ra trước đó**: **to have + V3**: **She is believed to have left the country.**\n\nKhông trộn hai cách: _He is said that he is rich_ và _It is said him to be rich_ đều sai.',
      table: {
        columns: ['Việc được nói tới', 'It … that', 'Chủ ngữ … to'],
        rows: [
          ['hiện tại', 'It is said that he is very rich.', 'He is said to be very rich.'],
          ['đang diễn ra', 'It is thought that he is living abroad.', 'He is thought to be living abroad.'],
          ['đã xảy ra', 'It is believed that she left the country.', 'She is believed to have left the country.'],
        ],
      },
      examples: [
        { en: 'The castle is said to be haunted.', vi: 'Người ta nói lâu đài đó có ma.' },
        {
          en: 'He is thought to be living abroad.',
          vi: 'Người ta nghĩ anh ấy đang sống ở nước ngoài.',
          note: 'Việc đang diễn ra: to be + V-ing.',
        },
        {
          en: 'She is believed to have left the country.',
          vi: 'Người ta tin rằng cô ấy đã rời khỏi đất nước.',
          note: 'Việc đã xảy ra: to have + V3.',
        },
      ],
    },
    {
      heading: 'Have something done: nhờ người khác làm cho mình',
      text: "Khi **người khác làm một việc cho mình** (thường là dịch vụ, mình trả tiền hoặc nhờ), dùng **have + tân ngữ + V3**.\n\n**I had my hair cut yesterday.** = Hôm qua tôi đi cắt tóc (thợ cắt cho tôi).\n\nTiếng Việt nói _đi cắt tóc_, _đi sửa xe_, nên người học hay viết _I cut my hair_; câu đó nghĩa là **tự mình** cắt.\n\nThứ tự rất quan trọng: **tân ngữ đứng trước V3**. **I had my hair cut** (người khác cắt) khác hẳn **I had cut my hair** (quá khứ hoàn thành, tự mình cắt).\n\n**Have** chia theo mọi thì: **We're having the house painted.**, **I've had my car repaired.**, **You should have your eyes tested.** Khi nói thân mật, có thể dùng **get** thay **have**: **You should get your eyes tested.**",
      table: {
        columns: ['Thì', 'Ví dụ'],
        rows: [
          ['Quá khứ đơn', 'I had my hair cut yesterday.'],
          ['Hiện tại tiếp diễn', "We're having the house painted."],
          ['Hiện tại hoàn thành', "I've had my car repaired."],
          ['Sau động từ khuyết thiếu', 'You should get your eyes tested.'],
        ],
      },
      examples: [
        { en: 'I had my hair cut yesterday.', vi: 'Hôm qua tôi đi cắt tóc.', note: 'Thợ cắt tóc cho tôi.' },
        { en: "We're having the house painted.", vi: 'Chúng tôi đang thuê người sơn nhà.' },
        {
          en: 'You should get your eyes tested.',
          vi: 'Bạn nên đi kiểm tra mắt.',
          note: '"Get" thân mật hơn "have".',
        },
      ],
    },
    {
      heading: 'Have something done khi gặp chuyện không may',
      text: '**Have + tân ngữ + V3** còn dùng khi **một chuyện xấu xảy ra với mình** mà mình không gây ra: **She had her bag stolen on the bus.** = Cô ấy bị trộm túi trên xe buýt.\n\nTiếng Việt nói _bị trộm túi_, _bị hỏng xe_. Câu bị động thường (**Her bag was stolen.**) cũng đúng, nhưng **had her bag stolen** nhấn mạnh **người bị ảnh hưởng**.\n\nCấu trúc **have someone do** / **get someone to do** (bảo ai đó làm) là một cấu trúc khác: **I got my brother to help me.** Bài này chỉ cần nhận ra.',
      examples: [
        { en: 'She had her bag stolen on the bus.', vi: 'Cô ấy bị trộm túi trên xe buýt.' },
        { en: 'He had his car damaged in the storm.', vi: 'Xe của anh ấy bị hỏng trong cơn bão.' },
        { en: 'I got my brother to help me.', vi: 'Tôi nhờ được anh trai giúp tôi.', note: 'Cấu trúc khác: get + người + to V.' },
      ],
    },
  ],
  examples: [
    { en: 'It is said that the castle is haunted.', vi: 'Người ta nói rằng lâu đài có ma.' },
    { en: 'The castle is said to be haunted.', vi: 'Người ta nói lâu đài đó có ma.' },
    { en: 'It is believed that the fire started in the kitchen.', vi: 'Người ta tin rằng đám cháy bắt đầu từ trong bếp.' },
    { en: 'The fire is thought to have started in the kitchen.', vi: 'Người ta nghĩ đám cháy đã bắt đầu từ trong bếp.' },
    { en: 'He is known to be a good teacher.', vi: 'Ai cũng biết ông ấy là một giáo viên giỏi.' },
    { en: 'He is thought to be living abroad.', vi: 'Người ta nghĩ anh ấy đang sống ở nước ngoài.' },
    { en: 'I had my hair cut yesterday.', vi: 'Hôm qua tôi đi cắt tóc.' },
    { en: "We're having the house painted.", vi: 'Chúng tôi đang thuê người sơn nhà.' },
    { en: 'You should get your eyes tested.', vi: 'Bạn nên đi kiểm tra mắt.' },
    { en: 'She had her bag stolen on the bus.', vi: 'Cô ấy bị trộm túi trên xe buýt.' },
  ],
  mistakes: [
    {
      wrong: 'I cut my hair at the new salon yesterday.',
      right: 'I had my hair cut at the new salon yesterday.',
      why: 'Thợ cắt cho mình thì dùng "had my hair cut"; "I cut my hair" là tự mình cắt.',
    },
    {
      wrong: 'I had my car repair last week.',
      right: 'I had my car repaired last week.',
      why: 'Sau tân ngữ là quá khứ phân từ "repaired", không phải động từ nguyên mẫu.',
    },
    {
      wrong: 'I need to repair my phone at the shop.',
      right: 'I need to have my phone repaired at the shop.',
      why: 'Cửa hàng sửa cho mình: have + my phone + repaired.',
    },
    {
      wrong: 'He is said that he is very rich.',
      right: 'He is said to be very rich.',
      why: 'Sau "He is said" là "to + V"; còn "that + mệnh đề" đi với "It is said".',
    },
    {
      wrong: 'The castle is said haunted.',
      right: 'The castle is said to be haunted.',
      why: 'Thiếu "to be": chủ ngữ + is said + to + V.',
    },
    {
      wrong: 'She is believed to leave the country last year.',
      right: 'She is believed to have left the country last year.',
      why: 'Việc đã xảy ra (last year): to have + V3.',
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
          text: 'I ___ yesterday. The hairdresser did a great job.',
          options: ['cut my hair', 'had my hair cut', 'had cut my hair'],
          answer: 1,
          explain: 'Thợ cắt cho mình: had my hair cut.',
        },
        {
          text: 'We are having our kitchen ___ next week.',
          options: ['paint', 'painting', 'painted'],
          answer: 2,
          explain: 'have + tân ngữ + V3: painted.',
        },
        {
          text: 'You should get your car ___ before the trip.',
          options: ['checked', 'check', 'to check'],
          answer: 0,
          explain: 'get + tân ngữ + V3: checked.',
        },
        {
          text: '___ is said that the old house is haunted.',
          options: ['He', 'It', 'There'],
          answer: 1,
          explain: '"It is said that + mệnh đề".',
        },
        {
          text: 'The singer is said ___ very shy.',
          options: ['being', 'that he is', 'to be'],
          answer: 2,
          explain: 'Chủ ngữ + is said + to + V.',
        },
        {
          text: 'The thieves are thought ___ the city last night.',
          options: ['to leave', 'to have left', 'leaving'],
          answer: 1,
          explain: 'Việc đã xảy ra (last night): to have + V3.',
        },
        {
          text: 'He is believed ___ in a small village now.',
          options: ['to be living', 'to have lived', 'that he lives'],
          answer: 0,
          explain: 'Việc đang diễn ra (now): to be + V-ing.',
        },
        {
          text: 'Cô ấy bị trộm điện thoại ở chợ.',
          options: [
            'She stole her phone at the market.',
            'She had her phone stolen at the market.',
            'She had stolen her phone at the market.',
          ],
          answer: 1,
          explain: 'Chuyện không may xảy ra với mình: had + tân ngữ + V3.',
        },
      ],
    },
    {
      id: 'gap-form',
      title: 'Complete the sentence',
      instruction: 'Điền dạng đúng của cụm từ trong ngoặc.',
      kind: 'gap',
      items: [
        {
          text: 'I [had my car washed] yesterday.',
          cue: '(have / my car / wash)',
          explain: 'Quá khứ: had + my car + washed.',
        },
        {
          text: "We're [having our roof fixed] this week.",
          cue: '(have / our roof / fix)',
          explain: 'Hiện tại tiếp diễn: having + our roof + fixed.',
        },
        {
          text: 'You should [get your teeth checked|have your teeth checked] every year.',
          cue: '(get / your teeth / check)',
          explain: 'Sau "should": get + your teeth + checked.',
        },
        {
          text: 'He [had his wallet stolen] on the train.',
          cue: '(have / his wallet / steal)',
          explain: 'Chuyện không may: had + his wallet + stolen.',
        },
        {
          text: 'It [is said] that the lake is very deep.',
          cue: '(say)',
          explain: 'It is said that + mệnh đề.',
        },
        {
          text: 'The lake is said [to be] very deep.',
          cue: '(be)',
          explain: 'Chủ ngữ + is said + to be.',
        },
        {
          text: 'The president is thought [to be staying] at this hotel now.',
          cue: '(stay)',
          explain: 'Việc đang diễn ra: to be + staying.',
        },
        {
          text: 'The painting is believed [to have been] stolen in the night.',
          cue: '(be)',
          explain: 'Việc đã xảy ra: to have + been (+ stolen).',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'I had my car repair last week.',
          answers: ['I had my car repaired last week.'],
          explain: 'Sau tân ngữ là V3: repaired.',
        },
        {
          wrong: 'She is going to have cut her hair tomorrow.',
          answers: ['She is going to have her hair cut tomorrow.'],
          explain: 'Tân ngữ đứng trước V3: have her hair cut.',
        },
        {
          wrong: 'He is said that he is very rich.',
          answers: ['He is said to be very rich.', 'It is said that he is very rich.'],
          explain: '"He is said" + to V, hoặc "It is said that" + mệnh đề.',
        },
        {
          wrong: 'The castle is said haunted.',
          answers: ['The castle is said to be haunted.'],
          explain: 'Thiếu "to be".',
        },
        {
          wrong: 'She is believed to leave the country last year.',
          answers: ['She is believed to have left the country last year.'],
          explain: 'Việc đã xảy ra: to have left.',
        },
        {
          wrong: 'It is said him to be a good teacher.',
          answers: ['He is said to be a good teacher.', 'It is said that he is a good teacher.'],
          explain: 'Không trộn hai cách: "He is said to be" hoặc "It is said that he is".',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu theo gợi ý, giữ nguyên nghĩa.',
      kind: 'transform',
      items: [
        {
          text: 'People say that the castle is haunted.',
          cue: 'It is said …',
          answers: ['It is said that the castle is haunted.', 'It is said the castle is haunted.'],
          explain: 'It is said that + mệnh đề.',
        },
        {
          text: 'People say that the castle is haunted.',
          cue: 'The castle …',
          answers: ['The castle is said to be haunted.'],
          explain: 'Chủ ngữ + is said + to be.',
        },
        {
          text: 'People believe that he is living abroad.',
          cue: 'He …',
          answers: ['He is believed to be living abroad.'],
          explain: 'Việc đang diễn ra: to be + V-ing.',
        },
        {
          text: 'People think that the thief escaped through the window.',
          cue: 'The thief …',
          answers: ['The thief is thought to have escaped through the window.'],
          explain: 'Việc đã xảy ra: to have + V3.',
        },
        {
          text: 'A mechanic repaired my bike.',
          cue: 'I had …',
          answers: ['I had my bike repaired.', 'I had my bike repaired by a mechanic.'],
          explain: 'have + my bike + repaired.',
        },
        {
          text: 'Someone stole his phone at the station.',
          cue: 'He had …',
          answers: ['He had his phone stolen at the station.'],
          explain: 'Chuyện không may: had + his phone + stolen.',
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
          id: 'services',
          task: 'Viết 3 câu về những việc bạn thường thuê hoặc nhờ người khác làm (cắt tóc, sửa xe, giặt đồ…). Dùng have / get something done ở các thì khác nhau.',
          target: 'have / get something done for services',
          model: "I have my hair cut every month. Last week I had my bike repaired. I'm going to get my eyes tested next Friday.",
        },
        {
          id: 'local-legend',
          task: 'Viết 2–3 câu kể một chuyện người ta hay nói về một nơi hoặc một người ở quê bạn. Dùng It is said that … và … is said / believed to ….',
          target: 'reporting with the passive: it is said that and subject + is said to',
          model:
            'It is said that the old bridge is more than a hundred years old. The river is believed to be very dangerous in the rainy season.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Have something done',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/have-something-done',
    },
    { label: 'Cambridge Dictionary — Passive: uses', url: 'https://dictionary.cambridge.org/grammar/british-grammar/passive-uses' },
    {
      label: 'Cambridge Dictionary — Passive: other forms',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/passive-other-forms',
    },
  ],
  ipa,
}
