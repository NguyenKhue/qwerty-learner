import type { GrammarTopic } from '../types'
import { ipa } from './too-enough-so-such.ipa'

export const tooEnoughSoSuch: GrammarTopic = {
  id: 'too-enough-so-such',
  summary: 'too nghĩa là quá mức và thường gây vấn đề; enough nghĩa là đủ; so + tính từ/trạng từ và such + cụm danh từ dùng để nhấn mạnh.',
  theory: [
    {
      heading: 'too + tính từ / trạng từ: quá mức, thường gây vấn đề',
      text: "**Too** đứng trước **tính từ (adjective)** hoặc **trạng từ (adverb)**, nghĩa là _quá mức_ — nhiều hơn mức tốt hoặc mức có thể. Cấu trúc thường gặp là **too + adjective/adverb + to + verb**: **This coffee is too hot to drink.** / **You're driving too fast.**\n\nKhi nói rõ ai không làm được, đặt **for + người** trước **to + verb**: **too + adjective + for + person + to + verb** — **This exercise is too difficult for me to understand.** Không nói _too difficult to me understand_ hay _too hot for drink_.\n\n**Too** luôn hàm ý một vấn đề hoặc một giới hạn, nên không dùng nó như một cách khen mạnh. Khen thì dùng **very** (mục sau).",
      table: {
        columns: ['Thể', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'too + adjective/adverb (+ for + person) + to + verb', 'The coffee is too hot to drink.'],
          ['Phủ định', 'not + too + adjective/adverb', "The box isn't too heavy for me to lift."],
          ['Câu hỏi', 'Is/Are + subject + too + adjective/adverb?', 'Is this coffee too hot for you?'],
        ],
      },
      examples: [
        { en: 'This coffee is too hot to drink.', vi: 'Ly cà phê này quá nóng để uống.' },
        { en: "You're driving too fast.", vi: 'Bạn đang lái xe quá nhanh.', note: '"Too" đứng trước trạng từ "fast".' },
        {
          en: 'This exercise is too difficult for me to understand.',
          vi: 'Bài tập này quá khó để tôi hiểu.',
          note: '"For me" đứng trước "to understand".',
        },
      ],
    },
    {
      heading: 'too much + danh từ không đếm được, too many + danh từ số nhiều',
      text: '**Too much** đi với **danh từ không đếm được (uncountable)**: **too much sugar**, **too much noise**, **too much time**. **Too many** đi với **danh từ đếm được số nhiều (plural)**: **too many people**, **too many cars**, **too many mistakes**.\n\nCả hai đều nghĩa _quá nhiều_, hàm ý nhiều hơn mức tốt hoặc mức cần. Khi danh từ đã rõ, **too much** và **too many** có thể đứng một mình: **You eat too much.** / **You bought too many.**\n\nĐừng lẫn với **very much** (rất nhiều, dùng để nhấn mạnh mức độ, không có nghĩa _quá_): **I like this song very much.**',
      table: {
        columns: ['Cụm', 'Loại danh từ', 'Ví dụ'],
        rows: [
          ['too much', 'không đếm được: sugar, noise, time', 'There is too much sugar in my coffee.'],
          ['too many', 'đếm được số nhiều: people, cars, mistakes', 'There are too many people in this room.'],
          ['very much', 'không đi với danh từ; nhấn mạnh mức độ', 'I like this song very much.'],
        ],
      },
      examples: [
        { en: 'There is too much sugar in my coffee.', vi: 'Có quá nhiều đường trong cà phê của tôi.' },
        { en: 'There are too many people in this room.', vi: 'Có quá nhiều người trong phòng này.' },
        { en: 'You eat too much.', vi: 'Bạn ăn quá nhiều.', note: 'Danh từ đã rõ nên "too much" đứng một mình.' },
      ],
    },
    {
      heading: 'too và very: quá mức hay rất nhiều',
      text: "**Very** nghĩa là _rất_, chỉ mức độ cao và không có vấn đề: **It's very cold today.** (Hôm nay trời rất lạnh.) **Too** nghĩa là _quá_, vượt mức tốt hoặc mức có thể: **It's too cold to go out.** (Trời quá lạnh để ra ngoài.)\n\nVì vậy khi khen, dùng **very**, không dùng **too**: **The view is very beautiful.** (không nói _The view is too beautiful_ với nghĩa khen). **Too beautiful** chỉ đúng khi có một giới hạn thật: **It's too beautiful to describe.**\n\nNgười Việt hay dùng **too** như một từ nhấn mạnh trung tính. Hãy tự hỏi: câu này có ý _quá đến mức có vấn đề_ không? Nếu không, dùng **very**.",
      table: {
        columns: ['Từ', 'Nghĩa', 'Sắc thái', 'Ví dụ'],
        rows: [
          ['very', 'rất', 'mức độ cao, không có vấn đề', "It's very cold today."],
          ['too', 'quá', 'vượt mức, thường gây vấn đề', "It's too cold to go out."],
        ],
      },
      examples: [
        { en: "It's very cold today.", vi: 'Hôm nay trời rất lạnh.' },
        { en: "It's too cold to go out.", vi: 'Trời quá lạnh để ra ngoài.', note: '"Too ... to" nghĩa là quá đến mức không thể.' },
        { en: 'The view is very beautiful.', vi: 'Phong cảnh rất đẹp.', note: 'Khen thì dùng "very", không dùng "too".' },
      ],
    },
    {
      heading: 'enough: đủ',
      text: "**Enough** nghĩa là _đủ_. Vị trí của nó tùy từ loại:\n\n- **Tính từ / trạng từ + enough**: **old enough**, **big enough**, **fast enough**. Không nói _enough old_.\n- **Enough + danh từ**: **enough chairs**, **enough time**, **enough money**.\n\nCấu trúc với **to + verb**: **adjective + enough + to + verb** — **He's old enough to drive.** / **enough + noun + to + verb** — **We have enough money to buy a car.**\n\n**Not + adjective + enough** là mặt trái của **too + adjective**: **The bag isn't big enough.** = **The bag is too small.**\n\n**Enough** cũng có thể đứng một mình (**I've had enough**), nhưng bài này không đi sâu.",
      table: {
        columns: ['Dạng', 'Công thức', 'Ví dụ'],
        rows: [
          ['Tính từ + enough', 'adjective + enough', 'He is old enough.'],
          ['Enough + danh từ', 'enough + noun', 'We have enough chairs.'],
          ['Phủ định', 'not + adjective + enough', "The bag isn't big enough."],
          ['Với to + verb', 'adjective + enough + to + verb', "He's old enough to drive."],
        ],
      },
      examples: [
        { en: "He's old enough to drive.", vi: 'Anh ấy đủ tuổi để lái xe.', note: 'Tính từ "old" đứng trước "enough".' },
        {
          en: "We don't have enough chairs for everyone.",
          vi: 'Chúng tôi không có đủ ghế cho mọi người.',
          note: '"Enough" đứng trước danh từ "chairs".',
        },
        { en: "The bag isn't big enough.", vi: 'Cái túi không đủ to.', note: '"Not ... enough" là mặt trái của "too small".' },
      ],
    },
    {
      heading: 'so + tính từ / trạng từ và such + cụm danh từ',
      text: '**So** và **such** dùng để nhấn mạnh. Chọn từ nào là tùy từ đứng sau:\n\n- **so + tính từ / trạng từ**: **It was so cold.** / **He ran so fast.**\n- **such + (a/an) + (tính từ) + danh từ**: **It was such a cold day.** / **They are such nice people.** / **It was such cold weather.**\n\nCó **a/an** khi danh từ đếm được số ít: **such a nice day**. Không có **a/an** với danh từ số nhiều hoặc không đếm được: **such nice people**, **such cold weather**. Không nói _so a nice day_ hay _such cold_ (thiếu danh từ).\n\nCó thể thêm mệnh đề kết quả với **that**: **It was so cold that we stayed home.** / **It was such a good movie that I watched it twice.**',
      table: {
        columns: ['Cấu trúc', 'Ví dụ'],
        rows: [
          ['so + tính từ', 'It was so cold.'],
          ['so + trạng từ', 'He ran so fast.'],
          ['such + a/an + (tính từ) + danh từ số ít', 'It was such a cold day.'],
          ['such + (tính từ) + danh từ số nhiều / không đếm được', 'They are such nice people.'],
        ],
      },
      examples: [
        { en: 'It was so cold that we stayed home.', vi: 'Trời lạnh đến nỗi chúng tôi ở nhà.' },
        {
          en: 'It was such a good movie that I watched it twice.',
          vi: 'Đó là một bộ phim hay đến nỗi tôi xem hai lần.',
        },
        {
          en: 'They are such nice people.',
          vi: 'Họ thật là những người tốt.',
          note: 'Số nhiều nên không có "a" sau "such".',
        },
      ],
    },
  ],
  examples: [
    { en: 'This coffee is too hot to drink.', vi: 'Ly cà phê này quá nóng để uống.' },
    { en: "You're driving too fast.", vi: 'Bạn đang lái xe quá nhanh.', note: '"Too" đứng trước trạng từ "fast".' },
    { en: 'There is too much sugar in this cake.', vi: 'Có quá nhiều đường trong chiếc bánh này.' },
    { en: 'There are too many people on the bus.', vi: 'Có quá nhiều người trên xe buýt.' },
    { en: "He's old enough to drive.", vi: 'Anh ấy đủ tuổi để lái xe.', note: 'Tính từ + enough: old enough.' },
    {
      en: "We don't have enough chairs for everyone.",
      vi: 'Chúng tôi không có đủ ghế cho mọi người.',
      note: '"Enough" đứng trước danh từ "chairs".',
    },
    {
      en: "The bag isn't big enough for all my books.",
      vi: 'Cái túi không đủ to cho tất cả sách của tôi.',
      note: '"Not ... enough" = "too small".',
    },
    { en: 'It was so cold that we stayed home.', vi: 'Trời lạnh đến nỗi chúng tôi ở nhà.' },
    {
      en: 'It was such a good movie that I watched it twice.',
      vi: 'Đó là một bộ phim hay đến nỗi tôi xem hai lần.',
      note: 'such a + tính từ + danh từ + that.',
    },
    {
      en: 'They are such nice people.',
      vi: 'Họ thật là những người tốt.',
      note: 'such + tính từ + danh từ số nhiều, không có "a".',
    },
  ],
  mistakes: [
    {
      wrong: 'She is enough old to drive.',
      right: 'She is old enough to drive.',
      why: '"Enough" đứng sau tính từ, không đứng trước: old enough. Cũng không nói old enough for drive; phải là old enough to drive.',
    },
    {
      wrong: 'There are too much people here.',
      right: 'There are too many people here.',
      why: '"People" là danh từ đếm được số nhiều nên dùng "too many", không dùng "too much".',
    },
    {
      wrong: "It's too beautiful.",
      right: "It's very beautiful.",
      why: 'Khen thì dùng "very" (rất). "Too" nghĩa là quá mức, gây vấn đề, nên không dùng để khen.',
    },
    {
      wrong: 'It was so a nice day.',
      right: 'It was such a nice day.',
      why: 'Trước cụm danh từ "a nice day" dùng "such", không dùng "so a".',
    },
    {
      wrong: 'It was such cold.',
      right: 'It was so cold.',
      why: '"Such" phải đi với danh từ; trước tính từ đứng một mình dùng "so".',
    },
    {
      wrong: 'This soup is too hot for drink.',
      right: 'This soup is too hot to drink.',
      why: 'Sau "too + tính từ" dùng "to + động từ", không dùng "for + động từ". "For" chỉ đi với người: too hot for me to drink.',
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
          text: 'This coffee is ___ to drink.',
          options: ['too hot', 'too much hot', 'hot too'],
          answer: 0,
          explain: 'too + tính từ + to + động từ: too hot to drink.',
        },
        {
          text: 'There are ___ people in this room.',
          options: ['too much', 'too many', 'too'],
          answer: 1,
          explain: '"People" là danh từ số nhiều nên dùng "too many".',
        },
        {
          text: 'She is ___ to drive.',
          options: ['enough old', 'old enough', 'old enough for'],
          answer: 1,
          explain: 'Tính từ + enough: old enough; sau đó là to + động từ.',
        },
        {
          text: 'It was ___ that we stayed home.',
          options: ['so cold', 'such cold', 'too cold'],
          answer: 0,
          explain: 'so + tính từ; "such" cần danh từ, "too ... that" không đúng.',
        },
        {
          text: "We don't have ___ chairs for everyone.",
          options: ['enough', 'enough of', 'too'],
          answer: 0,
          explain: '"Enough" đứng trước danh từ: enough chairs.',
        },
        {
          text: "The bag isn't ___ for all my books.",
          options: ['big enough', 'enough big', 'bigger enough'],
          answer: 0,
          explain: 'Tính từ + enough: big enough.',
        },
        {
          text: 'This exercise is ___ for me to understand.',
          options: ['too difficult', 'too much difficult', 'difficult too'],
          answer: 0,
          explain: 'too + tính từ + for + người + to + động từ.',
        },
        {
          text: 'I love this view. It is ___.',
          options: ['too beautiful', 'very beautiful', 'enough beautiful'],
          answer: 1,
          explain: 'Khen thì dùng "very"; "too" nghĩa là quá mức, thường gây vấn đề.',
        },
      ],
    },
    {
      id: 'fill-the-gap',
      title: 'Fill in the gap',
      instruction: 'Gõ từ còn thiếu vào chỗ trống.',
      kind: 'gap',
      items: [
        {
          text: 'This tea is [too] hot to drink.',
          explain: 'too + tính từ + to + động từ.',
        },
        {
          text: "She isn't old [enough] to drive a car.",
          explain: 'Tính từ + enough: old enough.',
        },
        {
          text: "He doesn't run fast [enough] to win the race.",
          explain: 'Trạng từ + enough: fast enough.',
        },
        {
          text: 'He was [so] tired that he went to bed early.',
          explain: 'so + tính từ + that + mệnh đề kết quả.',
        },
        {
          text: 'It was [such a] good movie that I watched it twice.',
          explain: 'such a + tính từ + danh từ số ít + that.',
        },
        {
          text: 'They are [such] nice people.',
          explain: 'such + tính từ + danh từ số nhiều, không có "a".',
        },
        {
          text: 'There are [too many] people on the bus.',
          cue: '(quá nhiều)',
          explain: '"People" là danh từ số nhiều nên dùng "too many".',
        },
        {
          text: 'There is [too much] sugar in this cake.',
          cue: '(quá nhiều)',
          explain: '"Sugar" không đếm được nên dùng "too much".',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về too, enough, so hoặc such. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'She is enough old to drive.',
          answers: ['She is old enough to drive.'],
          explain: 'Tính từ + enough: old enough, không phải enough old.',
        },
        {
          wrong: 'There are too much people in the park.',
          answers: ['There are too many people in the park.'],
          explain: '"People" là danh từ số nhiều nên dùng "too many".',
        },
        {
          wrong: 'It was so a nice day.',
          answers: ['It was such a nice day.'],
          explain: 'Trước cụm danh từ "a nice day" dùng "such", không dùng "so a".',
        },
        {
          wrong: "We don't have chairs enough for everyone.",
          answers: ["We don't have enough chairs for everyone.", 'We do not have enough chairs for everyone.'],
          explain: '"Enough" đứng trước danh từ "chairs".',
        },
        {
          wrong: 'This exercise is too difficult for me understand.',
          answers: ['This exercise is too difficult for me to understand.'],
          explain: 'Sau "for me" phải là "to + động từ": to understand.',
        },
        {
          wrong: 'They are so nice people.',
          answers: ['They are such nice people.'],
          explain: 'Trước cụm danh từ "nice people" dùng "such", không dùng "so".',
        },
      ],
    },
    {
      id: 'rewrite',
      title: 'Rewrite the sentence',
      instruction: 'Viết lại câu theo từ gợi ý, giữ nghĩa phù hợp.',
      kind: 'transform',
      items: [
        {
          text: "The coffee is too hot. I can't drink it.",
          cue: 'nối thành một câu với too ... to',
          answers: ['The coffee is too hot to drink.', 'The coffee is too hot for me to drink.'],
          explain: 'too + tính từ + (for + người) + to + động từ.',
        },
        {
          text: 'He is old. He can drive.',
          cue: 'enough ... to',
          answers: ['He is old enough to drive.'],
          explain: 'Tính từ + enough + to + động từ.',
        },
        {
          text: 'The bag is too small.',
          cue: 'not ... big enough',
          answers: ["The bag isn't big enough.", 'The bag is not big enough.'],
          explain: 'not + tính từ trái nghĩa + enough = too + tính từ.',
        },
        {
          text: 'It was very cold. We stayed home.',
          cue: 'so ... that',
          answers: ['It was so cold that we stayed home.', 'It was so cold that we stayed at home.'],
          explain: 'so + tính từ + that + mệnh đề kết quả.',
        },
        {
          text: 'It was a very good movie. I watched it twice.',
          cue: 'such ... that',
          answers: ['It was such a good movie that I watched it twice.'],
          explain: 'such a + tính từ + danh từ số ít + that.',
        },
        {
          text: 'She drinks a lot of coffee.',
          cue: 'too much',
          answers: ['She drinks too much coffee.'],
          explain: 'too much + danh từ không đếm được.',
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
          id: 'problems-today',
          task: 'Viết ba đến bốn câu về một ngày có vài chuyện không suôn sẻ. Dùng ít nhất một câu với too + tính từ/trạng từ, một câu với too much hoặc too many, và một câu với enough.',
          target: 'too, too much/many, enough',
          model:
            "I didn't have enough time for breakfast this morning. The coffee was too hot to drink, and there were too many people on the bus. I was tired, but I got to work on time.",
        },
        {
          id: 'my-opinion',
          task: 'Viết ba đến bốn câu nhận xét về một bộ phim, một chuyến đi hoặc một món ăn. Dùng so + tính từ và such (a/an) + cụm danh từ, rồi thêm một câu với very để khen.',
          target: 'so + adjective, such + noun phrase, very',
          model:
            'The movie was so good that I watched it twice. It was such a nice story, and the actors were very good. I liked it very much.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Too',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/too',
    },
    {
      label: 'Cambridge Dictionary — Enough',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/enough',
    },
    {
      label: 'Cambridge Dictionary — Such or so?',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/such-or-so',
    },
  ],
  ipa,
}
