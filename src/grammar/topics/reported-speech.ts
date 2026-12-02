import type { GrammarTopic } from '../types'
import { ipa } from './reported-speech.ipa'

export const reportedSpeech: GrammarTopic = {
  id: 'reported-speech',
  summary:
    'Câu tường thuật (reported speech) kể lại lời người khác: dùng say hoặc tell, lùi thì sau động từ tường thuật ở quá khứ, và đổi đại từ, từ chỉ thời gian, nơi chốn.',
  theory: [
    {
      heading: 'say và tell: chọn đúng động từ',
      text: 'Có hai động từ tường thuật (reporting verb) chính: **say** và **tell**.\n\n- **say + (that) + mệnh đề**: **She said (that) she was tired.** Không cần nêu người nghe.\n- **tell + người + (that) + mệnh đề**: **She told me (that) she was tired.** "Tell" luôn cần người nghe.\n\nVì vậy không nói _said me_ hay _told that_. Muốn nêu người nghe với "say", dùng **say something to someone**: **She said hello to me.**\n\n"Tell" còn dùng cho mệnh lệnh và lời nhắc: **tell + người + to + động từ** (học ở phần sau).',
      table: {
        columns: ['Động từ', 'Công thức', 'Ví dụ'],
        rows: [
          ['say', 'say + (that) + mệnh đề', 'She said she was tired.'],
          ['tell', 'tell + người + (that) + mệnh đề', 'She told me she was tired.'],
          ['say to', 'say something to + người', 'She said hello to me.'],
        ],
      },
      examples: [
        { en: 'She said she was tired.', vi: 'Cô ấy nói cô ấy mệt.' },
        {
          en: 'She told me she was tired.',
          vi: 'Cô ấy nói với tôi rằng cô ấy mệt.',
          note: '"Tell" cần người nghe "me"; "say" thì không.',
        },
        {
          en: 'He said hello to me.',
          vi: 'Anh ấy chào tôi.',
          note: 'Muốn nêu người nghe với "say", dùng "say something to someone".',
        },
      ],
    },
    {
      heading: 'Lùi thì sau động từ tường thuật ở quá khứ',
      text: 'Khi động từ tường thuật ở **quá khứ** (said, told, asked), động từ trong lời nói thường **lùi một thì (backshift)**. Tiếng Việt không có bước này: _Cô ấy nói cô ấy mệt_ vẫn giữ "mệt", còn tiếng Anh đổi **am → was**.\n\nQuy tắc: lùi về **một thì trong quá khứ**. Hiện tại đơn và hiện tại tiếp diễn lùi thành quá khứ; quá khứ đơn và hiện tại hoàn thành cùng lùi thành **quá khứ hoàn thành (past perfect)**; will → would, can → could, may → might, must (bắt buộc) → had to (hoặc giữ must).\n\nQuá khứ đơn cũng có thể giữ nguyên khi thứ tự đã rõ, nhất là khi nói: **He said he lost his key.** Bài này luyện dạng lùi thì (**had lost**), vì đó là dạng luôn đúng.\n\nNếu lời nói đã có should, would, could hay might thì **giữ nguyên**.',
      table: {
        columns: ['Trực tiếp', 'Tường thuật', 'Đổi thì'],
        rows: [
          ['"I am tired."', 'She said she was tired.', 'hiện tại đơn → quá khứ đơn'],
          ['"I am working."', 'He said he was working.', 'hiện tại tiếp diễn → quá khứ tiếp diễn'],
          ['"I lost my key."', 'He said he had lost his key.', 'quá khứ đơn → quá khứ hoàn thành'],
          ['"I have finished."', 'She said she had finished.', 'hiện tại hoàn thành → quá khứ hoàn thành'],
          ['"I will call you."', 'He said he would call me.', 'will → would'],
          ['"I can swim."', 'She said she could swim.', 'can → could'],
          ['"I may be late."', 'He said he might be late.', 'may → might'],
          ['"I must go."', 'She said she had to go.', 'must → had to (hoặc giữ must)'],
        ],
      },
      examples: [
        { en: 'He said he was working.', vi: 'Anh ấy nói anh ấy đang làm việc.' },
        { en: 'She said she had finished.', vi: 'Cô ấy nói cô ấy đã làm xong.' },
        { en: 'They said they would come.', vi: 'Họ nói họ sẽ đến.' },
      ],
    },
    {
      heading: 'Khi nào không cần lùi thì',
      text: 'Không phải lúc nào cũng phải lùi thì.\n\n- **Động từ tường thuật ở hiện tại**: giữ nguyên thì. **He says he is busy.**, **She tells me she wants to leave.**\n- **Việc vẫn còn đúng** khi nói lại: có thể giữ thì hiện tại. **She said the shop opens at nine.**, **He said he lives in a small town.**\n- **Sự thật hiển nhiên**: giữ nguyên. **Our teacher said water boils at a hundred degrees Celsius.**\n\nKhi còn nghi ngờ, lùi thì vẫn luôn đúng và an toàn hơn trong văn viết.',
      examples: [
        {
          en: 'He says he is busy.',
          vi: 'Anh ấy nói anh ấy bận.',
          note: 'Động từ tường thuật ở hiện tại: không lùi thì.',
        },
        {
          en: 'She said the shop opens at nine.',
          vi: 'Cô ấy nói cửa hàng mở lúc chín giờ.',
          note: 'Việc vẫn còn đúng: có thể giữ thì hiện tại.',
        },
        {
          en: 'Our teacher said water boils at a hundred degrees Celsius.',
          vi: 'Giáo viên của chúng tôi nói nước sôi ở một trăm độ C.',
          note: 'Sự thật hiển nhiên: giữ nguyên thì.',
        },
      ],
    },
    {
      heading: 'Đổi đại từ, sở hữu và từ chỉ thời gian, nơi chốn',
      text: 'Đại từ và từ sở hữu đổi theo **người nói** và **người nghe**, không theo công thức cố định.\n\n- **I** → he hoặc she (theo người nói); **we** → they.\n- **you** → I, we, he, she hoặc they (theo người nghe).\n- **my** → his hoặc her; **your** → my, our, his, her hoặc their.\n\nVí dụ: Tom nói _"I lost my keys."_ → **Tom said he had lost his keys.**\n\nTừ chỉ thời gian và nơi chốn chỉ đổi khi thời gian hoặc nơi chốn đã thay đổi. Nếu vẫn cùng ngày và cùng chỗ, có thể giữ nguyên **today**, **here**.',
      table: {
        columns: ['Từ trực tiếp', 'Từ tường thuật'],
        rows: [
          ['today', 'that day'],
          ['tonight', 'that night'],
          ['tomorrow', 'the next day / the following day'],
          ['yesterday', 'the day before'],
          ['now', 'then'],
          ['here', 'there'],
          ['this', 'that'],
          ['last week', 'the week before'],
          ['next week', 'the following week'],
        ],
      },
      examples: [
        {
          en: 'Tom said he had lost his keys.',
          vi: 'Tom nói anh ấy đã mất chìa khóa.',
          note: '"I" → "he", "my" → "his".',
        },
        {
          en: 'Mary said she was leaving that day.',
          vi: 'Mary nói cô ấy sẽ rời đi ngày hôm đó.',
          note: '"today" → "that day".',
        },
        {
          en: 'He told me he would call me the next day.',
          vi: 'Anh ấy nói với tôi anh ấy sẽ gọi cho tôi vào ngày hôm sau.',
          note: '"tomorrow" → "the next day".',
        },
      ],
    },
    {
      heading: 'Câu hỏi, đề nghị và mệnh lệnh',
      text: 'Câu hỏi tường thuật (reported question) không còn là câu hỏi: dùng **trật tự câu kể**, không đảo trợ động từ, và **không có dấu hỏi**.\n\n- **Câu hỏi yes/no**: **ask + (người) + if / whether + mệnh đề**. **She asked (me) if I was hungry.**\n- **Câu hỏi có từ hỏi**: **ask + (người) + từ hỏi + mệnh đề**. **He asked where I lived.**\n\nMệnh lệnh và lời đề nghị dùng **to + động từ**; phủ định dùng **not to + động từ**: **She told me to wait.**, **He asked us not to be late.** Không dùng dạng mệnh lệnh trực tiếp trong câu tường thuật.',
      table: {
        columns: ['Loại câu', 'Công thức', 'Ví dụ'],
        rows: [
          ['Câu hỏi yes/no', 'ask + (người) + if / whether + mệnh đề', 'She asked me if I was hungry.'],
          ['Câu hỏi có từ hỏi', 'ask + (người) + từ hỏi + mệnh đề', 'He asked where I lived.'],
          ['Đề nghị, mệnh lệnh', 'ask / tell + người + to + động từ', 'She told me to wait.'],
          ['Phủ định', 'ask / tell + người + not to + động từ', 'He asked us not to be late.'],
        ],
      },
      examples: [
        { en: 'She asked if I was hungry.', vi: 'Cô ấy hỏi tôi có đói không.' },
        {
          en: 'He asked where I lived.',
          vi: 'Anh ấy hỏi tôi sống ở đâu.',
          note: 'Trật tự câu kể, không đảo trợ động từ, không có dấu hỏi.',
        },
        {
          en: 'She told me to wait.',
          vi: 'Cô ấy bảo tôi đợi.',
          note: '"tell + người + to + động từ".',
        },
      ],
    },
  ],
  examples: [
    { en: 'She said she was tired.', vi: 'Cô ấy nói cô ấy mệt.' },
    { en: 'He told me he had lost his key.', vi: 'Anh ấy nói với tôi rằng anh ấy đã mất chìa khóa.' },
    { en: 'Tom said he would help us.', vi: 'Tom nói anh ấy sẽ giúp chúng tôi.' },
    { en: 'Anna said she could speak French.', vi: 'Anna nói cô ấy biết nói tiếng Pháp.' },
    { en: 'Mary said she had to work late.', vi: 'Mary nói cô ấy phải làm việc muộn.' },
    { en: 'He says he is busy today.', vi: 'Anh ấy nói hôm nay anh ấy bận.', note: 'Động từ tường thuật ở hiện tại: giữ nguyên thì.' },
    {
      en: 'She said the shop opens at nine.',
      vi: 'Cô ấy nói cửa hàng mở lúc chín giờ.',
      note: 'Việc vẫn còn đúng: không bắt buộc lùi thì.',
    },
    { en: 'She asked if I was hungry.', vi: 'Cô ấy hỏi tôi có đói không.' },
    { en: 'He asked where I lived.', vi: 'Anh ấy hỏi tôi sống ở đâu.' },
    { en: 'She told me to wait outside.', vi: 'Cô ấy bảo tôi đợi ở ngoài.' },
  ],
  mistakes: [
    {
      wrong: 'She said me that she was tired.',
      right: 'She told me that she was tired.',
      why: '"Say" không nhận người nghe trực tiếp. Dùng "tell + người" hoặc "say to me".',
    },
    {
      wrong: 'He told that he would come.',
      right: 'He told me that he would come.',
      why: '"Tell" luôn cần tân ngữ chỉ người nghe; không nói "told that".',
    },
    {
      wrong: 'Last week Anna told me she is moving to Hanoi the next day.',
      right: 'Last week Anna told me she was moving to Hanoi the next day.',
      why: 'Việc chuyển nhà đã qua lúc kể lại, nên sau "told" phải lùi thì: is moving → was moving. Tiếng Việt không lùi thì nên người học hay quên.',
    },
    {
      wrong: 'He asked me where did I live.',
      right: 'He asked me where I lived.',
      why: 'Câu hỏi tường thuật dùng trật tự câu kể, không đảo trợ động từ và không có dấu hỏi.',
    },
    {
      wrong: "She told me don't be late.",
      right: 'She told me not to be late.',
      why: 'Mệnh lệnh phủ định trong câu tường thuật dùng "not to + động từ", không dùng "do not".',
    },
    {
      wrong: 'Tom said he had lost my keys.',
      right: 'Tom said he had lost his keys.',
      why: '"My" là của Tom nên phải đổi thành "his" khi người khác thuật lại.',
    },
  ],
  exercises: [
    {
      id: 'choose-form',
      title: 'Choose the right form',
      instruction: 'Chọn từ hoặc dạng đúng để điền vào chỗ trống.',
      kind: 'choose',
      items: [
        {
          text: 'She ___ me that she was tired.',
          options: ['said', 'told', 'spoke'],
          answer: 1,
          explain: '"Tell + người + mệnh đề"; "say" không nhận người nghe trực tiếp.',
        },
        {
          text: 'He ___ that he was busy.',
          options: ['told', 'said', 'spoke'],
          answer: 1,
          explain: '"Say + that + mệnh đề" không cần người nghe.',
        },
        {
          text: '"Are you hungry?" she asked me. → She asked me ___ I was hungry.',
          options: ['that', 'if', 'what'],
          answer: 1,
          explain: 'Câu hỏi yes/no tường thuật dùng "if" (hoặc "whether").',
        },
        {
          text: '"I lost my key yesterday," he said last week. → He said he ___ his key the day before.',
          options: ['has lost', 'had lost', 'have lost'],
          answer: 1,
          explain: 'Quá khứ đơn lùi thành quá khứ hoàn thành: had lost; "yesterday" → "the day before".',
        },
        {
          text: 'He asked me ___ I lived.',
          options: ['where', 'that', 'if'],
          answer: 0,
          explain: 'Câu hỏi có từ hỏi dùng chính từ hỏi "where", không dùng "that".',
        },
        {
          text: '"What are you doing?" she asked me. → She asked me what I ___.',
          options: ['was doing', 'did do', 'was I doing'],
          answer: 0,
          explain: 'Dùng trật tự câu kể "what I was doing", không đảo "was".',
        },
        {
          text: 'The teacher told us ___ quiet.',
          options: ['be', 'to be', 'that be'],
          answer: 1,
          explain: '"Tell + người + to + động từ": told us to be quiet.',
        },
        {
          text: 'She asked us ___ late.',
          options: ['not to be', 'not be', "don't be"],
          answer: 0,
          explain: 'Mệnh lệnh phủ định tường thuật dùng "not to + động từ".',
        },
      ],
    },
    {
      id: 'gap-reported',
      title: 'Complete the reported sentence',
      instruction: 'Điền dạng đúng của động từ hoặc cụm từ còn thiếu; lùi thì sau động từ tường thuật ở quá khứ.',
      kind: 'gap',
      items: [
        {
          text: 'Tom said he [was] busy that day.',
          cue: '(be)',
          explain: 'Hiện tại đơn lùi thành quá khứ đơn; "today" → "that day".',
        },
        {
          text: 'She told me she [had lost|lost] her key.',
          cue: '(lose)',
          explain: 'Quá khứ đơn lùi thành quá khứ hoàn thành: had lost ("lost" cũng được khi thứ tự đã rõ).',
        },
        {
          text: 'He said he [would] help us.',
          cue: '(will)',
          explain: 'will → would sau "said".',
        },
        {
          text: 'Anna said she [could] swim.',
          cue: '(can)',
          explain: 'can → could sau "said".',
        },
        {
          text: 'Mary said she [had to|must] work late.',
          cue: '(must)',
          explain: 'must chỉ bắt buộc thường lùi thành had to; giữ nguyên must cũng được.',
        },
        {
          text: 'He asked me if I [was] hungry.',
          cue: '(be)',
          explain: 'Câu hỏi yes/no dùng "if"; hiện tại đơn lùi thành quá khứ đơn.',
        },
        {
          text: 'She asked me what I [was doing].',
          cue: '(do)',
          explain: 'Câu hỏi tường thuật dùng trật tự câu kể: what I was doing.',
        },
        {
          text: 'She told me [to wait] outside.',
          cue: '(wait)',
          explain: '"Tell + người + to + động từ".',
        },
      ],
    },
    {
      id: 'fix-mistakes',
      title: 'Correct the mistake',
      instruction: 'Mỗi câu có đúng một lỗi về câu tường thuật. Gõ lại câu đúng.',
      kind: 'fix',
      items: [
        {
          wrong: 'She said me that she was tired.',
          answers: [
            'She told me that she was tired.',
            'She told me she was tired.',
            'She said that she was tired.',
            'She said she was tired.',
            'She said to me that she was tired.',
            'She said to me she was tired.',
          ],
          explain: '"Say" không nhận người nghe trực tiếp: dùng "told me" hoặc bỏ "me".',
        },
        {
          wrong: 'He told that he would come.',
          answers: ['He told me that he would come.', 'He told me he would come.', 'He said that he would come.', 'He said he would come.'],
          explain: '"Tell" cần người nghe: thêm "me", hoặc đổi thành "said".',
        },
        {
          wrong: 'Last week Anna told me she is moving to Hanoi the next day.',
          answers: [
            'Last week Anna told me she was moving to Hanoi the next day.',
            'Last week Anna told me that she was moving to Hanoi the next day.',
          ],
          explain: 'Việc đã qua lúc kể lại: hiện tại tiếp diễn lùi thành quá khứ tiếp diễn "was moving".',
        },
        {
          wrong: 'She asked me what was I doing.',
          answers: ['She asked me what I was doing.'],
          explain: 'Câu hỏi tường thuật dùng trật tự câu kể: bỏ đảo "was", thành "what I was doing".',
        },
        {
          wrong: "She told me don't be late.",
          answers: ['She told me not to be late.'],
          explain: 'Mệnh lệnh phủ định dùng "not to + động từ".',
        },
        {
          wrong: 'She asked me that if I was hungry.',
          answers: ['She asked me if I was hungry.', 'She asked me whether I was hungry.'],
          explain: 'Câu hỏi yes/no dùng "if" hoặc "whether", không thêm "that".',
        },
      ],
    },
    {
      id: 'report-sentence',
      title: 'Report the sentence',
      instruction: 'Viết lại câu ở dạng tường thuật với said, asked hoặc told, và lùi thì.',
      kind: 'transform',
      items: [
        {
          text: '"I am tired," Anna said.',
          cue: 'tường thuật',
          answers: ['Anna said she was tired.', 'Anna said that she was tired.'],
          explain: 'Hiện tại đơn → quá khứ đơn; "I" → "she".',
        },
        {
          text: '"I have finished my work," Tom said.',
          cue: 'tường thuật',
          answers: ['Tom said he had finished his work.', 'Tom said that he had finished his work.'],
          explain: 'Hiện tại hoàn thành → quá khứ hoàn thành; "my" → "his".',
        },
        {
          text: '"I will call John," she said.',
          cue: 'tường thuật',
          answers: ['She said she would call John.', 'She said that she would call John.'],
          explain: 'will → would; "I" → "she".',
        },
        {
          text: '"Can you swim?" he asked me.',
          cue: 'tường thuật',
          answers: ['He asked me if I could swim.', 'He asked me whether I could swim.'],
          explain: 'Câu hỏi yes/no dùng "if" hoặc "whether"; can → could.',
        },
        {
          text: '"What are you doing?" she asked me.',
          cue: 'tường thuật',
          answers: ['She asked me what I was doing.'],
          explain: 'Dùng trật tự câu kể "what I was doing"; hiện tại tiếp diễn lùi thành quá khứ tiếp diễn.',
        },
        {
          text: '"Don\'t be late," he told us.',
          cue: 'tường thuật',
          answers: ['He told us not to be late.'],
          explain: 'Mệnh lệnh phủ định: tell + người + not to + động từ.',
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
          id: 'report-a-message',
          task: 'Viết 3–4 câu kể lại lời một người bạn nói với bạn hôm qua. Dùng say hoặc tell, lùi thì sau "said" và đổi từ chỉ thời gian (ví dụ: yesterday → the day before).',
          target: 'reported statements with say and tell',
          model: 'Anna told me she was tired. She said she had lost her phone the day before. She told me she would call me later.',
        },
        {
          id: 'report-questions-orders',
          task: 'Viết 2–3 câu kể lại một câu hỏi và một lời nhắc của giáo viên. Dùng if hoặc whether cho câu hỏi yes/no, giữ trật tự câu kể, và dùng tell + người + to / not to + động từ.',
          target: 'reported questions and orders',
          model: 'My teacher asked me if I was ready. She asked where I lived. She told us not to be late.',
        },
      ],
    },
  ],
  references: [
    {
      label: 'Cambridge Dictionary — Reported speech: indirect speech',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/reported-speech-indirect-speech',
    },
    {
      label: 'Cambridge Dictionary — Reported speech',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/reported-speech_2',
    },
    {
      label: 'Cambridge Dictionary — Reported speech: direct speech',
      url: 'https://dictionary.cambridge.org/us/grammar/british-grammar/reported-speech-direct-speech',
    },
  ],
  ipa,
}
