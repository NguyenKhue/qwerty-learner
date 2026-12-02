import type { GrammarTopic } from '../types'
import { ipa } from './comparatives-superlatives.ipa'

export const comparativesSuperlatives: GrammarTopic = {
  id: 'comparatives-superlatives',
  summary: 'So sánh hơn dùng -er hoặc more + than; so sánh nhất dùng the -est hoặc the most; so sánh bằng dùng as … as.',
  theory: [
    {
      heading: 'So sánh hơn với tính từ ngắn: -er + than',
      text: 'Tính từ ngắn (short adjective) thường có **một âm tiết**. So sánh hơn (comparative) của chúng đi theo công thức **tính từ + -er + than**: _cao hơn_ → **taller than**, _nhanh hơn_ → **faster than**.\n\nQuy tắc viết:\n\n- Thêm **-er** bình thường: **tall → taller**, **fast → faster**.\n- Tính từ **một âm tiết** tận cùng bằng **một nguyên âm + một phụ âm** (trừ **w, x, y**: **slow → slower**): gấp đôi phụ âm cuối rồi thêm **-er**: **big → bigger**, **hot → hotter**, **thin → thinner**.\n- Tính từ tận cùng bằng **-e**: chỉ thêm **-r**: **nice → nicer**, **large → larger**.\n- Tính từ tận cùng bằng **phụ âm + y**: đổi **y → i** rồi thêm **-er**: **easy → easier**, **happy → happier**, **busy → busier**.\n\nTính từ **hai âm tiết kết thúc bằng -y** cũng theo nhóm này (**happy → happier**, **busy → busier**), không dùng _more_.\n\nTiếng Việt chỉ thêm _hơn_ sau tính từ (_cao hơn_) mà không đổi dạng tính từ, nên người Việt hay quên đổi đuôi.',
      table: {
        columns: ['Tính từ', 'So sánh hơn', 'Ví dụ'],
        rows: [
          ['tall', 'taller', 'My brother is taller than me.'],
          ['big', 'bigger', 'This box is bigger than that one.'],
          ['nice', 'nicer', 'Your bag is nicer than mine.'],
          ['easy', 'easier', 'This test is easier than the last one.'],
          ['happy', 'happier', 'She looks happier than before.'],
        ],
      },
      examples: [
        { en: 'My brother is taller than me.', vi: 'Anh trai tôi cao hơn tôi.' },
        { en: 'This box is bigger than that one.', vi: 'Cái hộp này to hơn cái hộp kia.', note: 'big → bigger: gấp đôi phụ âm cuối.' },
        { en: 'This test is easier than the last one.', vi: 'Bài kiểm tra này dễ hơn bài trước.', note: 'easy → easier: y đổi thành i.' },
      ],
    },
    {
      heading: 'So sánh hơn với tính từ dài: more + tính từ',
      text: 'Tính từ **dài** (hai âm tiết không kết thúc bằng -y, hoặc ba âm tiết trở lên) không thêm -er. Ta đặt **more** trước tính từ: **more + tính từ + than**. _đắt hơn_ → **more expensive than**, _thú vị hơn_ → **more interesting than**.\n\nKhông dùng **more** với tính từ ngắn: _more cheap_ sai, phải là **cheaper**. Ngược lại, không thêm -er vào tính từ dài: _expensiver_ sai.\n\n**Less** và **the least** (ít hơn, ít nhất) đi với tính từ theo cùng kiểu; cấu trúc **the … the …** sẽ học ở bài sau.',
      table: {
        columns: ['Tính từ', 'So sánh hơn', 'Ví dụ'],
        rows: [
          ['expensive', 'more expensive', 'This phone is more expensive than mine.'],
          ['interesting', 'more interesting', 'This book is more interesting than that one.'],
          ['beautiful', 'more beautiful', 'Her garden is more beautiful than ours.'],
          ['difficult', 'more difficult', 'This question is more difficult than the last one.'],
        ],
      },
      examples: [
        { en: 'This phone is more expensive than mine.', vi: 'Chiếc điện thoại này đắt hơn của tôi.' },
        { en: 'This book is more interesting than that one.', vi: 'Cuốn sách này thú vị hơn cuốn kia.' },
        {
          en: 'Her garden is more beautiful than ours.',
          vi: 'Vườn của cô ấy đẹp hơn vườn của chúng tôi.',
          note: '"Beautiful" có ba âm tiết nên dùng "more".',
        },
      ],
    },
    {
      heading: 'So sánh nhất: the + -est / the most',
      text: 'So sánh nhất (superlative) nói một thứ **hơn tất cả** trong một nhóm. Công thức: **the + tính từ + -est** với tính từ ngắn, **the + most + tính từ** với tính từ dài. Luôn có **the** phía trước: **the tallest**, **the most expensive**.\n\nSau so sánh nhất, dùng **in** với nơi chốn hoặc nhóm (**the tallest building in the city**, **the best student in the class**) và **of** với một khoảng thời gian hoặc một nhóm cụ thể (**the best day of my life**, **the most expensive of the three**). Không dùng **than** sau so sánh nhất.\n\nMột số tính từ bất quy tắc (irregular): **good → better → the best**, **bad → worse → the worst**, **far → farther → the farthest**. Tiếng Anh Mỹ dùng **farther / farthest** khi nói về khoảng cách; **further / furthest** cũng có, thường mang nghĩa bóng.',
      table: {
        columns: ['Tính từ', 'So sánh hơn', 'So sánh nhất', 'Ví dụ'],
        rows: [
          ['tall', 'taller', 'the tallest', 'Anna is the tallest girl in her class.'],
          ['big', 'bigger', 'the biggest', 'This is the biggest room in the house.'],
          ['easy', 'easier', 'the easiest', 'This is the easiest question in the test.'],
          ['expensive', 'more expensive', 'the most expensive', 'This is the most expensive phone in the store.'],
          ['good', 'better', 'the best', 'Today is the best day of my life.'],
          ['bad', 'worse', 'the worst', 'That was the worst movie of the year.'],
          ['far', 'farther', 'the farthest', 'My house is the farthest from school.'],
        ],
      },
      examples: [
        { en: 'Anna is the tallest girl in her class.', vi: 'Anna là cô gái cao nhất trong lớp.' },
        { en: 'This is the most expensive phone in the store.', vi: 'Đây là chiếc điện thoại đắt nhất trong cửa hàng.' },
        { en: 'Today is the best day of my life.', vi: 'Hôm nay là ngày tuyệt nhất trong đời tôi.', note: 'Bất quy tắc: good → the best.' },
      ],
    },
    {
      heading: 'So sánh bằng: as … as và not as … as',
      text: "Khi hai thứ **ngang nhau**, dùng **as + tính từ + as**: **She is as tall as her brother.** Khi **không ngang nhau**, dùng **not as + tính từ + as**: **This phone isn't as expensive as that one.**\n\nSau cụm này luôn là **as**, không phải _than_: _as tall than_ là sai. **Not so … as** cũng có nhưng ít gặp hơn **not as … as**.",
      examples: [
        { en: 'She is as tall as her brother.', vi: 'Cô ấy cao bằng anh trai mình.' },
        { en: "This phone isn't as expensive as that one.", vi: 'Chiếc điện thoại này không đắt bằng chiếc kia.' },
        { en: 'My car is as fast as yours.', vi: 'Xe của tôi nhanh bằng xe của bạn.' },
      ],
    },
    {
      heading: 'much, a lot, a little trước so sánh hơn; đại từ sau than',
      text: 'Để nói **hơn nhiều**, đặt **much** hoặc **a lot** trước so sánh hơn: **much bigger**, **a lot more interesting**. **A little** nghĩa **hơn một chút**: **a little cheaper**. Không dùng **very** trước so sánh hơn: _very bigger_ sai.\n\nSau **than**, trong lời nói hằng ngày ta dùng **đại từ tân ngữ**: **taller than me**, **older than him**. Văn viết trang trọng có thể dùng **than I am**, **than he is**; cả hai đều đúng, nhưng đừng trộn hai kiểu (_than me am_).',
      examples: [
        { en: 'My new room is much bigger than my old room.', vi: 'Phòng mới của tôi to hơn phòng cũ nhiều.' },
        { en: 'This book is a lot more interesting than that one.', vi: 'Cuốn sách này thú vị hơn cuốn kia nhiều.' },
        { en: 'He is taller than me.', vi: 'Anh ấy cao hơn tôi.', note: 'Trong lời nói, sau "than" dùng "me".' },
      ],
    },
  ],
  examples: [
    { en: 'My brother is taller than me.', vi: 'Anh trai tôi cao hơn tôi.' },
    { en: 'This book is more interesting than that one.', vi: 'Cuốn sách này thú vị hơn cuốn kia.' },
    { en: 'Anna is the tallest girl in her class.', vi: 'Anna là cô gái cao nhất trong lớp.' },
    { en: 'Today is the best day of my life.', vi: 'Hôm nay là ngày tuyệt nhất trong đời tôi.' },
    { en: "This phone isn't as expensive as that one.", vi: 'Chiếc điện thoại này không đắt bằng chiếc kia.' },
    { en: 'She is as tall as her brother.', vi: 'Cô ấy cao bằng anh trai mình.' },
    { en: 'My new room is much bigger than my old room.', vi: 'Phòng mới của tôi to hơn phòng cũ nhiều.' },
    { en: 'This is the most expensive restaurant in the city.', vi: 'Đây là nhà hàng đắt nhất trong thành phố.' },
    { en: 'The weather is worse today than yesterday.', vi: 'Hôm nay thời tiết tệ hơn hôm qua.' },
    { en: 'I can run farther than my brother.', vi: 'Tôi chạy xa hơn anh trai tôi.', note: 'Tiếng Anh Mỹ dùng "farther" cho khoảng cách.' },
  ],
  mistakes: [
    {
      wrong: 'My sister is more taller than me.',
      right: 'My sister is taller than me.',
      why: 'Không dùng "more" và -er cùng lúc (so sánh hơn kép). Tính từ ngắn chỉ thêm -er.',
    },
    {
      wrong: 'This is the most tallest building in the city.',
      right: 'This is the tallest building in the city.',
      why: 'Không dùng "the most" và -est cùng lúc; tính từ ngắn chỉ thêm -est.',
    },
    {
      wrong: 'He is more good at soccer than his brother.',
      right: 'He is better at soccer than his brother.',
      why: '"Good" bất quy tắc: good → better → the best; không có "more good" hay "gooder".',
    },
    {
      wrong: 'She is tallest girl in her class.',
      right: 'She is the tallest girl in her class.',
      why: 'So sánh nhất luôn có "the" phía trước.',
    },
    {
      wrong: 'My bag is as heavy than yours.',
      right: 'My bag is as heavy as yours.',
      why: 'So sánh bằng dùng "as … as", không dùng "than".',
    },
    {
      wrong: 'This shirt is more cheap than that one.',
      right: 'This shirt is cheaper than that one.',
      why: 'Tính từ ngắn dùng -er, không dùng "more".',
    },
  ],
  exercises: [
    {
      id: 'choose-form',
      title: 'Choose the right form',
      instruction: 'Chọn dạng đúng để điền vào chỗ trống hoặc chọn câu tiếng Anh đúng.',
      kind: 'choose',
      items: [
        {
          text: 'My sister is ___ than me.',
          options: ['taller', 'more tall', 'tallest'],
          answer: 0,
          explain: 'Tính từ ngắn "tall" thêm -er; so sánh hơn dùng "than".',
        },
        {
          text: 'This book is ___ than that one.',
          options: ['interesting', 'more interesting', 'most interesting'],
          answer: 1,
          explain: '"Interesting" là tính từ dài nên dùng "more".',
        },
        {
          text: 'Anna is ___ girl in her class.',
          options: ['tallest', 'the tallest', 'the most tall'],
          answer: 1,
          explain: 'So sánh nhất cần "the" và -est với tính từ ngắn.',
        },
        {
          text: 'This is ___ restaurant in the city.',
          options: ['the more expensive', 'most expensive', 'the most expensive'],
          answer: 2,
          explain: 'Tính từ dài: "the most" + tính từ.',
        },
        {
          text: 'My new room is ___ than my old room.',
          options: ['much bigger', 'more bigger', 'much more big'],
          answer: 0,
          explain: '"Much" đứng trước so sánh hơn; không dùng "more" với tính từ ngắn.',
        },
        {
          text: "This phone isn't ___ that one.",
          options: ['as expensive as', 'as expensive than', 'more expensive as'],
          answer: 0,
          explain: 'So sánh bằng: "as + tính từ + as".',
        },
        {
          text: 'Anh ấy cao hơn anh trai mình.',
          options: ['He is the tallest than his brother.', 'He is taller than his brother.', 'He is more tall than his brother.'],
          answer: 1,
          explain: 'So sánh hơn dùng -er + than; không dùng "the tallest" với "than".',
        },
        {
          text: 'The weather today is ___ than yesterday.',
          options: ['worst', 'more bad', 'worse'],
          answer: 2,
          explain: 'Bất quy tắc: bad → worse.',
        },
      ],
    },
    {
      id: 'fill-the-gap',
      title: 'Fill in the gap',
      instruction: 'Gõ dạng đúng của tính từ trong ngoặc.',
      kind: 'gap',
      items: [
        {
          text: 'My house is [bigger] than yours.',
          cue: '(big)',
          explain: 'big → bigger: gấp đôi phụ âm cuối.',
        },
        {
          text: 'This exercise is [easier] than the last one.',
          cue: '(easy)',
          explain: 'easy → easier: y đổi thành i.',
        },
        {
          text: 'That movie was [more interesting] than the book.',
          cue: '(interesting)',
          explain: 'Tính từ dài dùng "more".',
        },
        {
          text: 'Anna is the [tallest] girl in her class.',
          cue: '(tall)',
          explain: 'So sánh nhất của tính từ ngắn: the + -est.',
        },
        {
          text: 'This is the [most expensive] phone in the store.',
          cue: '(expensive)',
          explain: 'Tính từ dài: the most + tính từ.',
        },
        {
          text: 'Her new job is [better] than her old job.',
          cue: '(good)',
          explain: 'Bất quy tắc: good → better.',
        },
        {
          text: 'I can run [farther|further] than my brother.',
          cue: '(far)',
          explain: 'far → farther (tiếng Anh Mỹ, khoảng cách); "further" cũng đúng.',
        },
        {
          text: 'My bag is [heavier] than yours.',
          cue: '(heavy)',
          explain: 'heavy → heavier: y đổi thành i.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có một lỗi về so sánh. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'My sister is more taller than me.',
          answers: ['My sister is taller than me.', 'My sister is taller than I am.'],
          explain: 'Không dùng "more" với -er.',
        },
        {
          wrong: 'This is the most cheapest bag in the store.',
          answers: ['This is the cheapest bag in the store.'],
          explain: 'Không dùng "the most" với -est.',
        },
        {
          wrong: 'He is more good at soccer than his brother.',
          answers: ['He is better at soccer than his brother.'],
          explain: 'Bất quy tắc: good → better.',
        },
        {
          wrong: 'She is tallest girl in her class.',
          answers: ['She is the tallest girl in her class.'],
          explain: 'So sánh nhất cần "the".',
        },
        {
          wrong: 'My bag is as heavy than yours.',
          answers: ['My bag is as heavy as yours.'],
          explain: 'So sánh bằng dùng "as … as".',
        },
        {
          wrong: 'My house is biger than yours.',
          answers: ['My house is bigger than yours.'],
          explain: 'big → bigger: gấp đôi phụ âm cuối.',
        },
      ],
    },
    {
      id: 'change-the-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu theo gợi ý.',
      kind: 'transform',
      items: [
        {
          text: 'My house is big.',
          cue: 'so sánh hơn với nhà của bạn (your house)',
          answers: ['My house is bigger than your house.', 'My house is bigger than yours.'],
          explain: 'big → bigger + than.',
        },
        {
          text: 'This book is interesting.',
          cue: 'so sánh hơn với quyển kia (that book)',
          answers: ['This book is more interesting than that book.', 'This book is more interesting than that one.'],
          explain: 'Tính từ dài dùng "more … than".',
        },
        {
          text: 'Anna is tall.',
          cue: 'so sánh nhất, trong lớp của cô ấy (in her class)',
          answers: ['Anna is the tallest in her class.', 'Anna is the tallest girl in her class.'],
          explain: 'So sánh nhất: the + -est + in + nhóm.',
        },
        {
          text: 'This phone is expensive.',
          cue: 'phủ định, so sánh bằng với điện thoại kia (that phone)',
          answers: [
            "This phone isn't as expensive as that phone.",
            'This phone is not as expensive as that phone.',
            "This phone isn't as expensive as that one.",
            'This phone is not as expensive as that one.',
          ],
          explain: 'Không bằng: not as + tính từ + as.',
        },
        {
          text: 'My brother is tall.',
          cue: 'so sánh bằng với tôi (me)',
          answers: ['My brother is as tall as me.', 'My brother is as tall as I am.'],
          explain: 'Bằng nhau: as + tính từ + as.',
        },
        {
          text: 'Today is hot.',
          cue: 'so sánh hơn với hôm qua, dùng much (yesterday)',
          answers: ['Today is much hotter than yesterday.'],
          explain: 'hot → hotter (gấp đôi phụ âm); "much" đứng trước so sánh hơn.',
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
          id: 'compare-two-people',
          task: 'Viết 2–3 câu so sánh hai người trong gia đình bạn. Dùng ít nhất một câu với -er hoặc more … than và một câu với as … as.',
          target: 'comparatives with than; as … as',
          model: 'My sister is taller than me. She is also more patient than my brother, and she is as funny as my father.',
        },
        {
          id: 'best-thing-in-my-city',
          task: 'Viết 2–3 câu về nơi hoặc thứ tốt nhất trong thành phố của bạn. Dùng so sánh nhất với the … -est hoặc the most … và in / of.',
          target: 'superlatives with the; in / of',
          model:
            'The best place in my city is the park near my house. It is the biggest park in the city, and it has the most beautiful garden.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Comparison: adjectives (bigger, biggest, more interesting)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/comparison-adjectives-bigger-biggest-more-interesting',
    },
    {
      label: 'Cambridge Dictionary — Comparative and superlative adjectives',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/comparative-and-superlative-adjectives',
    },
  ],
  ipa,
}
