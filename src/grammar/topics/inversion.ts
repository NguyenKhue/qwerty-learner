import type { GrammarTopic } from '../types'
import { ipa } from './inversion.ipa'

export const inversion: GrammarTopic = {
  id: 'inversion',
  summary:
    'Đảo ngữ: đặt never, rarely, not only, hardly, only then… lên đầu câu để nhấn mạnh, rồi đảo trợ động từ lên trước chủ ngữ như trong câu hỏi.',
  theory: [
    {
      heading: 'Đảo ngữ là gì?',
      text: 'Trong văn viết trang trọng hoặc khi muốn **nhấn mạnh**, ta đưa một trạng từ mang nghĩa **phủ định hoặc hạn chế** (never, rarely, seldom, hardly, not only, only then…) lên **đầu câu**. Khi đó phải **đảo trợ động từ lên trước chủ ngữ**, giống như câu hỏi, nhưng câu vẫn là câu kể và kết thúc bằng dấu chấm.\n\n**I have never seen such a beautiful view.** → **Never have I seen such a beautiful view.**\n\nNếu câu không có trợ động từ (hiện tại đơn, quá khứ đơn), thêm **do / does / did**: **She rarely calls me.** → **Rarely does she call me.**\n\nĐây là cách nói **trang trọng, mạnh**; khi nói chuyện hằng ngày người ta ít dùng.',
      table: {
        columns: ['Câu thường', 'Đảo ngữ'],
        rows: [
          ['I have never seen such a view.', 'Never have I seen such a view.'],
          ['She rarely calls me.', 'Rarely does she call me.'],
          ['We seldom eat out.', 'Seldom do we eat out.'],
          ['I will never forget it.', 'Never will I forget it.'],
        ],
      },
      examples: [
        {
          en: 'Never have I seen such a beautiful view.',
          vi: 'Chưa bao giờ tôi thấy cảnh đẹp như vậy.',
          note: 'Trợ động từ "have" đứng trước chủ ngữ "I".',
        },
        {
          en: 'Rarely does she call me these days.',
          vi: 'Dạo này cô ấy hiếm khi gọi cho tôi.',
          note: 'Không có trợ động từ nên thêm "does".',
        },
        { en: 'Never will I forget that day.', vi: 'Tôi sẽ không bao giờ quên ngày hôm đó.' },
      ],
    },
    {
      heading: 'Not only … but also',
      text: 'Khi **not only** đứng đầu câu, vế đầu đảo ngữ; vế sau dùng **but (…) also** theo trật tự bình thường.\n\n**She speaks English and also French.** → **Not only does she speak English, but she also speaks French.**\n\n**Not only was the food cold, but it was also very expensive.**\n\nNếu **not only** không đứng đầu câu thì **không đảo**: **She not only speaks English but also French.**',
      examples: [
        {
          en: 'Not only does she speak English, but she also speaks French.',
          vi: 'Cô ấy không những nói tiếng Anh mà còn nói tiếng Pháp.',
        },
        {
          en: 'Not only was the food cold, but it was also very expensive.',
          vi: 'Đồ ăn không những nguội mà còn rất đắt.',
          note: 'Có "was" nên đảo "was" lên trước "the food".',
        },
        {
          en: 'Not only did he forget my birthday, but he also forgot our dinner.',
          vi: 'Anh ấy không những quên sinh nhật tôi mà còn quên cả bữa tối của chúng tôi.',
        },
      ],
    },
    {
      heading: 'Hardly … when, no sooner … than',
      text: 'Hai cấu trúc này nói **một việc vừa xảy ra thì việc khác xảy ra ngay**. Thường dùng **quá khứ hoàn thành** ở vế đầu.\n\n- **Hardly had + S + V3 + when + quá khứ đơn**: **Hardly had I sat down when the phone rang.**\n- **No sooner had + S + V3 + than + quá khứ đơn**: **No sooner had we arrived than it started to rain.**\n\nGiữ đúng cặp: **hardly … when**, **no sooner … than**. Không nói _no sooner … when_.',
      examples: [
        {
          en: 'Hardly had I sat down when the phone rang.',
          vi: 'Tôi vừa mới ngồi xuống thì điện thoại reo.',
        },
        {
          en: 'No sooner had we arrived than it started to rain.',
          vi: 'Chúng tôi vừa đến nơi thì trời bắt đầu mưa.',
          note: '"No sooner" đi với "than".',
        },
        {
          en: 'Hardly had the movie started when the lights went out.',
          vi: 'Phim vừa bắt đầu thì mất điện.',
        },
      ],
    },
    {
      heading: 'Only then, only when, under no circumstances',
      text: 'Một số cụm với **only** và **no** cũng gây đảo ngữ khi đứng đầu câu:\n\n- **Only then** (chỉ đến lúc đó): **Only then did I understand the problem.**\n- **Only when / only after + mệnh đề**: phần đảo nằm ở **vế chính**, không phải vế only: **Only when I got home did I find my keys.**\n- **Under no circumstances / On no account** (không bao giờ, trong bất kỳ trường hợp nào): **Under no circumstances should you open this door.**\n- **Little** (hầu như không): **Little did she know that we were planning a party.**\n\nCâu điều kiện trang trọng cũng có thể đảo **had / should / were** và bỏ **if**: **Had I known, I would have helped.** (bài 32).',
      table: {
        columns: ['Cụm đầu câu', 'Ví dụ'],
        rows: [
          ['Only then', 'Only then did I understand the problem.'],
          ['Only when + mệnh đề', 'Only when I got home did I find my keys.'],
          ['Under no circumstances', 'Under no circumstances should you open this door.'],
          ['Little', 'Little did she know about the party.'],
        ],
      },
      examples: [
        { en: 'Only then did I understand the problem.', vi: 'Chỉ đến lúc đó tôi mới hiểu vấn đề.' },
        {
          en: 'Only when I got home did I find my keys.',
          vi: 'Chỉ khi về đến nhà tôi mới tìm thấy chìa khóa.',
          note: 'Đảo ở vế chính: did I find.',
        },
        {
          en: 'Under no circumstances should you open this door.',
          vi: 'Trong bất kỳ trường hợp nào bạn cũng không được mở cánh cửa này.',
        },
      ],
    },
  ],
  examples: [
    { en: 'Never have I seen such a beautiful view.', vi: 'Chưa bao giờ tôi thấy cảnh đẹp như vậy.' },
    { en: 'Rarely does she call me these days.', vi: 'Dạo này cô ấy hiếm khi gọi cho tôi.' },
    { en: 'Seldom do we eat out on weekdays.', vi: 'Chúng tôi hiếm khi ăn ngoài vào ngày thường.' },
    { en: 'Never will I forget that day.', vi: 'Tôi sẽ không bao giờ quên ngày hôm đó.' },
    {
      en: 'Not only does she speak English, but she also speaks French.',
      vi: 'Cô ấy không những nói tiếng Anh mà còn nói tiếng Pháp.',
    },
    { en: 'Not only was the food cold, but it was also very expensive.', vi: 'Đồ ăn không những nguội mà còn rất đắt.' },
    { en: 'Hardly had I sat down when the phone rang.', vi: 'Tôi vừa mới ngồi xuống thì điện thoại reo.' },
    { en: 'No sooner had we arrived than it started to rain.', vi: 'Chúng tôi vừa đến nơi thì trời bắt đầu mưa.' },
    { en: 'Only then did I understand the problem.', vi: 'Chỉ đến lúc đó tôi mới hiểu vấn đề.' },
    {
      en: 'Under no circumstances should you open this door.',
      vi: 'Trong bất kỳ trường hợp nào bạn cũng không được mở cánh cửa này.',
    },
  ],
  mistakes: [
    {
      wrong: 'Never I have seen such a beautiful view.',
      right: 'Never have I seen such a beautiful view.',
      why: '"Never" đứng đầu câu thì phải đảo trợ động từ "have" lên trước chủ ngữ.',
    },
    {
      wrong: 'Rarely she calls me these days.',
      right: 'Rarely does she call me these days.',
      why: 'Không có trợ động từ thì thêm "does", và động từ chính trở về nguyên mẫu "call".',
    },
    {
      wrong: 'Not only she speaks English, but she also speaks French.',
      right: 'Not only does she speak English, but she also speaks French.',
      why: '"Not only" đứng đầu câu thì vế đó phải đảo: does she speak.',
    },
    {
      wrong: 'No sooner had we arrived when it started to rain.',
      right: 'No sooner had we arrived than it started to rain.',
      why: '"No sooner" đi với "than"; "hardly" mới đi với "when".',
    },
    {
      wrong: 'Only when I got home I found my keys.',
      right: 'Only when I got home did I find my keys.',
      why: 'Với "only when", vế chính phải đảo: did I find.',
    },
    {
      wrong: 'Never have I saw such a big crowd.',
      right: 'Never have I seen such a big crowd.',
      why: 'Sau "have" vẫn là quá khứ phân từ "seen".',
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
          text: 'Never ___ such a funny movie.',
          options: ['I have seen', 'have I seen', 'I saw'],
          answer: 1,
          explain: '"Never" đầu câu: đảo "have" lên trước "I".',
        },
        {
          text: 'Rarely ___ to bed before midnight.',
          options: ['he goes', 'does he go', 'does he goes'],
          answer: 1,
          explain: 'Thêm "does", động từ chính về nguyên mẫu "go".',
        },
        {
          text: 'Not only ___ late, but he also forgot his books.',
          options: ['he was', 'was he', 'did he'],
          answer: 1,
          explain: 'Có "was" nên đảo "was he".',
        },
        {
          text: 'Hardly had she left the house ___ it started to snow.',
          options: ['than', 'when', 'that'],
          answer: 1,
          explain: '"Hardly" đi với "when".',
        },
        {
          text: 'No sooner had I closed my eyes ___ the baby started crying.',
          options: ['than', 'when', 'then'],
          answer: 0,
          explain: '"No sooner" đi với "than".',
        },
        {
          text: 'Only after the meeting ___ the truth.',
          options: ['we learned', 'did we learn', 'we did learn'],
          answer: 1,
          explain: '"Only after + cụm từ" đầu câu: đảo "did we learn".',
        },
        {
          text: 'Under no circumstances ___ your password to anyone.',
          options: ['you should give', 'should you give', 'should you to give'],
          answer: 1,
          explain: '"Under no circumstances" đầu câu: should you give.',
        },
        {
          text: 'Tôi chưa bao giờ ăn món nào ngon như vậy.',
          options: [
            'Never I have eaten such a delicious meal.',
            'Never have I eaten such a delicious meal.',
            'Never did I have eaten such a delicious meal.',
          ],
          answer: 1,
          explain: 'Never + have + I + eaten.',
        },
      ],
    },
    {
      id: 'gap-aux',
      title: 'Complete the sentence',
      instruction: 'Điền trợ động từ và chủ ngữ (đảo ngữ) phù hợp, ví dụ "have I", "does she", "did we".',
      kind: 'gap',
      items: [
        {
          text: 'Never [have I] been so tired in my life.',
          cue: '(I – present perfect)',
          explain: 'Hiện tại hoàn thành: have I.',
        },
        {
          text: 'Seldom [does he] eat breakfast.',
          cue: '(he – present simple)',
          explain: 'Hiện tại đơn, ngôi thứ ba: does he.',
        },
        {
          text: 'Not only [did they] lose the game, but they also lost their best player.',
          cue: '(they – past simple)',
          explain: 'Quá khứ đơn: did they.',
        },
        {
          text: 'Hardly [had we] started dinner when the guests arrived.',
          cue: '(we – past perfect)',
          explain: 'Quá khứ hoàn thành: had we.',
        },
        {
          text: 'Only then [did she] realize her mistake.',
          cue: '(she – past simple)',
          explain: 'Quá khứ đơn: did she.',
        },
        {
          text: 'Never [will I] trust him again.',
          cue: '(I – will)',
          explain: 'Tương lai với will: will I.',
        },
        {
          text: 'Not only [is she] smart, but she is also very kind.',
          cue: '(she – be, present)',
          explain: '"Be" ở hiện tại: is she.',
        },
        {
          text: 'Under no circumstances [should you] leave the children alone.',
          cue: '(you – should)',
          explain: 'Động từ khuyết thiếu: should you.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về đảo ngữ. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'Never I have heard such a strange story.',
          answers: ['Never have I heard such a strange story.'],
          explain: 'Đảo "have" lên trước "I".',
        },
        {
          wrong: 'Rarely she goes to the cinema.',
          answers: ['Rarely does she go to the cinema.'],
          explain: 'Thêm "does", động từ về nguyên mẫu "go".',
        },
        {
          wrong: 'Not only he is clever, but he is also funny.',
          answers: ['Not only is he clever, but he is also funny.', 'Not only is he clever, but he is funny too.'],
          explain: '"Not only" đầu câu: is he.',
        },
        {
          wrong: 'No sooner had I left when it started to rain.',
          answers: ['No sooner had I left than it started to rain.'],
          explain: '"No sooner" đi với "than".',
        },
        {
          wrong: 'Only when she called me I knew the news.',
          answers: ['Only when she called me did I know the news.', 'Only when she called me did I hear the news.'],
          explain: 'Vế chính phải đảo: did I know.',
        },
        {
          wrong: 'Seldom does he goes out at night.',
          answers: ['Seldom does he go out at night.'],
          explain: 'Sau "does" là động từ nguyên mẫu "go".',
        },
      ],
    },
    {
      id: 'transform-sentence',
      title: 'Change the sentence',
      instruction: 'Viết lại câu bắt đầu bằng từ trong gợi ý, dùng đảo ngữ.',
      kind: 'transform',
      items: [
        {
          text: 'I have never felt so happy.',
          cue: 'Never …',
          answers: ['Never have I felt so happy.'],
          explain: 'Never + have + I + felt.',
        },
        {
          text: 'We rarely see snow here.',
          cue: 'Rarely …',
          answers: ['Rarely do we see snow here.'],
          explain: 'Rarely + do + we + see.',
        },
        {
          text: 'He was rude, and he was also late.',
          cue: 'Not only …',
          answers: ['Not only was he rude, but he was also late.', 'Not only was he rude, but he was late too.'],
          explain: 'Not only + was + he; vế sau: but he was also late.',
        },
        {
          text: 'I had just gone to sleep when the alarm rang.',
          cue: 'Hardly …',
          answers: ['Hardly had I gone to sleep when the alarm rang.'],
          explain: 'Hardly + had + I + gone … when …',
        },
        {
          text: 'She understood the question only then.',
          cue: 'Only then …',
          answers: ['Only then did she understand the question.'],
          explain: 'Only then + did + she + understand.',
        },
        {
          text: 'You must not touch this button.',
          cue: 'Under no circumstances …',
          answers: ['Under no circumstances must you touch this button.', 'Under no circumstances should you touch this button.'],
          explain: 'Under no circumstances + must / should + you + touch (không thêm "not").',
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
          id: 'amazing-experience',
          task: 'Viết 2–3 câu về một trải nghiệm đáng nhớ, dùng đảo ngữ với Never have I… và Not only … but also.',
          target: 'inversion after never and not only',
          model: 'Never have I seen such a beautiful beach. Not only was the water clear, but the people were also very friendly.',
        },
        {
          id: 'a-busy-day',
          task: 'Viết 2 câu kể một ngày bận rộn, dùng Hardly … when hoặc No sooner … than, và một câu với Only then.',
          target: 'hardly … when, no sooner … than and only then with inversion',
          model:
            'No sooner had I gotten home than my boss called me. Hardly had I finished the report when the power went out. Only then did I realize how tired I was.',
        },
      ],
    },
  ],
  references: [
    { label: 'Cambridge Dictionary — Inversion', url: 'https://dictionary.cambridge.org/grammar/british-grammar/inversion' },
    {
      label: 'Cambridge Dictionary — Not only … but also',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/not-only-but-also',
    },
    {
      label: 'Cambridge Dictionary — Negative adverbs: hardly, seldom, etc.',
      url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/negative-adverbs-hardly-seldom-etc',
    },
  ],
  ipa,
}
