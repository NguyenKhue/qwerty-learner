import type { GrammarTopic } from '../types'
import { ipa } from './prepositions-time-place.ipa'

export const prepositionsTimePlace: GrammarTopic = {
  id: 'prepositions-time-place',
  summary: 'at, on, in chọn theo loại thời gian hoặc nơi chốn; không dùng giới từ trước next, last, this, every.',
  theory: [
    {
      heading: 'at, on, in: thời gian',
      text: '**at** dùng với giờ và một điểm thời gian: **at six o\'clock**, **at noon**, **at midnight**, **at night**, **at lunchtime**.\n\n**on** dùng với thứ, ngày tháng và buổi của một ngày cụ thể: **on Monday**, **on May fifth**, **on my birthday**, **on Monday morning**.\n\n**in** dùng với tháng, năm, mùa, thế kỷ và buổi trong ngày: **in July**, **in nineteen ninety**, **in the summer**, **in the morning**, **in the twentieth century**. **in** còn dùng với một khoảng thời gian tính từ bây giờ: **in two days** nghĩa là "sau hai ngày nữa".\n\nChú ý: **at night** nhưng **in the morning**, **in the afternoon**, **in the evening**. Người Mỹ nói **on the weekend**; **at the weekend** là cách nói của tiếng Anh Anh.',
      table: {
        columns: ['Giới từ', 'Dùng với', 'Ví dụ'],
        rows: [
          ['at', 'giờ, điểm thời gian', "at six o'clock, at noon, at night"],
          ['on', 'thứ, ngày tháng, buổi của một ngày', 'on Monday, on May fifth, on Monday morning'],
          ['in', 'tháng, năm, mùa, buổi trong ngày', 'in July, in nineteen ninety, in the summer, in the morning'],
          ['in', 'khoảng thời gian tính từ bây giờ', 'in two days'],
        ],
      },
      examples: [
        { en: 'We have lunch at noon.', vi: 'Chúng tôi ăn trưa lúc giữa trưa.', note: 'at + một điểm thời gian.' },
        { en: 'The film starts on Friday.', vi: 'Bộ phim bắt đầu vào thứ Sáu.' },
        { en: 'She works in the morning.', vi: 'Cô ấy làm việc vào buổi sáng.', note: 'in the morning, nhưng at night.' },
      ],
    },
    {
      heading: 'Không dùng giới từ với next, last, this, every, tomorrow, yesterday',
      text: 'Trước **next**, **last**, **this**, **every**, **tomorrow** và **yesterday** ta **không dùng** at, on hay in: **next week**, **last year**, **this morning**, **every day**, **tomorrow**, **yesterday**.\n\nVì vậy không nói _on next week_ hay _in yesterday_. Riêng **this morning** đã có "this", nên không thêm **in** phía trước.',
      examples: [
        { en: 'We are going to the beach next week.', vi: 'Tuần sau chúng tôi sẽ đi biển.', note: 'Không có "on" trước "next week".' },
        { en: 'I saw her yesterday.', vi: 'Hôm qua tôi đã gặp cô ấy.' },
        { en: 'She calls her mother every day.', vi: 'Cô ấy gọi cho mẹ mỗi ngày.' },
      ],
    },
    {
      heading: 'at, on, in: nơi chốn',
      text: '**at** dùng với một điểm hoặc nơi mà việc gì đó xảy ra: **at the bus stop**, **at school**, **at work**, **at home**, **at the door**, **at a party**. Ta nghĩ đến hoạt động hơn là tòa nhà.\n\n**on** dùng với bề mặt, đường nét, tầng, tên phố (tiếng Anh Mỹ) và phương tiện mà ta có thể đứng bên trong: **on the table**, **on the wall**, **on the second floor**, **on Main Street**, **on the bus**, **on a plane**.\n\n**in** dùng với không gian kín hoặc một vùng: **in the box**, **in the room**, **in the car**, **in Hanoi**, **in Vietnam**.',
      table: {
        columns: ['Giới từ', 'Dùng với', 'Ví dụ'],
        rows: [
          ['at', 'một điểm, nơi việc gì xảy ra', 'at the bus stop, at work, at home'],
          ['on', 'bề mặt, tầng, phố, phương tiện đứng được', 'on the table, on the second floor, on the bus'],
          ['in', 'không gian kín, một vùng', 'in the box, in the car, in Hanoi'],
        ],
      },
      examples: [
        { en: 'I am waiting for Anna at the bus stop.', vi: 'Tôi đang đợi Anna ở trạm xe buýt.', note: 'at + một điểm.' },
        { en: 'The library is on the second floor.', vi: 'Thư viện ở tầng hai.' },
        { en: 'My parents live in Hanoi.', vi: 'Bố mẹ tôi sống ở Hà Nội.', note: 'in + thành phố.' },
      ],
    },
    {
      heading: 'in the car, on the bus; arrive in, arrive at',
      text: 'Xe hơi và taxi nhỏ, ta ngồi bên trong và không đứng được: **in the car**, **in a taxi**. Xe buýt, tàu và máy bay thì ta có thể đi lại bên trong: **on the bus**, **on the train**, **on a plane**. Khi nói đi bằng phương tiện gì, người ta cũng hay dùng **by** và bỏ **the**: **by bus**, **by car**, **by train**.\n\n**arrive in** dùng với thành phố và quốc gia: **arrive in Hanoi**, **arrive in Vietnam**. **arrive at** dùng với một địa điểm cụ thể: **arrive at the airport**, **arrive at school**. Không bao giờ nói _arrive to_.\n\nGiới từ chuyển động (**to**, **into**, **onto**) và **by / until / for / since / during** thuộc bài khác; ở đây ta chỉ xét thời gian và nơi chốn.',
      examples: [
        { en: 'The children are in the car.', vi: 'Bọn trẻ đang ở trong xe hơi.', note: 'in the car, nhưng on the bus.' },
        { en: 'We go to school on the bus.', vi: 'Chúng tôi đi học bằng xe buýt.' },
        { en: 'They arrive in Hanoi tomorrow.', vi: 'Ngày mai họ đến Hà Nội.', note: 'arrive in + thành phố.' },
      ],
    },
  ],
  examples: [
    { en: "I get up at six o'clock every morning.", vi: 'Tôi thức dậy lúc sáu giờ mỗi sáng.', note: 'at + giờ.' },
    { en: 'My birthday is on May fifth.', vi: 'Sinh nhật tôi vào ngày năm tháng Năm.', note: 'on + ngày tháng.' },
    {
      en: 'We often go to the park on the weekend.',
      vi: 'Chúng tôi thường đi công viên vào cuối tuần.',
      note: 'Tiếng Anh Mỹ dùng "on the weekend".',
    },
    { en: 'It is usually hot in July.', vi: 'Tháng Bảy thường nóng.', note: 'in + tháng.' },
    { en: 'She reads in the morning.', vi: 'Cô ấy đọc sách vào buổi sáng.', note: 'in + buổi trong ngày, nhưng at night.' },
    { en: 'I will see you in two days.', vi: 'Hai ngày nữa tôi sẽ gặp bạn.', note: 'in + khoảng thời gian tính từ bây giờ.' },
    { en: 'We are going to the beach next week.', vi: 'Tuần sau chúng tôi sẽ đi biển.', note: 'Không dùng giới từ trước "next week".' },
    { en: 'Tom is at work now.', vi: 'Tom đang ở chỗ làm.', note: 'at + nơi việc gì xảy ra.' },
    { en: 'Your keys are on the table.', vi: 'Chìa khóa của bạn ở trên bàn.', note: 'on + bề mặt.' },
    { en: 'Mary is in the car.', vi: 'Mary đang ở trong xe hơi.', note: 'in the car, nhưng on the bus.' },
  ],
  mistakes: [
    {
      wrong: 'I have a meeting in Monday.',
      right: 'I have a meeting on Monday.',
      why: 'on + thứ; "in" chỉ dùng cho tháng, năm, mùa hoặc buổi trong ngày.',
    },
    {
      wrong: 'We are going to the beach on next week.',
      right: 'We are going to the beach next week.',
      why: 'Không dùng giới từ trước "next", "last", "this", "every".',
    },
    {
      wrong: 'She works at the morning.',
      right: 'She works in the morning.',
      why: 'Buổi trong ngày dùng "in the morning", nhưng "at night".',
    },
    {
      wrong: 'The keys are in the table.',
      right: 'The keys are on the table.',
      why: '"on" + bề mặt; "in" là ở bên trong.',
    },
    {
      wrong: 'They arrive to Hanoi today.',
      right: 'They arrive in Hanoi today.',
      why: '"arrive in" + thành phố, quốc gia; không nói "arrive to".',
    },
    {
      wrong: 'He goes to work on the car.',
      right: 'He goes to work in the car.',
      why: 'Xe hơi nhỏ dùng "in the car"; "on the bus" vì xe buýt đứng được.',
    },
  ],
  exercises: [
    {
      id: 'choose-preposition',
      title: 'Choose the right preposition',
      instruction: 'Chọn giới từ đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: "I get up ___ six o'clock.",
          options: ['at', 'on', 'in'],
          answer: 0,
          explain: 'at + giờ.',
        },
        {
          text: 'My birthday is ___ May fifth.',
          options: ['at', 'on', 'in'],
          answer: 1,
          explain: 'on + ngày tháng.',
        },
        {
          text: 'It is very hot ___ July.',
          options: ['at', 'on', 'in'],
          answer: 2,
          explain: 'in + tháng.',
        },
        {
          text: 'We often go to the beach ___ the weekend.',
          options: ['at', 'on', 'in'],
          answer: 1,
          explain: 'Tiếng Anh Mỹ dùng "on the weekend".',
        },
        {
          text: 'Your phone is ___ the table.',
          options: ['at', 'on', 'in'],
          answer: 1,
          explain: '"on" + bề mặt.',
        },
        {
          text: 'Mary is waiting ___ the bus stop.',
          options: ['at', 'on', 'in'],
          answer: 0,
          explain: '"at" + một điểm.',
        },
        {
          text: 'My parents live ___ Vietnam.',
          options: ['at', 'on', 'in'],
          answer: 2,
          explain: '"in" + quốc gia.',
        },
        {
          text: 'We go to school ___ the bus.',
          options: ['at', 'on', 'in'],
          answer: 1,
          explain: '"on" + phương tiện đi lại mà ta có thể đứng.',
        },
      ],
    },
    {
      id: 'fill-the-gap',
      title: 'Fill in the gap',
      instruction: 'Điền at, on hoặc in vào chỗ trống.',
      kind: 'gap',
      items: [
        { text: 'We have lunch [at] noon.', explain: 'at + một điểm thời gian.' },
        { text: 'The film starts [on] Friday.', explain: 'on + thứ.' },
        { text: 'She was born [in] July.', explain: 'in + tháng.' },
        { text: 'I will be back [in] two days.', explain: 'in + khoảng thời gian tính từ bây giờ.' },
        { text: 'Tom is [at] work now.', explain: '"at work": at + nơi việc gì xảy ra.' },
        { text: 'Her office is [on] the second floor.', explain: 'on + tầng.' },
        { text: 'The children are [in] the car.', explain: '"in the car": không gian kín.' },
        { text: 'They arrive [in] Hanoi tomorrow.', explain: 'arrive in + thành phố.' },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có một lỗi về giới từ. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        { wrong: "I get up in six o'clock.", answers: ["I get up at six o'clock."], explain: 'at + giờ.' },
        {
          wrong: 'We are going to the beach on next week.',
          answers: ['We are going to the beach next week.', 'Next week we are going to the beach.'],
          explain: 'Không dùng giới từ trước "next week".',
        },
        {
          wrong: 'She drinks coffee at the morning.',
          answers: ['She drinks coffee in the morning.', 'In the morning she drinks coffee.'],
          explain: 'Buổi trong ngày dùng "in the morning".',
        },
        { wrong: 'The keys are in the table.', answers: ['The keys are on the table.'], explain: '"on" + bề mặt.' },
        {
          wrong: 'They arrive to Hanoi today.',
          answers: ['They arrive in Hanoi today.', 'Today they arrive in Hanoi.'],
          explain: '"arrive in" + thành phố; không nói "arrive to".',
        },
        {
          wrong: 'He goes to work on the car.',
          answers: ['He goes to work in the car.'],
          explain: 'Xe hơi nhỏ dùng "in the car".',
        },
      ],
    },
    {
      id: 'replace-phrase',
      title: 'Replace the phrase',
      instruction: 'Viết lại câu theo hướng dẫn.',
      kind: 'transform',
      items: [
        {
          text: 'We have lunch at noon.',
          cue: 'thay "at noon" bằng "the weekend"',
          answers: ['We have lunch on the weekend.', 'On the weekend we have lunch.'],
          explain: 'on the weekend (tiếng Anh Mỹ).',
        },
        {
          text: 'She works in the morning.',
          cue: 'thay "in the morning" bằng "night"',
          answers: ['She works at night.', 'At night she works.'],
          explain: '"at night", không dùng "in night".',
        },
        {
          text: 'The keys are on the table.',
          cue: 'thay "on the table" bằng "the box"',
          answers: ['The keys are in the box.'],
          explain: '"in" + không gian kín.',
        },
        {
          text: 'They arrive in Hanoi today.',
          cue: 'thay "in Hanoi" bằng "the airport"',
          answers: ['They arrive at the airport today.', 'Today they arrive at the airport.'],
          explain: '"arrive at" + một địa điểm cụ thể.',
        },
        {
          text: 'We go to school on the bus.',
          cue: 'thay "on the bus" bằng "the car"',
          answers: ['We go to school in the car.'],
          explain: '"in the car", nhưng "on the bus".',
        },
        {
          text: 'We are going to the beach on Sunday.',
          cue: 'thay "on Sunday" bằng "next week"',
          answers: ['We are going to the beach next week.', 'Next week we are going to the beach.'],
          explain: 'Không dùng giới từ trước "next week".',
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
          id: 'my-week',
          task: 'Viết 2–3 câu về một tuần của bạn. Dùng ít nhất ba cụm giới từ chỉ thời gian với at, on hoặc in, và một cụm không có giới từ (next, last, this, every).',
          target: 'prepositions of time: at, on, in',
          model:
            "I get up at six o'clock every day. On Monday I have English class in the evening. Next week my family is going to the beach on the weekend.",
        },
        {
          id: 'my-room',
          task: 'Tả phòng của bạn hoặc đường đến trường trong 2–3 câu. Dùng at, on, in chỉ nơi chốn, và ít nhất một lần dùng "in the car" hoặc "on the bus".',
          target: 'prepositions of place: at, on, in',
          model:
            'My apartment is on the second floor. My books are on the table and my shoes are in the box. I go to school on the bus every morning.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — At, on and in (time)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/at-on-and-in-time',
    },
    {
      label: 'Cambridge Dictionary — At, on and in (place)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/at-on-and-in-place',
    },
  ],
  ipa,
}
