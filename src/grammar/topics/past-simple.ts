import type { GrammarTopic } from '../types'
import { ipa } from './past-simple.ipa'

export const pastSimple: GrammarTopic = {
  id: 'past-simple',
  summary:
    'Thì quá khứ đơn dùng cho việc đã xảy ra và kết thúc trong quá khứ: động từ có quy tắc thêm -ed, động từ bất quy tắc đổi dạng, còn phủ định và câu hỏi dùng did + động từ nguyên mẫu.',
  theory: [
    {
      heading: 'Khẳng định: thêm -ed vào động từ có quy tắc',
      text: 'Thì quá khứ đơn (past simple) dùng cho việc **đã xảy ra và kết thúc** trong quá khứ. Với động từ có quy tắc (regular verb), thêm **-ed** vào động từ nguyên mẫu, và dạng này **giống nhau ở mọi chủ ngữ**: **I worked**, **she worked**, **they worked**. Khác với hiện tại đơn, không có -s ở ngôi thứ ba.\n\nQuy tắc viết:\n\n- Phần lớn động từ thêm **-ed**: **work → worked**, **watch → watched**.\n- Động từ tận cùng bằng **-e** chỉ thêm **-d**: **live → lived**, **like → liked**.\n- **Phụ âm + y**: đổi **y → i** rồi thêm **-ed**: **study → studied**, **carry → carried**.\n- **Nguyên âm + y**: giữ **y**, thêm **-ed**: **play → played**, **stay → stayed**.\n- Động từ một âm tiết tận cùng bằng **một nguyên âm + một phụ âm** (trừ **w, x, y**): gấp đôi phụ âm rồi thêm **-ed**: **stop → stopped**, **plan → planned**.\n\nĐộng từ dài hơn không gấp đôi nếu trọng âm không ở âm tiết cuối: **visit → visited**, **open → opened**.',
      table: {
        columns: ['Quy tắc', 'Động từ', 'Quá khứ đơn'],
        rows: [
          ['Phần lớn: thêm -ed', 'work, watch', 'worked, watched'],
          ['Tận cùng -e: thêm -d', 'live, like', 'lived, liked'],
          ['Phụ âm + y: y → i + ed', 'study, carry', 'studied, carried'],
          ['Nguyên âm + y: thêm -ed', 'play, stay', 'played, stayed'],
          ['Một nguyên âm + một phụ âm (trừ w, x, y): gấp đôi phụ âm', 'stop, plan', 'stopped, planned'],
          ['Từ dài, trọng âm không ở cuối: chỉ thêm -ed', 'visit, open', 'visited, opened'],
        ],
      },
      examples: [
        {
          en: 'She lived in a small apartment last year.',
          vi: 'Năm ngoái cô ấy sống ở một căn hộ nhỏ.',
          note: '"Live" tận cùng bằng -e nên chỉ thêm -d.',
        },
        {
          en: 'They stopped at a coffee shop on the way home.',
          vi: 'Họ dừng ở một quán cà phê trên đường về nhà.',
          note: '"Stop" gấp đôi p: stopped.',
        },
        {
          en: 'We studied English together after school.',
          vi: 'Chúng tôi học tiếng Anh cùng nhau sau giờ học.',
          note: 'Phụ âm + y → studied.',
        },
      ],
    },
    {
      heading: 'Cách đọc -ed: /t/, /d/, /ɪd/',
      text: 'Đuôi **-ed** có ba cách đọc, tùy **âm cuối** của động từ. Điều quan trọng nhất với người Việt: **-ed không phải lúc nào cũng thêm một âm tiết**. **Worked** đọc là /wərkt/ (một âm tiết), không phải "work-ed".\n\n- Sau âm **/t/** hoặc **/d/**: đọc là **/ɪd/** và thêm một âm tiết: **want → wanted**, **need → needed**.\n- Sau âm **vô thanh** (voiceless) như /p/, /k/, /s/, /ʃ/, /tʃ/, /f/, /θ/: đọc là **/t/**: **stop → stopped**, **work → worked**, **watch → watched**.\n- Sau âm **hữu thanh** (voiced) như /b/, /g/, /v/, /z/, /m/, /n/, /l/, /r/ và các nguyên âm: đọc là **/d/**: **play → played**, **live → lived**, **study → studied**.',
      table: {
        columns: ['Âm cuối của động từ', 'Đọc -ed là', 'Ví dụ'],
        rows: [
          ['/t/ hoặc /d/', '/ɪd/', 'wanted, needed'],
          ['/p/, /k/, /s/, /ʃ/, /tʃ/, /f/, /θ/', '/t/', 'stopped, worked, watched'],
          ['Hữu thanh khác và nguyên âm', '/d/', 'played, lived, studied'],
        ],
      },
      examples: [
        {
          en: 'I worked late last night.',
          vi: 'Tối qua tôi làm việc muộn.',
          note: '"Worked" đọc là /wərkt/, chỉ một âm tiết.',
        },
        { en: 'We played tennis on Sunday.', vi: 'Chúng tôi chơi quần vợt vào Chủ nhật.', note: '"Played" đọc là /pleɪd/.' },
        {
          en: 'She wanted a new phone.',
          vi: 'Cô ấy muốn một chiếc điện thoại mới.',
          note: 'Sau âm /t/, "-ed" đọc là /ɪd/: /ˈwɔntɪd/.',
        },
      ],
    },
    {
      heading: 'Động từ bất quy tắc và was/were',
      text: 'Nhiều động từ thông dụng là động từ bất quy tắc (irregular verb): dạng quá khứ **không thêm -ed** mà đổi hẳn, nên phải học thuộc. Vài động từ hay gặp:\n\n**go → went**, **have → had**, **see → saw**, **get → got**, **make → made**, **come → came**, **take → took**, **buy → bought**, **eat → ate**, **write → wrote**, **do → did**, **say → said**.\n\nCác động từ hay gặp khác: **think → thought**, **give → gave**, **know → knew**, **drink → drank**, **sleep → slept**, **run → ran**, **tell → told**, **find → found**.\n\nRiêng **be** có hai dạng quá khứ: **I / he / she / it was**, **you / we / they were**. Không dùng "did" với be.\n\nĐừng thêm -ed vào động từ bất quy tắc: _goed_, _buyed_, _eated_ đều sai.',
      table: {
        columns: ['Nguyên mẫu', 'Quá khứ đơn', 'Ví dụ'],
        rows: [
          ['go', 'went', 'I went home early.'],
          ['have', 'had', 'She had a long day.'],
          ['see', 'saw', 'We saw a movie.'],
          ['get', 'got', 'He got a new bike.'],
          ['make', 'made', 'My mother made dinner.'],
          ['come', 'came', 'They came late.'],
          ['take', 'took', 'I took the bus.'],
          ['buy', 'bought', 'She bought a phone.'],
          ['eat', 'ate', 'We ate at home.'],
          ['write', 'wrote', 'He wrote a letter.'],
          ['do', 'did', 'I did my homework.'],
          ['say', 'said', 'She said hello.'],
        ],
      },
      examples: [
        {
          en: 'We went to the beach last summer.',
          vi: 'Mùa hè năm ngoái chúng tôi đi biển.',
          note: '"Go" bất quy tắc: went.',
        },
        {
          en: 'She had a long day yesterday.',
          vi: 'Hôm qua cô ấy có một ngày dài.',
          note: '"Have" bất quy tắc: had.',
        },
        { en: 'They were at home all day.', vi: 'Họ ở nhà cả ngày.', note: '"They" đi với "were".' },
      ],
    },
    {
      heading: 'Phủ định và câu hỏi: did + động từ nguyên mẫu',
      text: "Câu phủ định và câu hỏi dùng trợ động từ (auxiliary verb) **did** cho **mọi chủ ngữ**. Động từ chính trở về **nguyên mẫu** — không dùng dạng quá khứ.\n\n- **Phủ định**: **S + did not (didn't) + động từ nguyên mẫu**: **I didn't go.**, **She didn't go.**\n- **Câu hỏi yes/no**: **Did + S + động từ nguyên mẫu?**: **Did you go?**, **Did she go?**\n- **Trả lời ngắn**: **Yes, I did.** / **No, I didn't.**\n\nVì quá khứ đã nằm trong **did**, không chia động từ lần nữa: **I didn't go** (không phải _didn't went_), **Did you see it?** (không phải _Did you saw it?_).\n\nVới **be** thì không dùng did: phủ định là **was not / were not** (viết tắt **wasn't / weren't**), câu hỏi đảo **was/were** lên trước chủ ngữ: **Was she at home?**",
      table: {
        columns: ['Câu', 'Công thức', 'Ví dụ'],
        rows: [
          ['Khẳng định', 'S + V-ed / V2', 'I worked late.'],
          ['Phủ định', "S + didn't + V", "I didn't work late."],
          ['Câu hỏi yes/no', 'Did + S + V?', 'Did you work late?'],
          ['Trả lời ngắn', "Yes, S + did. / No, S + didn't.", 'Yes, I did.'],
          ['Khẳng định với be', 'S + was/were', 'She was at home.'],
          ['Phủ định với be', "S + wasn't/weren't", "She wasn't at home."],
          ['Câu hỏi với be', 'Was/Were + S?', 'Was she at home?'],
        ],
      },
      examples: [
        {
          en: "I didn't go to work yesterday.",
          vi: 'Hôm qua tôi không đi làm.',
          note: 'Sau "didn\'t" dùng "go", không dùng "went".',
        },
        {
          en: 'Did you see the movie last night?',
          vi: 'Tối qua bạn có xem bộ phim đó không?',
          note: 'Sau "Did" dùng "see", không dùng "saw".',
        },
        {
          en: "She wasn't at home last night.",
          vi: 'Tối qua cô ấy không ở nhà.',
          note: 'Với be dùng "wasn\'t", không dùng "didn\'t".',
        },
      ],
    },
    {
      heading: 'Dùng khi nào: việc đã xong, chuỗi sự việc, thói quen cũ',
      text: 'Thì quá khứ đơn dùng cho:\n\n- **Việc đã xảy ra và kết thúc ở một thời điểm trong quá khứ**, nhất là khi có thời gian xác định: **yesterday**, **last week**, **last summer**, **two days ago**, **this morning**. Ví dụ: **I saw her yesterday.**\n- **Chuỗi sự việc trong một câu chuyện**, kể theo thứ tự: **I woke up, made coffee, and went to work.** Các việc nối tiếp nhau, tất cả ở quá khứ đơn.\n- **Thói quen trong quá khứ**, việc thường làm khi còn nhỏ hoặc trong một giai đoạn cũ: **When I was a child, I played soccer every day.**\n\nNếu hành động đang diễn ra giữa một việc khác trong quá khứ thì dùng quá khứ tiếp diễn (past continuous, bài 13); nếu việc còn liên quan đến hiện tại thì dùng hiện tại hoàn thành (present perfect, bài 14).',
      examples: [
        { en: 'I saw her yesterday.', vi: 'Hôm qua tôi gặp cô ấy.', note: '"Yesterday" là thời gian đã kết thúc.' },
        { en: 'We met two days ago.', vi: 'Chúng tôi gặp nhau hai ngày trước.', note: '"Ago" đi với quá khứ đơn.' },
        {
          en: 'When I was a child, I played soccer every day.',
          vi: 'Khi còn nhỏ, tôi chơi bóng đá mỗi ngày.',
          note: 'Thói quen trong quá khứ.',
        },
      ],
    },
  ],
  examples: [
    { en: 'I worked in a small coffee shop last summer.', vi: 'Mùa hè năm ngoái tôi làm ở một quán cà phê nhỏ.' },
    { en: 'She studied English for two years.', vi: 'Cô ấy học tiếng Anh trong hai năm.' },
    { en: 'The bus stopped near my house.', vi: 'Xe buýt dừng gần nhà tôi.', note: '"Stop" gấp đôi p: stopped.' },
    { en: 'We played soccer after school.', vi: 'Chúng tôi chơi bóng đá sau giờ học.' },
    { en: 'I went to the beach with my family last week.', vi: 'Tuần trước tôi đi biển với gia đình.' },
    { en: 'She bought a new phone yesterday.', vi: 'Hôm qua cô ấy mua một chiếc điện thoại mới.', note: '"Buy" bất quy tắc: bought.' },
    { en: 'He got a new bike for his birthday.', vi: 'Anh ấy được một chiếc xe đạp mới vào sinh nhật.', note: '"Get" bất quy tắc: got.' },
    { en: "I didn't eat breakfast this morning.", vi: 'Sáng nay tôi không ăn sáng.', note: 'Sau "didn\'t" dùng "eat" nguyên mẫu.' },
    {
      en: 'Did you finish your homework?',
      vi: 'Bạn đã làm xong bài tập chưa?',
      note: 'Câu hỏi: "Did" + chủ ngữ + động từ nguyên mẫu.',
    },
    { en: 'We were at home all day.', vi: 'Chúng tôi ở nhà cả ngày.', note: '"We" đi với "were".' },
  ],
  mistakes: [
    {
      wrong: 'Yesterday I go to school.',
      right: 'Yesterday I went to school.',
      why: 'Có "yesterday" thì phải dùng quá khứ. Tiếng Việt không đổi động từ nên người học hay quên chia: go → went.',
    },
    {
      wrong: "I didn't went to the party.",
      right: "I didn't go to the party.",
      why: 'Sau "didn\'t" dùng động từ nguyên mẫu. Quá khứ đã nằm trong "did", không dùng "went" lần nữa.',
    },
    {
      wrong: 'Did you saw the movie?',
      right: 'Did you see the movie?',
      why: 'Sau trợ động từ "Did" dùng động từ nguyên mẫu "see", không dùng "saw".',
    },
    {
      wrong: 'She buyed a new phone yesterday.',
      right: 'She bought a new phone yesterday.',
      why: '"Buy" là động từ bất quy tắc: buy → bought. Không thêm -ed thành "buyed".',
    },
    {
      wrong: 'They was at home all day.',
      right: 'They were at home all day.',
      why: '"You", "we", "they" đi với "were"; chỉ "I", "he", "she", "it" đi với "was".',
    },
    {
      wrong: 'The bus stoped near my house.',
      right: 'The bus stopped near my house.',
      why: '"Stop" có một âm tiết, tận cùng bằng một nguyên âm + một phụ âm, nên gấp đôi p: stopped. Nhớ thêm: "stopped" đọc là /stɑpt/, một âm tiết, không đọc "stop-ped".',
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
          text: 'Yesterday I ___ to the market with my mother.',
          options: ['go', 'went', 'goed'],
          answer: 1,
          explain: '"Go" bất quy tắc: go → went; không thêm -ed.',
        },
        {
          text: 'She ___ TV after dinner last night.',
          options: ['watch', 'watched', 'watching'],
          answer: 1,
          explain: '"Last night" chỉ quá khứ, động từ có quy tắc thêm -ed: watched.',
        },
        {
          text: 'We ___ at home yesterday.',
          options: ['was', 'were', 'did'],
          answer: 1,
          explain: '"We" đi với "were".',
        },
        {
          text: 'He ___ not eat breakfast this morning.',
          options: ['did', 'do', 'was'],
          answer: 0,
          explain: 'Phủ định quá khứ: "did not" + động từ nguyên mẫu "eat".',
        },
        {
          text: '___ you see Anna yesterday?',
          options: ['Do', 'Did', 'Were'],
          answer: 1,
          explain: 'Câu hỏi quá khứ dùng "Did" + chủ ngữ + động từ nguyên mẫu.',
        },
        {
          text: 'Hôm qua tôi học bài ở nhà.',
          options: ['Yesterday I study at home.', 'Yesterday I studied at home.', 'Yesterday I studyed at home.'],
          answer: 1,
          explain: 'Phụ âm + y: study → studied.',
        },
        {
          text: 'Cô ấy không đến bữa tiệc.',
          options: ["She didn't came to the party.", "She didn't come to the party.", "She doesn't came to the party."],
          answer: 1,
          explain: 'Sau "didn\'t" dùng "come" nguyên mẫu, không dùng "came".',
        },
      ],
    },
    {
      id: 'choose-ed-sound',
      title: 'How does -ed sound?',
      instruction: 'Bấm loa để nghe, rồi chọn cách đọc đuôi -ed: /t/, /d/ hay /ɪd/.',
      kind: 'choose',
      items: [
        {
          text: '"worked": -ed đọc là ___',
          say: 'worked',
          options: ['/t/', '/d/', '/ɪd/'],
          answer: 0,
          explain: '"Worked" /wərkt/: âm cuối /k/ vô thanh nên -ed đọc /t/, chỉ một âm tiết.',
        },
        {
          text: '"played": -ed đọc là ___',
          say: 'played',
          options: ['/t/', '/d/', '/ɪd/'],
          answer: 1,
          explain: '"Played" /pleɪd/: sau nguyên âm, -ed đọc /d/.',
        },
        {
          text: '"wanted": -ed đọc là ___',
          say: 'wanted',
          options: ['/t/', '/d/', '/ɪd/'],
          answer: 2,
          explain: '"Wanted" /ˈwɔntɪd/: sau âm /t/, -ed đọc /ɪd/ và thêm một âm tiết.',
        },
        {
          text: '"laughed": -ed đọc là ___',
          say: 'laughed',
          options: ['/t/', '/d/', '/ɪd/'],
          answer: 0,
          explain: '"Laughed" /læft/: "gh" đọc là /f/ (vô thanh) nên -ed đọc /t/.',
        },
        {
          text: '"cleaned": -ed đọc là ___',
          say: 'cleaned',
          options: ['/t/', '/d/', '/ɪd/'],
          answer: 1,
          explain: '"Cleaned" /klind/: âm cuối /n/ hữu thanh nên -ed đọc /d/.',
        },
        {
          text: '"needed": -ed đọc là ___',
          say: 'needed',
          options: ['/t/', '/d/', '/ɪd/'],
          answer: 2,
          explain: '"Needed" /ˈnidɪd/: sau âm /d/, -ed đọc /ɪd/.',
        },
        {
          text: '"missed": -ed đọc là ___',
          say: 'missed',
          options: ['/t/', '/d/', '/ɪd/'],
          answer: 0,
          explain: '"Missed" /mɪst/: âm cuối /s/ vô thanh nên -ed đọc /t/.',
        },
        {
          text: '"lived": -ed đọc là ___',
          say: 'lived',
          options: ['/t/', '/d/', '/ɪd/'],
          answer: 1,
          explain: '"Lived" /lɪvd/: âm cuối /v/ hữu thanh nên -ed đọc /d/.',
        },
      ],
    },
    {
      id: 'gap-verb-form',
      title: 'Complete with the correct verb form',
      instruction: 'Điền dạng quá khứ đúng của động từ trong ngoặc.',
      kind: 'gap',
      items: [
        { text: 'I [worked] in a small coffee shop last summer.', cue: '(work)', explain: 'Động từ có quy tắc: work → worked.' },
        { text: 'She [studied] English for two years.', cue: '(study)', explain: 'Phụ âm + y → studied.' },
        { text: 'They [stopped] at the store on the way home.', cue: '(stop)', explain: 'Gấp đôi p rồi thêm -ed: stopped.' },
        { text: 'We [played] soccer after school yesterday.', cue: '(play)', explain: 'Trước y là nguyên âm nên chỉ thêm -ed: played.' },
        { text: 'He [went] to the beach last week.', cue: '(go)', explain: '"Go" bất quy tắc: went.' },
        {
          text: "I [didn't see|did not see] Anna yesterday.",
          cue: '(not see)',
          explain: 'Sau "didn\'t" dùng động từ nguyên mẫu "see".',
        },
        { text: '[Did] you eat breakfast this morning?', cue: '(do)', explain: 'Câu hỏi quá khứ mở đầu bằng "Did".' },
        { text: 'They [were] at home all day.', cue: '(be)', explain: '"They" đi với "were".' },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về thì quá khứ đơn. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'Yesterday I go to school by bus.',
          answers: ['Yesterday I went to school by bus.', 'I went to school by bus yesterday.'],
          explain: 'Có "yesterday" thì dùng quá khứ: go → went.',
        },
        {
          wrong: "She didn't went to the party.",
          answers: ["She didn't go to the party.", 'She did not go to the party.'],
          explain: 'Sau "didn\'t" dùng "go" nguyên mẫu.',
        },
        {
          wrong: 'Did you saw the movie last night?',
          answers: ['Did you see the movie last night?'],
          explain: 'Sau "Did" dùng "see" nguyên mẫu, không dùng "saw".',
        },
        {
          wrong: 'He buyed a new phone yesterday.',
          answers: ['He bought a new phone yesterday.'],
          explain: '"Buy" bất quy tắc: bought.',
        },
        {
          wrong: 'They was at home all day.',
          answers: ['They were at home all day.'],
          explain: '"They" đi với "were".',
        },
        {
          wrong: 'We studyed English last year.',
          answers: ['We studied English last year.'],
          explain: 'Phụ âm + y đổi thành i rồi thêm -ed: studied.',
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
          text: 'I go to the store.',
          cue: 'yesterday',
          answers: ['I went to the store yesterday.', 'Yesterday I went to the store.'],
          explain: 'Thêm thời gian quá khứ và đổi "go" thành "went".',
        },
        {
          text: 'She watched a movie.',
          cue: 'phủ định',
          answers: ["She didn't watch a movie.", 'She did not watch a movie.'],
          explain: 'Phủ định: "didn\'t" + "watch" nguyên mẫu.',
        },
        {
          text: 'They played soccer.',
          cue: 'câu hỏi',
          answers: ['Did they play soccer?'],
          explain: 'Câu hỏi: "Did" + "they" + "play" nguyên mẫu.',
        },
        {
          text: 'He was at home.',
          cue: 'phủ định',
          answers: ["He wasn't at home.", 'He was not at home.'],
          explain: 'Với be, phủ định là "was not" hoặc "wasn\'t"; không dùng "didn\'t".',
        },
        {
          text: 'You bought a new phone.',
          cue: 'câu hỏi',
          answers: ['Did you buy a new phone?'],
          explain: 'Câu hỏi: "Did" + "you" + "buy" nguyên mẫu (bỏ "bought").',
        },
        {
          text: 'We eat dinner at home.',
          cue: 'last night',
          answers: ['We ate dinner at home last night.', 'Last night we ate dinner at home.'],
          explain: 'Đổi "eat" thành "ate" và thêm "last night" ở cuối hoặc đầu câu.',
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
          id: 'last-weekend',
          task: 'Viết 3–4 câu về cuối tuần trước của bạn. Dùng thì quá khứ đơn với ít nhất hai động từ có quy tắc và một động từ bất quy tắc.',
          target: 'past simple: regular and irregular verbs for finished actions',
          model: 'Last weekend I visited my grandparents. We cooked dinner together and watched a movie. I went to bed late on Saturday.',
        },
        {
          id: 'a-short-story',
          task: "Viết 3–4 câu kể một việc đã xảy ra, theo đúng thứ tự thời gian. Dùng thì quá khứ đơn, có ít nhất một câu phủ định với didn't.",
          target: "past simple for a sequence of past events; didn't + base verb",
          model:
            "Yesterday I got up early and made breakfast. I didn't go to work because it was Sunday. In the afternoon, I met a friend and we walked in the park.",
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Past simple (I worked)',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/past-simple-i-worked',
    },
    {
      label: 'British Council LearnEnglish Teens — Past simple: regular verbs',
      url: 'https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/past-simple-regular-verbs',
    },
    {
      label: 'British Council LearnEnglish Teens — Past simple: irregular verbs',
      url: 'https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/past-simple-irregular-verbs',
    },
  ],
  ipa,
}
