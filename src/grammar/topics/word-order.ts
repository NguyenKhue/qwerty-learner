import type { GrammarTopic } from '../types'
import { ipa } from './word-order.ipa'

export const wordOrder: GrammarTopic = {
  id: 'word-order',
  summary: 'Câu tiếng Anh luôn có chủ ngữ, đi theo thứ tự Chủ ngữ + Động từ + Tân ngữ; tính từ đứng trước danh từ.',
  theory: [
    {
      heading: 'Câu cơ bản: Chủ ngữ + Động từ + Tân ngữ',
      text: 'Câu tiếng Anh đi theo thứ tự **Chủ ngữ (subject) + Động từ (verb) + Tân ngữ (object)**, giống tiếng Việt: _Tôi uống cà phê_ → **I drink coffee**.\n\nKhác tiếng Việt ở chỗ: câu tiếng Anh **luôn phải có chủ ngữ**. Tiếng Việt nói _"Nóng quá"_, _"Đang mưa"_; tiếng Anh phải thêm chủ ngữ giả **it**: **It is very hot.** và **It is raining.**\n\nNơi chốn và thời gian thường đứng **cuối câu**, theo thứ tự **nơi chốn trước, thời gian sau**. Thời gian cũng có thể đứng đầu câu.',
      table: {
        columns: ['Chủ ngữ', 'Động từ', 'Tân ngữ', 'Nơi chốn', 'Thời gian'],
        rows: [
          ['I', 'study', 'English', 'at home', 'every evening'],
          ['My brother', 'plays', 'soccer', 'in the park', 'on Sundays'],
        ],
      },
      examples: [
        { en: 'I drink coffee every morning.', vi: 'Tôi uống cà phê mỗi sáng.' },
        { en: 'It is cold today.', vi: 'Hôm nay trời lạnh.', note: '"It" là chủ ngữ giả, không được bỏ.' },
        {
          en: 'I study English at home every evening.',
          vi: 'Tôi học tiếng Anh ở nhà mỗi tối.',
          note: 'Nơi chốn (at home) trước, thời gian (every evening) sau.',
        },
      ],
    },
    {
      heading: 'Tính từ đứng trước danh từ',
      text: 'Tiếng Việt đặt tính từ **sau** danh từ (_xe đỏ_, _nhà to_). Tiếng Anh làm ngược lại: tính từ (adjective) đứng **trước** danh từ: **a red car**, **a big house**.\n\nTính từ **không bao giờ thêm -s**, kể cả khi danh từ ở số nhiều: **two red cars** (không phải _reds cars_).\n\nKhi một danh từ bổ nghĩa cho danh từ khác, danh từ **chính** đứng **sau**: _trạm xe buýt_ → **a bus stop**, _số điện thoại_ → **a phone number**. Danh từ đứng trước giữ ở số ít: **two bus stops**.',
      examples: [
        { en: 'She has a small apartment.', vi: 'Cô ấy có một căn hộ nhỏ.' },
        { en: 'We bought a new car last year.', vi: 'Năm ngoái chúng tôi mua một chiếc xe mới.' },
        { en: 'The bus stop is near my house.', vi: 'Trạm xe buýt ở gần nhà tôi.', note: 'Danh từ chính (stop) đứng sau.' },
      ],
    },
    {
      heading: 'Trạng từ tần suất: always, usually, often, sometimes, never',
      text: 'Trạng từ tần suất (adverb of frequency) cho biết việc gì đó xảy ra thường xuyên đến mức nào. Vị trí của chúng:\n\n- **Trước động từ thường**: **I always walk to work.**\n- **Sau động từ to be**: **She is never late.**\n- **Sau trợ động từ hoặc động từ khuyết thiếu** (can, will, have…): **I can never remember his name.**\n\n**Sometimes**, **usually** và **often** cũng có thể đứng đầu câu (**Sometimes I walk to work.**). **Always** và **never** thì không đứng đầu câu kiểu này.',
      table: {
        columns: ['Vị trí', 'Ví dụ'],
        rows: [
          ['Trước động từ thường', 'He never eats breakfast.'],
          ['Sau to be', 'They are always busy.'],
          ['Sau can, will, have…', 'I can never remember his name.'],
        ],
      },
      examples: [
        { en: 'I usually walk to work.', vi: 'Tôi thường đi bộ đi làm.' },
        { en: 'They are always busy.', vi: 'Họ lúc nào cũng bận.', note: 'Đứng sau "are" (to be).' },
        { en: 'He never eats breakfast.', vi: 'Anh ấy không bao giờ ăn sáng.' },
      ],
    },
    {
      heading: 'Không chen trạng từ vào giữa động từ và tân ngữ',
      text: 'Trong tiếng Anh, động từ và tân ngữ đi liền nhau. Trạng từ chỉ cách thức hay mức độ (**well**, **very much**, **clearly**…) đứng **sau tân ngữ**, ở cuối câu.\n\n- **She speaks English very well.** (không phải _speaks very well English_)\n- **I like this song very much.** (không phải _like very much this song_)',
      examples: [
        { en: 'Our teacher speaks English very clearly.', vi: 'Giáo viên của chúng tôi nói tiếng Anh rất rõ ràng.' },
        { en: 'She likes her new job very much.', vi: 'Cô ấy rất thích công việc mới.' },
      ],
    },
  ],
  examples: [
    { en: 'I drink coffee every morning.', vi: 'Tôi uống cà phê mỗi sáng.' },
    { en: 'My brother plays soccer on Sundays.', vi: 'Anh trai tôi chơi bóng đá vào các ngày Chủ nhật.' },
    { en: 'It is raining now.', vi: 'Bây giờ trời đang mưa.', note: 'Tiếng Việt không có chủ ngữ, tiếng Anh cần "It".' },
    { en: 'She has a small apartment.', vi: 'Cô ấy có một căn hộ nhỏ.' },
    { en: 'They have two black cats.', vi: 'Họ có hai con mèo đen.', note: '"black" không thêm -s.' },
    { en: 'I need your phone number.', vi: 'Tôi cần số điện thoại của bạn.' },
    { en: 'We often eat dinner at home.', vi: 'Chúng tôi thường ăn tối ở nhà.' },
    { en: 'He is always tired after work.', vi: 'Anh ấy lúc nào cũng mệt sau giờ làm.' },
    { en: 'I can never remember his name.', vi: 'Tôi không bao giờ nhớ được tên anh ấy.' },
    { en: 'She speaks English very well.', vi: 'Cô ấy nói tiếng Anh rất giỏi.' },
  ],
  mistakes: [
    {
      wrong: 'Is very hot today.',
      right: 'It is very hot today.',
      why: 'Câu tiếng Anh luôn cần chủ ngữ. Với thời tiết, thời gian, khoảng cách, dùng chủ ngữ giả "it".',
    },
    { wrong: 'I have a car red.', right: 'I have a red car.', why: 'Tính từ đứng trước danh từ, ngược với tiếng Việt ("xe đỏ").' },
    { wrong: 'There are many reds cars.', right: 'There are many red cars.', why: 'Tính từ không có dạng số nhiều, chỉ danh từ thêm -s.' },
    {
      wrong: 'She speaks very well English.',
      right: 'She speaks English very well.',
      why: 'Không chen trạng từ vào giữa động từ và tân ngữ; "very well" đứng cuối câu.',
    },
    { wrong: 'I go always to school by bus.', right: 'I always go to school by bus.', why: 'Trạng từ tần suất đứng trước động từ thường.' },
    { wrong: 'He never is late.', right: 'He is never late.', why: 'Với động từ to be, trạng từ tần suất đứng sau "be".' },
  ],
  exercises: [
    {
      id: 'choose-sentence',
      title: 'Choose the right sentence',
      instruction: 'Chọn câu tiếng Anh đúng với câu tiếng Việt.',
      kind: 'choose',
      items: [
        {
          text: 'Tôi có một chiếc xe màu đỏ.',
          options: ['I have a car red.', 'I have a red car.', 'I have red a car.'],
          answer: 1,
          explain: 'Tính từ "red" đứng trước danh từ "car".',
        },
        {
          text: 'Cô ấy không bao giờ đến muộn.',
          options: ['She never is late.', 'She is never late.', 'Never she is late.'],
          answer: 1,
          explain: '"Never" đứng sau động từ to be.',
        },
        {
          text: 'Anh ấy nói tiếng Anh rất tốt.',
          options: ['He speaks English very well.', 'He speaks very well English.', 'He very well speaks English.'],
          answer: 0,
          explain: '"Very well" đứng sau tân ngữ "English", ở cuối câu.',
        },
        {
          text: 'Hôm nay trời nóng.',
          options: ['Is hot today.', 'It is hot today.', 'Hot is today.'],
          answer: 1,
          explain: 'Câu cần chủ ngữ giả "it".',
        },
        {
          text: 'Tôi thường đi bộ đến trường.',
          options: ['I walk usually to school.', 'I usually walk to school.', 'I usually to school walk.'],
          answer: 1,
          explain: '"Usually" đứng trước động từ thường "walk".',
        },
        {
          text: 'Đó là một trạm xe buýt.',
          options: ['That is a stop bus.', 'That is a bus stop.', 'That is a buses stop.'],
          answer: 1,
          explain: 'Danh từ chính "stop" đứng sau; "bus" giữ ở số ít.',
        },
      ],
    },
    {
      id: 'order-words',
      title: 'Put the words in order',
      instruction: 'Bấm vào các từ theo đúng thứ tự để tạo thành câu.',
      kind: 'order',
      items: [
        {
          words: ['I', 'always', 'drink', 'tea', 'in', 'the', 'morning'],
          answers: ['I always drink tea in the morning', 'In the morning I always drink tea'],
          explain: '"Always" đứng trước động từ "drink"; thời gian ở cuối (hoặc đầu) câu.',
        },
        {
          words: ['She', 'is', 'never', 'late', 'for', 'work'],
          answers: ['She is never late for work'],
          explain: '"Never" đứng sau "is".',
        },
        {
          words: ['They', 'have', 'a', 'big', 'house'],
          answers: ['They have a big house'],
          explain: 'Tính từ "big" đứng trước danh từ "house".',
        },
        {
          words: ['He', 'plays', 'the', 'guitar', 'very', 'well'],
          answers: ['He plays the guitar very well'],
          explain: '"Very well" đứng sau tân ngữ "the guitar".',
        },
        {
          words: ['We', 'study', 'English', 'at', 'school', 'every', 'day'],
          answers: ['We study English at school every day', 'Every day we study English at school'],
          explain: 'Nơi chốn (at school) trước, thời gian (every day) sau.',
        },
        {
          words: ['My', 'sister', 'works', 'in', 'a', 'shoe', 'store'],
          answers: ['My sister works in a shoe store'],
          explain: '"Shoe store" (cửa hàng giày): danh từ chính "store" đứng sau.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có một lỗi về trật tự từ hoặc thiếu chủ ngữ. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        { wrong: 'I have a dog black.', answers: ['I have a black dog.'], explain: 'Tính từ đứng trước danh từ.' },
        {
          wrong: 'He drinks every day coffee.',
          answers: ['He drinks coffee every day.', 'Every day he drinks coffee.', 'Every day, he drinks coffee.'],
          explain: 'Tân ngữ "coffee" đi liền sau động từ; thời gian ở cuối (hoặc đầu) câu.',
        },
        {
          wrong: 'My mother always is tired after work.',
          answers: ['My mother is always tired after work.'],
          explain: '"Always" đứng sau to be.',
        },
        { wrong: 'Is raining now.', answers: ['It is raining now.'], explain: 'Câu cần chủ ngữ giả "it".' },
        {
          wrong: 'She likes very much her new job.',
          answers: ['She likes her new job very much.'],
          explain: '"Very much" đứng sau tân ngữ "her new job".',
        },
        { wrong: 'They live in a house big.', answers: ['They live in a big house.'], explain: 'Tính từ "big" đứng trước "house".' },
      ],
    },
    {
      id: 'add-word',
      title: 'Add the word',
      instruction: 'Thêm từ trong ngoặc vào đúng chỗ rồi gõ lại cả câu.',
      kind: 'transform',
      items: [
        { text: 'I get up early.', cue: 'always', answers: ['I always get up early.'], explain: 'Trước động từ thường "get up".' },
        { text: 'He is late.', cue: 'never', answers: ['He is never late.'], explain: 'Sau to be "is".' },
        {
          text: 'We eat fast food.',
          cue: 'rarely',
          answers: ['We rarely eat fast food.'],
          explain: '"Rarely" (hiếm khi) đứng trước động từ thường.',
        },
        { text: 'She speaks Spanish.', cue: 'well', answers: ['She speaks Spanish well.'], explain: '"Well" đứng sau tân ngữ.' },
        { text: 'They live in a house.', cue: 'small', answers: ['They live in a small house.'], explain: 'Tính từ đứng trước danh từ.' },
        {
          text: 'My father reads the newspaper.',
          cue: 'every morning',
          answers: [
            'My father reads the newspaper every morning.',
            'Every morning my father reads the newspaper.',
            'Every morning, my father reads the newspaper.',
          ],
          explain: 'Thời gian đứng cuối câu (hoặc đầu câu).',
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
          id: 'daily-routine',
          task: 'Viết 2–3 câu về một ngày bình thường của bạn. Dùng ít nhất hai trạng từ tần suất (always, usually, often, sometimes, never) ở đúng vị trí.',
          target: 'adverbs of frequency in the right position',
          model: 'I usually get up at six. I always drink coffee in the morning, but I never eat breakfast at home.',
        },
        {
          id: 'my-room',
          task: 'Tả căn phòng hoặc ngôi nhà của bạn trong 2–3 câu. Đặt tính từ trước danh từ (ví dụ: a small room, a big window).',
          target: 'adjectives before nouns',
          model: 'I live in a small apartment. My room has a big window and a comfortable bed.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Adverbs and adverb phrases: position',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/adverbs-and-adverb-phrases-position',
    },
    {
      label: 'Cambridge Dictionary — Noun phrases: order',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/noun-phrases-order',
    },
    {
      label: 'British Council LearnEnglish Teens — Adverbs of frequency',
      url: 'https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/adverbs-frequency',
    },
  ],
  ipa,
}
