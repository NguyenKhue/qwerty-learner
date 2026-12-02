import type { GrammarTopic } from '../types'
import { ipa } from './wish-if-only.ipa'

export const wishIfOnly: GrammarTopic = {
  id: 'wish-if-only',
  summary:
    'Wish và if only nói điều ta muốn khác với sự thật: lùi một thì (quá khứ cho hiện tại, quá khứ hoàn thành cho quá khứ), would cho lời phàn nàn.',
  theory: [
    {
      heading: 'Ước cho hiện tại: wish + quá khứ đơn',
      text: "Khi muốn **hiện tại khác đi**, dùng **wish + quá khứ đơn** (hoặc quá khứ tiếp diễn). Động từ ở dạng quá khứ nhưng nghĩa là **bây giờ**.\n\n**I wish I had a car.** = Tôi không có xe (và tôi muốn có).\n**I wish it wasn't raining.** = Trời đang mưa.\n\nVới **be**, văn viết cẩn thận dùng **were** cho mọi chủ ngữ: **I wish I were taller.** Khi nói, **was** cũng rất thường gặp.\n\nMuốn có **khả năng** mà mình không có, dùng **wish + could**: **I wish I could swim.**\n\nTiếng Việt nói _ước gì tôi có xe_ mà không đổi thì, nên người học hay viết sai _I wish I have a car_.",
      table: {
        columns: ['Sự thật', 'Điều ước', 'Dạng sau wish'],
        rows: [
          ["I don't have a car.", 'I wish I had a car.', 'quá khứ đơn'],
          ["It's raining.", "I wish it wasn't raining.", 'quá khứ tiếp diễn'],
          ["I'm not tall.", 'I wish I were taller.', 'were (hoặc was khi nói)'],
          ["I can't swim.", 'I wish I could swim.', 'could + V'],
        ],
      },
      examples: [
        { en: 'I wish I had a car.', vi: 'Ước gì tôi có xe hơi.', note: 'Sự thật: tôi không có xe.' },
        { en: 'I wish I were taller.', vi: 'Ước gì tôi cao hơn.' },
        { en: 'I wish I could swim.', vi: 'Ước gì tôi biết bơi.' },
      ],
    },
    {
      heading: 'Tiếc về quá khứ: wish + had + V3',
      text: "Khi **tiếc một việc đã xảy ra** (hoặc đã không xảy ra), dùng **wish + quá khứ hoàn thành (had + V3)**.\n\n**I wish I had studied harder.** = Tôi đã không học chăm (và giờ tôi tiếc).\n**I wish I hadn't said that.** = Tôi đã lỡ nói điều đó.\n\nĐừng dùng quá khứ đơn cho việc đã qua: _I wish I studied harder_ là ước cho **hiện tại** (thói quen bây giờ), không phải tiếc về kỳ thi hôm qua.",
      examples: [
        { en: 'I wish I had studied harder.', vi: 'Giá mà tôi đã học chăm hơn.', note: 'Tiếc về quá khứ: had + V3.' },
        { en: "I wish I hadn't said that.", vi: 'Giá mà tôi đã không nói điều đó.' },
        { en: 'She wishes she had taken the job.', vi: 'Cô ấy tiếc là đã không nhận công việc đó.' },
      ],
    },
    {
      heading: 'Wish + would: phàn nàn, muốn người khác thay đổi',
      text: '**Wish + would + động từ nguyên mẫu** nói ta **muốn người khác (hoặc sự việc) thay đổi**, thường là lời phàn nàn: **I wish you would stop talking.**, **I wish it would stop raining.**\n\nKhông dùng **would** khi chủ ngữ sau wish là **chính mình**: không nói _I wish I would_. Muốn tự mình làm được thì dùng **could**: **I wish I could help.**\n\nƯớc cho **trạng thái** của chính mình cũng không dùng would: _I wish I would be taller_ là sai; phải là **I wish I were taller.**',
      examples: [
        {
          en: 'I wish you would stop talking.',
          vi: 'Ước gì bạn thôi nói chuyện đi.',
          note: 'Phàn nàn về hành động của người khác.',
        },
        { en: 'I wish it would stop raining.', vi: 'Ước gì trời tạnh mưa.' },
        { en: 'I wish my neighbors would turn the music down.', vi: 'Ước gì hàng xóm vặn nhỏ nhạc xuống.' },
      ],
    },
    {
      heading: 'If only, và wish hay hope',
      text: "**If only** nghĩa giống **I wish** nhưng **mạnh hơn**, thường có dấu chấm than. Dạng động từ theo sau giống hệt sau wish: **If only I had more time!**, **If only I hadn't lost my phone!**, **If only he would listen!**\n\n**Hope** khác **wish**: **hope** nói điều **có thể xảy ra**, dùng hiện tại hoặc will: **I hope you pass the exam.** **Wish** nói điều **không có thật** hoặc khó xảy ra. Không nói _I wish you pass the exam_.\n\nTrong một số câu trang trọng, **wish** nghĩa là **muốn** hay **chúc**: **I wish to speak to the manager.**, **We wish you a happy new year.** Đây là cách dùng riêng, không lùi thì.",
      table: {
        columns: ['Ý muốn nói', 'Dạng', 'Ví dụ'],
        rows: [
          ['Hiện tại khác đi', 'wish / if only + quá khứ đơn', 'If only I had more time!'],
          ['Quá khứ khác đi', 'wish / if only + had + V3', "If only I hadn't lost my phone!"],
          ['Người khác thay đổi', 'wish / if only + would + V', 'If only he would listen!'],
          ['Điều có thể xảy ra', 'hope + hiện tại / will', 'I hope you pass the exam.'],
        ],
      },
      examples: [
        { en: 'If only I had more time!', vi: 'Giá mà tôi có nhiều thời gian hơn!' },
        { en: "If only I hadn't lost my phone!", vi: 'Giá mà tôi đã không làm mất điện thoại!' },
        {
          en: 'I hope you pass the exam.',
          vi: 'Tôi mong bạn thi đỗ.',
          note: 'Điều có thể xảy ra: dùng "hope", không dùng "wish".',
        },
      ],
    },
  ],
  examples: [
    { en: 'I wish I had a car.', vi: 'Ước gì tôi có xe hơi.' },
    { en: "I wish it wasn't raining.", vi: 'Ước gì trời không mưa.' },
    { en: 'I wish I were taller.', vi: 'Ước gì tôi cao hơn.' },
    { en: 'I wish I could speak English better.', vi: 'Ước gì tôi nói tiếng Anh giỏi hơn.' },
    { en: 'I wish I had studied harder.', vi: 'Giá mà tôi đã học chăm hơn.' },
    { en: "She wishes she hadn't sold her house.", vi: 'Cô ấy tiếc là đã bán căn nhà của mình.' },
    { en: 'I wish you would stop talking.', vi: 'Ước gì bạn thôi nói chuyện đi.' },
    { en: 'If only I had more time!', vi: 'Giá mà tôi có nhiều thời gian hơn!' },
    { en: "If only I hadn't lost my phone!", vi: 'Giá mà tôi đã không làm mất điện thoại!' },
    { en: 'I hope you pass the exam.', vi: 'Tôi mong bạn thi đỗ.', note: 'Có thể xảy ra: dùng "hope".' },
  ],
  mistakes: [
    {
      wrong: 'I wish I have a car.',
      right: 'I wish I had a car.',
      why: 'Ước cho hiện tại phải lùi về quá khứ đơn; tiếng Việt "ước gì" không đổi thì nên người học hay quên.',
    },
    {
      wrong: 'I wish I can swim.',
      right: 'I wish I could swim.',
      why: 'Ước có khả năng ở hiện tại: "can" lùi thành "could".',
    },
    {
      wrong: 'I wish I studied harder for the exam last week.',
      right: 'I wish I had studied harder for the exam last week.',
      why: 'Tiếc về quá khứ (last week) phải dùng quá khứ hoàn thành "had studied".',
    },
    {
      wrong: 'I wish I would be taller.',
      right: 'I wish I were taller.',
      why: 'Không dùng "I wish I would"; trạng thái ở hiện tại dùng "were" (hoặc "was" khi nói).',
    },
    {
      wrong: 'I wish you pass the exam.',
      right: 'I hope you pass the exam.',
      why: 'Điều có thể xảy ra dùng "hope"; "wish" dành cho điều không có thật.',
    },
    {
      wrong: "If only I didn't lose my phone yesterday!",
      right: "If only I hadn't lost my phone yesterday!",
      why: 'Việc mất điện thoại đã xảy ra (yesterday): dùng "hadn\'t lost".',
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
          text: "I don't have a bike. I wish I ___ a bike.",
          options: ['have', 'had', 'would have'],
          answer: 1,
          explain: 'Ước cho hiện tại: quá khứ đơn "had".',
        },
        {
          text: "I can't cook. I wish I ___ cook.",
          options: ['can', 'could', 'would'],
          answer: 1,
          explain: 'Ước có khả năng: "could".',
        },
        {
          text: 'I went to bed late last night. I wish I ___ to bed earlier.',
          options: ['went', 'had gone', 'would go'],
          answer: 1,
          explain: 'Tiếc về quá khứ (last night): had + V3.',
        },
        {
          text: 'Your music is so loud. I wish you ___ it down.',
          options: ['turned', 'would turn', 'had turned'],
          answer: 1,
          explain: 'Muốn người khác thay đổi (phàn nàn): would + V.',
        },
        {
          text: 'I ___ you have a good trip.',
          options: ['wish', 'hope', 'want'],
          answer: 1,
          explain: 'Điều có thể xảy ra: "hope" + hiện tại.',
        },
        {
          text: "It's so cold. If only it ___ warmer!",
          options: ['is', 'were', 'will be'],
          answer: 1,
          explain: 'If only cho hiện tại: quá khứ "were".',
        },
        {
          text: 'Ước gì bây giờ tôi đang ở nhà.',
          options: ['I wish I am at home now.', 'I wish I were at home now.', 'I wish I would be at home now.'],
          answer: 1,
          explain: 'Ước cho hiện tại với "be": were.',
        },
        {
          text: 'Giá mà tôi đã không ăn quá nhiều tối qua.',
          options: [
            "I wish I didn't eat so much last night.",
            "I wish I hadn't eaten so much last night.",
            "I wish I wouldn't eat so much last night.",
          ],
          answer: 1,
          explain: "Tiếc về quá khứ (last night): hadn't + V3.",
        },
      ],
    },
    {
      id: 'gap-verb-form',
      title: 'Complete the sentence',
      instruction: 'Điền dạng đúng của động từ trong ngoặc sau wish hoặc if only.',
      kind: 'gap',
      items: [
        {
          text: 'I live far from work. I wish I [lived] closer.',
          cue: '(live)',
          explain: 'Hiện tại: quá khứ đơn "lived".',
        },
        {
          text: "I don't know the answer. I wish I [knew] it.",
          cue: '(know)',
          explain: 'Hiện tại: quá khứ đơn "knew".',
        },
        {
          text: "I'm so tired. I wish I [had slept] more last night.",
          cue: '(sleep)',
          explain: 'Tiếc về quá khứ: had + slept.',
        },
        {
          text: "I wish I [hadn't spent|had not spent] all my money yesterday.",
          cue: '(not spend)',
          explain: "Tiếc về quá khứ, phủ định: hadn't + spent.",
        },
        {
          text: 'I wish I [could] play the guitar.',
          cue: '(can)',
          explain: 'Ước có khả năng: could.',
        },
        {
          text: 'I wish my brother [would] call me more often.',
          cue: '(will)',
          explain: 'Muốn người khác thay đổi: would + V.',
        },
        {
          text: 'If only I [were|was] rich!',
          cue: '(be)',
          explain: 'If only cho hiện tại với "be": were (hoặc was khi nói).',
        },
        {
          text: 'If only we [had left] earlier! We missed the start of the movie.',
          cue: '(leave)',
          explain: 'Tiếc về quá khứ: had + left.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về wish, if only hoặc hope. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'I wish I have more free time.',
          answers: ['I wish I had more free time.'],
          explain: 'Ước cho hiện tại: quá khứ đơn "had".',
        },
        {
          wrong: 'I wish I can speak Japanese.',
          answers: ['I wish I could speak Japanese.'],
          explain: 'Ước có khả năng: could.',
        },
        {
          wrong: 'I wish I went to the party last night.',
          answers: ['I wish I had gone to the party last night.'],
          explain: 'Tiếc về quá khứ (last night): had gone.',
        },
        {
          wrong: 'I wish I would be thinner.',
          answers: ['I wish I were thinner.', 'I wish I was thinner.'],
          explain: 'Không dùng "I wish I would"; trạng thái hiện tại: were (hoặc was).',
        },
        {
          wrong: 'I wish you get the job.',
          answers: ['I hope you get the job.'],
          explain: 'Điều có thể xảy ra dùng "hope".',
        },
        {
          wrong: "If only I didn't forget her birthday last week!",
          answers: ["If only I hadn't forgotten her birthday last week!"],
          explain: "Việc đã xảy ra (last week): hadn't forgotten.",
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết một câu ước với wish hoặc if only theo gợi ý.',
      kind: 'transform',
      items: [
        {
          text: "I don't have a garden.",
          cue: 'I wish …',
          answers: ['I wish I had a garden.'],
          explain: 'Hiện tại: had.',
        },
        {
          text: "I can't drive.",
          cue: 'I wish …',
          answers: ['I wish I could drive.'],
          explain: 'Khả năng: could.',
        },
        {
          text: "I didn't bring an umbrella.",
          cue: 'I wish …',
          answers: ['I wish I had brought an umbrella.'],
          explain: 'Quá khứ, khẳng định ngược lại: had brought.',
        },
        {
          text: 'I ate too much cake.',
          cue: 'I wish …',
          answers: ["I wish I hadn't eaten so much cake.", "I wish I hadn't eaten too much cake."],
          explain: "Quá khứ, phủ định ngược lại: hadn't eaten.",
        },
        {
          text: "You don't listen to me.",
          cue: 'I wish you …',
          answers: ['I wish you would listen to me.', 'I wish you listened to me.'],
          explain: 'Phàn nàn về người khác: would listen (hoặc listened).',
        },
        {
          text: "It isn't sunny today.",
          cue: 'If only …',
          answers: ['If only it were sunny today!', 'If only it was sunny today!'],
          explain: 'If only cho hiện tại: were (hoặc was).',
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
          id: 'my-wishes',
          task: 'Viết 3 câu về những điều bạn muốn khác đi trong cuộc sống bây giờ. Dùng wish + quá khứ đơn và wish + could.',
          target: 'wish + past simple and wish + could for the present',
          model: 'I wish I lived near the sea. I wish I had more time for sports. I wish I could speak English fluently.',
        },
        {
          id: 'my-regrets',
          task: 'Viết 2–3 câu về những điều bạn tiếc đã làm hoặc đã không làm. Dùng wish hoặc if only + had + V3.',
          target: 'wish / if only + past perfect for past regrets',
          model: "I wish I had learned to swim when I was a child. If only I hadn't sold my old guitar!",
        },
      ],
    },
  ],
  references: [
    { label: 'Cambridge Dictionary — Wish', url: 'https://dictionary.cambridge.org/grammar/british-grammar/wish' },
    { label: 'Cambridge Dictionary — If only', url: 'https://dictionary.cambridge.org/grammar/british-grammar/if-only' },
    { label: 'Cambridge Dictionary — Wish or hope?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/hope-or-wish' },
  ],
  ipa,
}
