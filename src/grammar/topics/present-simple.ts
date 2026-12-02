import type { GrammarTopic } from '../types'
import { ipa } from './present-simple.ipa'

export const presentSimple: GrammarTopic = {
  id: 'present-simple',
  summary:
    'Thì hiện tại đơn diễn tả thói quen, lịch trình, sự thật và điều luôn đúng; động từ thêm -s/-es ở ngôi thứ ba số ít, còn câu hỏi và phủ định dùng do/does với động từ nguyên mẫu.',
  theory: [
    {
      heading: 'Dùng khi nào: thói quen, lịch trình, sự thật',
      text: 'Thì hiện tại đơn (present simple) dùng cho:\n\n- **Thói quen, việc lặp lại**: **I walk to work every day.**\n- **Lịch trình, thời gian biểu**: **The train leaves at seven.**\n- **Sự thật, điều luôn đúng**: **Water boils at one hundred degrees Celsius.**\n- **Sở thích, cảm giác, trạng thái lâu dài**: **She likes tea.**, **They live in a small town.**\n\nTiếng Việt không chia động từ theo chủ ngữ: _tôi làm_ và _cô ấy làm_ đều dùng "làm". Tiếng Anh thì đổi: **I work** nhưng **she works**. Đây là chỗ người Việt hay quên nhất.\n\nTừ chỉ thời gian hay đi với thì này: **every day**, **every morning**, **on Mondays**, **at night**, **usually**, **often**, **sometimes**, **never**. Vị trí của trạng từ tần suất (adverb of frequency) được học ở bài trật tự từ; ở đây chỉ cần nhớ chúng rất hay đi với thì hiện tại đơn.',
      table: {
        columns: ['Cách dùng', 'Ví dụ'],
        rows: [
          ['Thói quen', 'I drink tea every morning.'],
          ['Lịch trình', 'The train leaves at seven.'],
          ['Sự thật', 'The sun rises in the east.'],
          ['Sở thích, trạng thái', 'She likes tea.'],
        ],
      },
      examples: [
        { en: 'I usually get up at seven.', vi: 'Tôi thường dậy lúc bảy giờ.', note: 'Thói quen hằng ngày.' },
        { en: 'The sun rises in the east.', vi: 'Mặt trời mọc ở hướng đông.', note: 'Một sự thật luôn đúng.' },
        { en: 'My parents live in a small town.', vi: 'Bố mẹ tôi sống ở một thị trấn nhỏ.' },
      ],
    },
    {
      heading: 'Khẳng định: thêm -s hoặc -es ở ngôi thứ ba số ít',
      text: 'Ở ngôi thứ ba số ít (third person singular), chỉ chủ ngữ **he, she, it** (và danh từ số ít như **my brother**, **Anna**) mới thêm đuôi vào động từ. **I, you, we, they** giữ động từ nguyên mẫu.\n\nQuy tắc viết:\n\n- Phần lớn động từ thêm **-s**: **work → works**, **live → lives**, **play → plays**.\n- Các động từ thông dụng tận cùng bằng **-s, -sh, -ch, -x, -o** thêm **-es**: **watch → watches**, **go → goes**, **do → does**.\n- Động từ tận cùng bằng **phụ âm + y** đổi **y → i** rồi thêm **-es**: **study → studies**, **carry → carries**. Nếu trước **y** là nguyên âm thì chỉ thêm **-s**: **play → plays**.\n- **have → has**. Riêng **be** có dạng am/is/are, học ở bài động từ to be.\n\nĐuôi -s được đọc là /s/, /z/ hay /ɪz/ tùy âm cuối, nhưng khi viết thì luôn phải có.',
      table: {
        columns: ['Quy tắc', 'Động từ', 'Ngôi thứ ba số ít'],
        rows: [
          ['Phần lớn: thêm -s', 'work, live, play', 'works, lives, plays'],
          ['Tận cùng -s, -sh, -ch, -x, -o: thêm -es', 'watch, go, do', 'watches, goes, does'],
          ['Phụ âm + y: đổi y thành i rồi thêm -es', 'study, carry', 'studies, carries'],
          ['Nguyên âm + y: chỉ thêm -s', 'play, stay', 'plays, stays'],
          ['Bất quy tắc', 'have', 'has'],
        ],
      },
      examples: [
        { en: 'She works in a hospital.', vi: 'Cô ấy làm việc ở bệnh viện.' },
        { en: 'He watches television after dinner.', vi: 'Anh ấy xem truyền hình sau bữa tối.', note: '-ch + es → watches.' },
        { en: 'Mary studies at a small school.', vi: 'Mary học ở một ngôi trường nhỏ.', note: 'Phụ âm + y → ies.' },
      ],
    },
    {
      heading: "Phủ định: don't / doesn't + động từ nguyên mẫu",
      text: "Câu phủ định: **S + do/does + not + động từ nguyên mẫu (base verb)**. Viết tắt là **don't** (I, you, we, they) và **doesn't** (he, she, it).\n\n- **I don't drink coffee at night.**\n- **She doesn't like tea.** (không phải _doesn't likes_)\n- **They don't work on Sundays.**\n\nSau **don't/doesn't**, động từ **luôn ở dạng nguyên mẫu**, không thêm -s. Đây là lỗi rất hay gặp: _She doesn't likes tea_ sai, vì -s đã nằm trong **does**.\n\nCũng không thêm **be** trước động từ thường: _I am work_ sai, chỉ cần **I work**.",
      table: {
        columns: ['Câu', 'I / you / we / they', 'he / she / it'],
        rows: [
          ['Khẳng định', 'work', 'works'],
          ['Phủ định', "don't work", "doesn't work"],
          ['Câu hỏi yes/no', 'Do ... work?', 'Does ... work?'],
          ['Trả lời ngắn', "Yes, I do. / No, I don't.", "Yes, she does. / No, she doesn't."],
        ],
      },
      examples: [
        { en: "I don't drink coffee at night.", vi: 'Tôi không uống cà phê vào buổi tối.' },
        { en: "She doesn't like tea.", vi: 'Cô ấy không thích trà.', note: 'Sau "doesn\'t" dùng "like", không thêm -s.' },
        { en: "They don't work on Sundays.", vi: 'Họ không làm việc vào Chủ nhật.' },
      ],
    },
    {
      heading: 'Câu hỏi yes/no và trả lời ngắn',
      text: "Câu hỏi yes/no: **Do/Does + S + động từ nguyên mẫu?** Dùng **do** với I, you, we, they; **does** với he, she, it.\n\n- **Do you work on Saturdays?** — **Yes, I do.** / **No, I don't.**\n- **Does he speak English?** — **Yes, he does.** / **No, he doesn't.**\n\nTrong câu hỏi, động từ chính **không thêm -s**: **Does he work?** (không phải _Does he works?_). Câu trả lời ngắn cũng không lặp động từ chính: **Yes, I do.**, không nói _Yes, I work._\n\nCâu hỏi có từ để hỏi (what, where, when...) cũng theo mẫu này; bài câu hỏi sẽ học kỹ hơn.",
      examples: [
        { en: 'Do you live near here?', vi: 'Bạn sống gần đây không?' },
        { en: 'Does Anna work here?', vi: 'Anna làm việc ở đây à?' },
        { en: 'Yes, she does.', vi: 'Vâng, đúng vậy.', note: 'Trả lời ngắn dùng "does", không lặp "works".' },
      ],
    },
  ],
  examples: [
    { en: 'I work in a bank.', vi: 'Tôi làm việc ở ngân hàng.' },
    { en: 'Water boils at one hundred degrees Celsius.', vi: 'Nước sôi ở một trăm độ C.', note: 'Sự thật luôn đúng.' },
    { en: 'She works from home on Fridays.', vi: 'Cô ấy làm việc ở nhà vào thứ Sáu.', note: 'Chủ ngữ số ít nên "work" thêm -s.' },
    { en: 'My brother watches the news every evening.', vi: 'Anh trai tôi xem tin tức mỗi tối.', note: '-ch + es → watches.' },
    { en: 'Anna studies English at night.', vi: 'Anna học tiếng Anh vào buổi tối.', note: 'Phụ âm + y → ies.' },
    {
      en: 'He plays soccer with his friends on Sundays.',
      vi: 'Anh ấy chơi bóng đá với bạn bè vào Chủ nhật.',
      note: 'Trước y là nguyên âm nên chỉ thêm -s.',
    },
    { en: "We don't eat meat.", vi: 'Chúng tôi không ăn thịt.' },
    { en: "She doesn't like tea.", vi: 'Cô ấy không thích trà.', note: 'Sau "doesn\'t" là động từ nguyên mẫu.' },
    { en: 'Do you work on Saturdays?', vi: 'Bạn có làm việc vào thứ Bảy không?' },
    { en: 'Does your father drive to work?', vi: 'Bố bạn có lái xe đi làm không?', note: 'Sau "does" dùng "drive", không thêm -s.' },
  ],
  mistakes: [
    {
      wrong: 'She work in a bank.',
      right: 'She works in a bank.',
      why: 'Chủ ngữ ngôi thứ ba số ít (she) phải thêm -s vào động từ. Tiếng Việt không đổi động từ nên người học hay quên.',
    },
    {
      wrong: 'Does he works here?',
      right: 'Does he work here?',
      why: 'Sau trợ động từ (auxiliary verb) "does", động từ chính ở dạng nguyên mẫu, không thêm -s.',
    },
    {
      wrong: "She doesn't likes tea.",
      right: "She doesn't like tea.",
      why: 'Sau "doesn\'t" dùng động từ nguyên mẫu. -s đã nằm trong "does", không thêm lần nữa.',
    },
    {
      wrong: 'I am work in a bank.',
      right: 'I work in a bank.',
      why: 'Không thêm be trước động từ thường. Tiếng Việt nói "tôi làm việc" không có "là", tiếng Anh cũng không cần "am".',
    },
    {
      wrong: "He don't watch television.",
      right: "He doesn't watch television.",
      why: 'Chủ ngữ he/she/it dùng "doesn\'t", không dùng "don\'t".',
    },
    {
      wrong: 'My sister study English.',
      right: 'My sister studies English.',
      why: 'Động từ tận cùng bằng phụ âm + y đổi y thành i rồi thêm -es: study → studies.',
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
          text: 'She ___ in a bank.',
          options: ['work', 'works', 'working'],
          answer: 1,
          explain: '"She" là ngôi thứ ba số ít nên động từ thêm -s: works.',
        },
        {
          text: 'He ___ television every evening.',
          options: ['watch', 'watches', 'watching'],
          answer: 1,
          explain: 'Động từ tận cùng -ch thêm -es: watch → watches.',
        },
        {
          text: 'My sister ___ English at school.',
          options: ['study', 'studies', 'studying'],
          answer: 1,
          explain: 'Phụ âm + y đổi thành -ies: study → studies.',
        },
        {
          text: 'They ___ in a small apartment.',
          options: ['live', 'lives', 'living'],
          answer: 0,
          explain: '"They" đi với động từ nguyên mẫu: live.',
        },
        {
          text: 'Nước sôi ở một trăm độ C.',
          options: [
            'Water boil at one hundred degrees Celsius.',
            'Water boils at one hundred degrees Celsius.',
            'Water is boil at one hundred degrees Celsius.',
          ],
          answer: 1,
          explain: '"Water" là số ít nên dùng "boils"; không thêm "is" trước động từ thường.',
        },
        {
          text: 'Cô ấy không thích trà.',
          options: ["She doesn't like tea.", "She doesn't likes tea.", "She don't like tea."],
          answer: 0,
          explain: 'Chủ ngữ "she" dùng "doesn\'t", sau đó là "like" nguyên mẫu.',
        },
        {
          text: 'Bạn có làm việc vào thứ Bảy không?',
          options: ['Do you work on Saturdays?', 'Does you work on Saturdays?', 'Do you works on Saturdays?'],
          answer: 0,
          explain: 'Chủ ngữ "you" dùng "do"; sau "do" là "work" nguyên mẫu.',
        },
        {
          text: '___ your brother play soccer?',
          options: ['Do', 'Does', 'Is'],
          answer: 1,
          explain: '"Your brother" là số ít nên dùng "does"; sau đó là "play" nguyên mẫu.',
        },
      ],
    },
    {
      id: 'gap-verb-form',
      title: 'Complete with the correct verb form',
      instruction: 'Điền dạng đúng của động từ trong ngoặc.',
      kind: 'gap',
      items: [
        { text: 'My father [works] in a hospital.', cue: '(work)', explain: 'Chủ ngữ số ít "my father" nên thêm -s.' },
        { text: 'She [watches] the news every evening.', cue: '(watch)', explain: '-ch + es → watches.' },
        { text: 'He [goes] to work by bus.', cue: '(go)', explain: '-o + es → goes.' },
        { text: 'Anna [studies] English at night.', cue: '(study)', explain: 'Phụ âm + y → ies.' },
        { text: 'My brother [plays] the piano.', cue: '(play)', explain: 'Trước y là nguyên âm nên chỉ thêm -s.' },
        { text: 'She [has] two cats.', cue: '(have)', explain: '"Have" bất quy tắc: he/she/it has.' },
        {
          text: '[Does] your brother drive to work?',
          cue: '(do)',
          explain: 'Câu hỏi với chủ ngữ số ít dùng "does"; sau đó là "drive" nguyên mẫu.',
        },
        {
          text: "She [doesn't like|does not like] tea.",
          cue: '(not like)',
          explain: 'Phủ định với "she" dùng "doesn\'t", sau đó là "like" nguyên mẫu.',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về thì hiện tại đơn. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        { wrong: 'She work in a bank.', answers: ['She works in a bank.'], explain: 'Chủ ngữ "she" phải đi với "works".' },
        {
          wrong: 'He watch television every evening.',
          answers: ['He watches television every evening.'],
          explain: 'Chủ ngữ "he" nên "watch" thêm -es thành "watches".',
        },
        {
          wrong: 'Does he works in a bank?',
          answers: ['Does he work in a bank?'],
          explain: 'Sau "does" dùng động từ nguyên mẫu "work", không thêm -s.',
        },
        {
          wrong: "She doesn't likes tea.",
          answers: ["She doesn't like tea.", 'She does not like tea.'],
          explain: 'Sau "doesn\'t" dùng "like" nguyên mẫu.',
        },
        {
          wrong: 'I am work in a bank.',
          answers: ['I work in a bank.'],
          explain: 'Không thêm "am" trước động từ thường "work".',
        },
        {
          wrong: 'My sister study English at school.',
          answers: ['My sister studies English at school.'],
          explain: 'Phụ âm + y đổi thành -ies: study → studies.',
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
          text: 'I work in a bank.',
          cue: 'she',
          answers: ['She works in a bank.'],
          explain: 'Đổi chủ ngữ thành "she" thì động từ thêm -s: works.',
        },
        {
          text: 'He watches the news every evening.',
          cue: 'phủ định',
          answers: ["He doesn't watch the news every evening.", 'He does not watch the news every evening.'],
          explain: 'Phủ định: "doesn\'t" + động từ nguyên mẫu "watch".',
        },
        {
          text: 'They like tea.',
          cue: 'câu hỏi',
          answers: ['Do they like tea?'],
          explain: 'Câu hỏi yes/no: "Do" + "they" + động từ nguyên mẫu.',
        },
        {
          text: 'She studies English.',
          cue: 'câu hỏi',
          answers: ['Does she study English?'],
          explain: 'Câu hỏi với "she" dùng "Does", sau đó "study" nguyên mẫu (bỏ -ies).',
        },
        {
          text: 'My brother plays soccer.',
          cue: 'phủ định',
          answers: ["My brother doesn't play soccer.", 'My brother does not play soccer.'],
          explain: 'Chủ ngữ số ít dùng "doesn\'t", sau đó là "play" nguyên mẫu.',
        },
        {
          text: 'We go to school by bus.',
          cue: 'he',
          answers: ['He goes to school by bus.'],
          explain: 'Đổi sang "he" thì "go" thêm -es thành "goes".',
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
          task: 'Viết 2–3 câu về thói quen hằng ngày của bạn. Dùng thì hiện tại đơn và ít nhất hai từ chỉ thời gian hoặc tần suất như every day, on Mondays, usually.',
          target: 'present simple for habits and routines',
          model: 'I get up at seven every day. I usually walk to school, and I study English in the evening.',
        },
        {
          id: 'a-family-member',
          task: "Viết 2–3 câu về một người trong gia đình. Dùng ngôi thứ ba số ít, có ít nhất một động từ thêm -s/-es và một câu phủ định với doesn't.",
          target: "present simple, third person singular: -s, -es, -ies; doesn't + base verb",
          model: "My brother works in a small store. He watches the news every evening, but he doesn't like sports.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'British Council LearnEnglish — Present simple',
      url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple',
    },
    {
      label: 'British Council LearnEnglish Teens — Present simple',
      url: 'https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/present-simple',
    },
    {
      label: 'Perfect English Grammar — The present simple tense',
      url: 'https://www.perfect-english-grammar.com/present-simple.html',
    },
  ],
  ipa,
}
