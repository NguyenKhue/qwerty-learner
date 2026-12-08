import type { GrammarTopic } from '../types'
import { ipa } from './present-continuous.ipa'

export const presentContinuous: GrammarTopic = {
  id: 'present-continuous',
  summary:
    'Thì hiện tại tiếp diễn dùng am/is/are + V-ing cho việc đang xảy ra; tiếng Việt chỉ thêm "đang" nên người học hay quên be hoặc quên -ing.',
  theory: [
    {
      heading: 'Cấu trúc: am/is/are + V-ing',
      text: 'Thì hiện tại tiếp diễn (present continuous) gồm hai phần: **am/is/are** và **động từ thêm -ing**. Chọn be theo chủ ngữ, giống thì hiện tại của to be:\n\n- **I am working.**\n- **He / She / It is working.**\n- **We / You / They are working.**\n\nTiếng Việt chỉ cần một chữ "đang" trước động từ (_Tôi đang làm việc_), nên người học hay bỏ mất be (_I working_) hoặc bỏ mất -ing (_I am work_). Tiếng Anh cần **cả hai**: **I am working.**',
      table: {
        columns: ['Loại câu', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'S + am/is/are + V-ing', 'She is working.'],
          ['Phủ định', 'S + am/is/are + not + V-ing', "She isn't working."],
          ['Câu hỏi yes/no', 'Am/Is/Are + S + V-ing?', 'Is she working?'],
          ['Câu hỏi có từ để hỏi', 'Wh- + am/is/are + S + V-ing?', 'Where is she working?'],
          ['Trả lời ngắn', 'Yes, S + am/is/are. / No, S + am/is/are + not.', "Yes, she is. / No, she isn't."],
        ],
      },
      examples: [
        { en: 'I am waiting for the bus.', vi: 'Tôi đang đợi xe buýt.' },
        { en: 'She is making dinner.', vi: 'Cô ấy đang nấu bữa tối.', note: 'make → making: bỏ e rồi thêm -ing.' },
        { en: 'They are playing soccer.', vi: 'Họ đang chơi bóng đá.' },
      ],
    },
    {
      heading: 'Quy tắc thêm -ing',
      text: 'Phần lớn động từ chỉ cần thêm **-ing**: work → **working**, study → **studying**, play → **playing**.\n\nBa quy tắc cần nhớ:\n\n- Động từ tận cùng bằng **-e** câm: bỏ **e** rồi thêm **-ing**. make → **making**, write → **writing**, dance → **dancing**. Nhưng giữ e khi động từ tận cùng bằng **-ee**, **-oe**, **-ye**: see → **seeing**, agree → **agreeing**.\n- Động từ tận cùng bằng **phụ âm + một nguyên âm + phụ âm** (động từ một âm tiết, hoặc hai âm tiết có trọng âm ở âm tiết cuối): gấp đôi phụ âm cuối. run → **running**, sit → **sitting**, stop → **stopping**, begin → **beginning**. Không gấp đôi khi trọng âm ở âm tiết đầu (visit → **visiting**, open → **opening**) và không bao giờ gấp đôi **w, x, y** (fix → **fixing**, play → **playing**).\n- Động từ tận cùng bằng **-ie**: đổi **ie** thành **y**. lie → **lying**, die → **dying**, tie → **tying**.\n\nTiếng Anh Mỹ không gấp đôi **-l** ở cuối: travel → **traveling**, cancel → **canceling** (tiếng Anh Anh viết travelling, cancelling).',
      examples: [
        { en: 'He is writing a letter.', vi: 'Anh ấy đang viết một lá thư.', note: 'write → writing: bỏ e.' },
        { en: 'The children are running in the park.', vi: 'Bọn trẻ đang chạy trong công viên.', note: 'run → running: gấp đôi n.' },
        { en: 'The cat is lying on the bed.', vi: 'Con mèo đang nằm trên giường.', note: 'lie → lying: ie → y.' },
      ],
    },
    {
      heading: 'Khi nào dùng: bây giờ, quanh bây giờ, đang thay đổi, lịch hẹn',
      text: "Dùng thì hiện tại tiếp diễn cho:\n\n- **Việc đang xảy ra ngay lúc nói**: **Look! It is raining.**, **I am waiting for the bus.**\n- **Việc đang diễn ra quanh thời điểm này, không nhất thiết ngay lúc nói** — thường là tình huống tạm thời: **I am staying with my aunt this week.**, **She is working in a coffee shop this month.**\n- **Việc đang thay đổi**: **The weather is getting colder.**, **Prices are going up.**\n\nCác từ chỉ thời gian hay đi với thì này: **now**, **right now**, **at the moment**, **today**, **this week**, **these days**. Chú ý **today** và **this week** cũng đi được với thì hiện tại đơn, nên phải xem ý nghĩa: tạm thời hay thói quen.\n\n**Cùng be + V-ing, từ chỉ thời gian quyết định nghĩa.** Có từ chỉ **tương lai** (**tomorrow**, **next week**, **at 3 p.m. on Friday**) thì câu nói về **lịch hẹn đã sắp xếp**: **I'm meeting the recruiter at 3 p.m. tomorrow.** Bỏ **tomorrow** đi, người nghe sẽ hiểu là _tôi đang gặp người tuyển dụng ngay lúc này_. Chủ đề 16 (Future forms) nói kỹ cách dùng này.\n\nĐổi be sang quá khứ (**was/were**) hoặc tương lai (**will be**), V-ing vẫn mang nghĩa _đang_ tại đúng thời điểm đó: **I was coding at 8 p.m. yesterday.** / **This time tomorrow, I'll be doing my interview.** Hai dạng này học kỹ ở bài Past continuous và Future continuous.",
      table: {
        columns: ['Từ chỉ thời gian', 'Dạng', 'Nghĩa', 'Ví dụ'],
        rows: [
          [
            'now, at the moment, these days',
            'am/is/are + V-ing',
            'đang làm bây giờ, dạo này',
            "I'm reading a book about clean code at the moment.",
          ],
          [
            'tomorrow, next week, at 3 p.m. on Friday',
            'am/is/are + V-ing',
            'lịch hẹn tương lai đã chốt',
            "I'm meeting the recruiter at 3 p.m. tomorrow.",
          ],
          ['at 8 p.m. yesterday', 'was/were + V-ing', 'đang làm tại một lúc trong quá khứ', 'I was coding at 8 p.m. yesterday.'],
          [
            'this time tomorrow',
            'will be + V-ing',
            'sẽ đang làm tại một lúc trong tương lai',
            "This time tomorrow, I'll be doing my interview.",
          ],
        ],
      },
      examples: [
        {
          en: "I'm staying with my aunt this week.",
          vi: 'Tuần này tôi đang ở nhà dì tôi.',
          note: 'Tình huống tạm thời, không phải thói quen.',
        },
        { en: 'The weather is getting colder.', vi: 'Thời tiết đang trở lạnh dần.' },
        { en: 'Look! It is raining.', vi: 'Nhìn kìa! Trời đang mưa.' },
        {
          en: "I'm meeting the recruiter at 3 p.m. tomorrow.",
          vi: 'Ba giờ chiều mai tôi gặp người tuyển dụng.',
          note: 'Có "tomorrow" nên đây là lịch hẹn đã chốt, không phải việc đang làm.',
        },
      ],
    },
    {
      heading: 'Phủ định và câu hỏi',
      text: "**Phủ định**: thêm **not** sau **am/is/are**: **She is not working today.** = **She isn't working today.** Với **I** chỉ có **I am not** hoặc **I'm not** — tiếng Anh không có \"amn't\".\n\n**Câu hỏi yes/no**: đảo **am/is/are** lên trước chủ ngữ: **Are you listening?** — **Yes, I am.** / **No, I'm not.** **Is she working?** — **Yes, she is.** / **No, she isn't.**\n\n**Câu hỏi có từ để hỏi**: **What are you doing?**, **Where is he going?**\n\nKhông dùng **do/does** trong câu hỏi và phủ định của thì này: **Are you listening?** (không phải _Do you listening?_), **She isn't working.** (không phải _She doesn't working_).",
      examples: [
        { en: "She isn't working today.", vi: 'Hôm nay cô ấy không đi làm.' },
        { en: 'Are you listening to me?', vi: 'Bạn có đang nghe tôi nói không?' },
        {
          en: 'What are you doing?',
          vi: 'Bạn đang làm gì thế?',
          note: 'Từ để hỏi đứng trước, rồi đến are + chủ ngữ + V-ing.',
        },
      ],
    },
    {
      heading: 'Hiện tại đơn hay hiện tại tiếp diễn? Động từ chỉ trạng thái',
      text: 'Thì hiện tại đơn (present simple) nói thói quen, việc lặp lại và sự thật: **I usually walk to work.** Thì hiện tại tiếp diễn nói việc đang xảy ra hoặc tạm thời: **Today I am taking the bus.**\n\nMột số động từ chỉ trạng thái (state verbs) **không dùng ở dạng tiếp diễn**, vì chúng nói về suy nghĩ, cảm giác, sở hữu chứ không phải hành động: **know**, **like**, **want**, **need**, **believe**, **understand**, **remember**, **mean**, **belong**. Ta nói **I know the answer.**, **She wants a new phone.** — không nói _I am knowing_, _She is wanting_.\n\n**Have** nghĩa "có" cũng là động từ chỉ trạng thái (**I have a car.**), nhưng **have** nghĩa "ăn, uống" thì dùng tiếp diễn được: **I am having lunch.**',
      examples: [
        {
          en: 'I usually walk to work, but today I am taking the bus.',
          vi: 'Tôi thường đi bộ đi làm, nhưng hôm nay tôi đi xe buýt.',
          note: 'Thói quen dùng hiện tại đơn; hôm nay (tạm thời) dùng tiếp diễn.',
        },
        {
          en: 'I know the answer.',
          vi: 'Tôi biết câu trả lời.',
          note: 'know là động từ chỉ trạng thái: không dùng "am knowing".',
        },
        { en: "I don't understand this word.", vi: 'Tôi không hiểu từ này.' },
      ],
    },
  ],
  examples: [
    { en: 'I am waiting for the bus.', vi: 'Tôi đang đợi xe buýt.' },
    { en: 'She is making dinner right now.', vi: 'Cô ấy đang nấu bữa tối ngay bây giờ.', note: 'make → making: bỏ e.' },
    { en: 'The children are running in the park.', vi: 'Bọn trẻ đang chạy trong công viên.', note: 'run → running: gấp đôi n.' },
    { en: 'The cat is lying on the bed.', vi: 'Con mèo đang nằm trên giường.', note: 'lie → lying: ie → y.' },
    {
      en: "I'm staying with my aunt this week.",
      vi: 'Tuần này tôi đang ở nhà dì tôi.',
      note: 'Việc tạm thời quanh thời điểm này.',
    },
    { en: 'The weather is getting colder.', vi: 'Thời tiết đang trở lạnh dần.' },
    { en: "She isn't working today.", vi: 'Hôm nay cô ấy không đi làm.' },
    { en: 'Are you listening to me?', vi: 'Bạn có đang nghe tôi nói không?' },
    { en: 'I know the answer.', vi: 'Tôi biết câu trả lời.', note: 'know không dùng ở dạng tiếp diễn.' },
    {
      en: 'I usually walk to work, but today I am taking the bus.',
      vi: 'Tôi thường đi bộ đi làm, nhưng hôm nay tôi đi xe buýt.',
      note: 'Thói quen (walk) khác với việc tạm thời hôm nay (am taking).',
    },
  ],
  mistakes: [
    {
      wrong: 'I working now.',
      right: 'I am working now.',
      why: 'Tiếng Việt chỉ nói "đang làm", tiếng Anh phải có be: am/is/are + V-ing.',
    },
    {
      wrong: 'She is work today.',
      right: 'She is working today.',
      why: 'Đã có be thì động từ chính phải thêm -ing; không để nguyên mẫu.',
    },
    {
      wrong: 'They are runing in the park.',
      right: 'They are running in the park.',
      why: 'run có dạng phụ âm + nguyên âm + phụ âm nên gấp đôi n: running.',
    },
    {
      wrong: 'She is makeing dinner.',
      right: 'She is making dinner.',
      why: 'make tận cùng bằng e câm: bỏ e trước khi thêm -ing.',
    },
    {
      wrong: 'I am knowing the answer.',
      right: 'I know the answer.',
      why: 'know là động từ chỉ trạng thái, không dùng ở dạng tiếp diễn.',
    },
    {
      wrong: 'Does she working today?',
      right: 'Is she working today?',
      why: 'Câu hỏi của thì này đảo be, không mượn do/does.',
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
          text: 'She ___ dinner right now.',
          options: ['cooks', 'is cooking', 'cooking'],
          answer: 1,
          explain: '"Right now" chỉ việc đang xảy ra nên dùng "is cooking".',
        },
        {
          text: 'Look! The baby ___.',
          options: ['sleeps', 'is sleeping', 'sleeping'],
          answer: 1,
          explain: '"Look!" báo việc đang diễn ra ngay lúc nói: "is sleeping".',
        },
        {
          text: 'The children ___ in the park.',
          options: ['are running', 'are runing', 'running'],
          answer: 0,
          explain: 'Cần cả be "are" và dạng đúng "running" (gấp đôi n).',
        },
        {
          text: 'Tôi không hiểu câu này.',
          options: ['I am not understanding this sentence.', "I don't understand this sentence.", 'I not understand this sentence.'],
          answer: 1,
          explain: 'understand là động từ chỉ trạng thái nên dùng hiện tại đơn: "don\'t understand".',
        },
        {
          text: '___ you listening to me?',
          options: ['Do', 'Are', 'Is'],
          answer: 1,
          explain: 'Câu hỏi tiếp diễn đảo be lên trước chủ ngữ: "Are you listening?".',
        },
        {
          text: 'Tuần này tôi đang ở nhà dì tôi.',
          options: ['I staying with my aunt this week.', 'I am staying with my aunt this week.', 'I am stay with my aunt this week.'],
          answer: 1,
          explain: 'Cần đủ "am" và "staying": am/is/are + V-ing.',
        },
        {
          text: "He ___ today. He's sick.",
          options: ["isn't working", "doesn't working", 'not working'],
          answer: 0,
          explain: 'Phủ định là be + not + V-ing: "isn\'t working".',
        },
        {
          text: 'Look! It ___.',
          options: ['rains', 'is raining', 'raining'],
          answer: 1,
          explain: 'Việc đang xảy ra trước mắt: "is raining".',
        },
        {
          text: '"I\'m meeting the recruiter tomorrow." nghĩa là gì?',
          options: [
            'Tôi đang gặp người tuyển dụng ngay lúc này.',
            'Mai tôi gặp người tuyển dụng (đã hẹn trước).',
            'Tôi thường gặp người tuyển dụng.',
          ],
          answer: 1,
          explain: 'Có "tomorrow" nên be + V-ing nói về lịch hẹn đã sắp xếp, không phải việc đang làm.',
        },
      ],
    },
    {
      id: 'gap-ing',
      title: 'Complete the sentences',
      instruction: 'Điền dạng đúng của động từ trong ngoặc: thì hiện tại tiếp diễn, hoặc hiện tại đơn nếu là động từ chỉ trạng thái.',
      kind: 'gap',
      items: [
        { text: 'I [am waiting] for the bus right now.', cue: '(wait)', explain: '"I" đi với "am", sau đó là V-ing.' },
        { text: 'She [is making] dinner.', cue: '(make)', explain: 'make bỏ e rồi thêm -ing: making.' },
        { text: 'The children [are running] in the park.', cue: '(run)', explain: 'run gấp đôi n: running; "the children" đi với "are".' },
        { text: 'The cat [is lying] on the bed.', cue: '(lie)', explain: 'lie đổi ie thành y: lying.' },
        {
          text: "He [is not working|isn't working] today.",
          cue: '(not work)',
          explain: 'Phủ định: is + not + working.',
        },
        { text: 'We [are staying] with my aunt this week.', cue: '(stay)', explain: 'Tình huống tạm thời: "are staying".' },
        { text: 'The weather [is getting] colder.', cue: '(get)', explain: 'Việc đang thay đổi: "is getting"; get gấp đôi t.' },
        { text: 'I [know] the answer.', cue: '(know)', explain: 'know là động từ chỉ trạng thái nên giữ hiện tại đơn.' },
        {
          text: 'I [am meeting] the recruiter at 3 p.m. tomorrow.',
          cue: '(meet)',
          explain: 'Lịch hẹn đã chốt (có giờ, có "tomorrow"): am meeting.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về thì hiện tại tiếp diễn. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'I working in a coffee shop this month.',
          answers: ['I am working in a coffee shop this month.', "I'm working in a coffee shop this month."],
          explain: 'Thiếu be: "I am working".',
        },
        {
          wrong: 'She is make dinner right now.',
          answers: ['She is making dinner right now.', "She's making dinner right now."],
          explain: 'Sau be phải là V-ing: "making" (bỏ e).',
        },
        {
          wrong: 'They are runing in the park.',
          answers: ['They are running in the park.'],
          explain: 'run gấp đôi n trước -ing: running.',
        },
        {
          wrong: 'He not listening to the teacher.',
          answers: ['He is not listening to the teacher.', "He isn't listening to the teacher.", "He's not listening to the teacher."],
          explain: 'Thiếu be trong câu phủ định: "is not listening".',
        },
        {
          wrong: 'I am wanting a cup of tea.',
          answers: ['I want a cup of tea.'],
          explain: 'want là động từ chỉ trạng thái, dùng hiện tại đơn: "want".',
        },
        {
          wrong: 'Does she working today?',
          answers: ['Is she working today?'],
          explain: 'Câu hỏi tiếp diễn đảo be: "Is she working?".',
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
          text: 'She is working today.',
          cue: 'phủ định',
          answers: ['She is not working today.', "She isn't working today.", "She's not working today."],
          explain: 'Thêm not sau "is"; có thể viết tắt "isn\'t".',
        },
        {
          text: 'You are listening to me.',
          cue: 'câu hỏi',
          answers: ['Are you listening to me?'],
          explain: 'Đảo "are" lên trước chủ ngữ "you".',
        },
        {
          text: 'He is reading a book.',
          cue: 'they',
          answers: ['They are reading a book.'],
          explain: 'Đổi chủ ngữ thành "they" thì be đổi thành "are".',
        },
        {
          text: 'The children are sleeping.',
          cue: 'phủ định',
          answers: ['The children are not sleeping.', "The children aren't sleeping."],
          explain: 'Thêm not sau "are"; viết tắt là "aren\'t".',
        },
        {
          text: 'I am waiting for the bus.',
          cue: 'he',
          answers: ['He is waiting for the bus.', "He's waiting for the bus."],
          explain: 'Đổi "I am" thành "he is"; V-ing giữ nguyên.',
        },
        {
          text: 'She is cooking dinner.',
          cue: 'at the moment',
          answers: [
            'She is cooking dinner at the moment.',
            'At the moment, she is cooking dinner.',
            'At the moment she is cooking dinner.',
          ],
          explain: 'Cụm chỉ thời gian đứng cuối câu (hoặc đầu câu, có dấu phẩy).',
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
          id: 'what-is-happening',
          task: 'Viết 3–4 câu tả việc đang diễn ra ngay lúc này ở nơi bạn đang ngồi. Dùng am/is/are + V-ing và ít nhất một câu phủ định.',
          target: 'present continuous: am/is/are + verb-ing',
          model:
            'I am sitting at my desk. My sister is listening to music in her room. My parents are not at home, so I am cooking dinner.',
        },
        {
          id: 'this-week',
          task: 'Viết 3–4 câu về tuần này: một việc tạm thời bạn đang làm, một việc đang thay đổi, và một câu với động từ chỉ trạng thái (know, like, want…) ở hiện tại đơn.',
          target: 'present continuous for temporary and changing situations; state verbs in the present simple',
          model: 'I am staying with my aunt this week. The weather is getting colder. I know her very well, and I like her new apartment.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Present continuous (I am working)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-continuous-i-am-working',
    },
    {
      label: 'British Council LearnEnglish Teens — Present continuous',
      url: 'https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/present-continuous',
    },
    {
      label: 'Perfect English Grammar — The present continuous tense',
      url: 'https://www.perfect-english-grammar.com/present-continuous.html',
    },
  ],
  ipa,
}
