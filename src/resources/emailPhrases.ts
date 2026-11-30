// Email phrases by situation, from "Email Sentences and Phrases in different situations" (Eng. Mustafa Gouda).
// Markup in `text` (see src/utils/email/markup.ts): `...` blank, `(slot)` named blank, `{a|b}` alternatives,
// `{words|}` optional words. Vietnamese meanings use "anh/chị" in formal phrases and "bạn/mình" in informal ones.

export type EmailRegister = 'formal' | 'informal' | 'neutral'

export type EmailSituation = {
  id: string
  part: string
  title: string
  titleVi: string
  /** Column names when the situation has two registers; 'Formal' / 'Informal' when left out. */
  columns?: { formal: string; informal: string }
}

export type EmailPhrase = {
  id: string
  situation: string
  function: string
  register: EmailRegister
  text: string
  vi: string
  /** The phrase that says the same thing in the other register. */
  pair?: string
}

export const EMAIL_PARTS = ['Basics', 'Style', 'Work', 'Business', 'Personal', 'Job application', 'Reports']

export function situationColumns(situation: EmailSituation): { formal: string; informal: string } {
  return situation.columns ?? { formal: 'Formal', informal: 'Informal' }
}

// ---- Building blocks: each situation is a list of entries; ids and pairs are filled in by `situation` ----

type Side = [text: string, vi: string]
type Entry = { fn: string; sides: Partial<Record<EmailRegister, Side>> }

/** A phrase of a one-column situation. */
const n = (fn: string, text: string, vi: string): Entry => ({ fn, sides: { neutral: [text, vi] } })
/** A formal phrase with no informal partner. */
const f = (fn: string, text: string, vi: string): Entry => ({ fn, sides: { formal: [text, vi] } })
/** An informal phrase with no formal partner. */
const i = (fn: string, text: string, vi: string): Entry => ({ fn, sides: { informal: [text, vi] } })
/** A formal phrase and its informal partner. */
const p = (fn: string, formal: Side, informal: Side): Entry => ({ fn, sides: { formal, informal } })

const situations: EmailSituation[] = []
const phrases: EmailPhrase[] = []

function situation(info: EmailSituation, entries: Entry[]) {
  situations.push(info)
  let count = 0
  const nextId = () => `${info.id}-${++count}`
  for (const { fn, sides } of entries) {
    const made: EmailPhrase[] = []
    for (const register of ['formal', 'informal', 'neutral'] as const) {
      const side = sides[register]
      if (side) made.push({ id: nextId(), situation: info.id, function: fn, register, text: side[0], vi: side[1] })
    }
    if (made.length === 2) {
      made[0].pair = made[1].id
      made[1].pair = made[0].id
    }
    phrases.push(...made)
  }
}

// ================================ Basics ================================

situation({ id: 'beginning', part: 'Basics', title: 'Beginning an email', titleVi: 'Mở đầu email' }, [
  n('Opening line', 'Thank you for your {message|email|phone call}.', 'Cảm ơn anh/chị đã gửi tin nhắn / gửi email / gọi điện.'),
  n('Opening line', 'I hope you are doing well.', 'Hy vọng anh/chị vẫn khỏe.'),
  n('Opening line', 'I hope you had a great weekend.', 'Hy vọng anh/chị đã có một cuối tuần vui vẻ.'),
  n('Opening line', 'I hope this finds you well.', 'Hy vọng anh/chị vẫn khỏe khi nhận được thư này.'),
  n('Opening line', 'Just checking in.', 'Tôi chỉ muốn hỏi thăm tình hình.'),
  n('Opening line', 'Thanks again for your help.', 'Một lần nữa cảm ơn anh/chị đã giúp đỡ.'),
  n('Opening line', 'It was great talking to you.', 'Rất vui được nói chuyện với anh/chị.'),
  n('Opening line', 'It was great meeting you.', 'Rất vui được gặp anh/chị.'),
  n('Opening line', 'Thanks for the additional info.', 'Cảm ơn anh/chị về thông tin bổ sung.'),
  n('Opening line', 'Just wanted to send you a quick note to ...', 'Tôi chỉ muốn gửi anh/chị vài dòng để ...'),
  n('Opening line', 'How is everything?', 'Mọi việc thế nào rồi?'),
  n('Opening line', 'Thanks for the quick response.', 'Cảm ơn anh/chị đã phản hồi nhanh.'),
  n('Opening line', 'Thanks for your help with ...', 'Cảm ơn anh/chị đã giúp về ...'),
  n('Opening line', 'I have a quick question.', 'Tôi có một câu hỏi nhanh.'),
  n('Opening line', 'I have a quick request.', 'Tôi có một đề nghị nhỏ.'),
  n('Opening line', 'Thanks for the update.', 'Cảm ơn anh/chị đã cập nhật.'),
  n('Opening line', 'Just checking in to make sure that ...', 'Tôi chỉ hỏi lại để chắc rằng ...'),
  n('Opening line', 'I wanted to reach out to you because ...', 'Tôi muốn liên hệ với anh/chị vì ...'),
  n('Opening line', 'I am looking forward to ...', 'Tôi rất mong được ...'),
  n('Opening line', 'It is great to hear from you.', 'Thật vui khi nhận được tin của anh/chị.'),
])

situation({ id: 'closing', part: 'Basics', title: 'Closing an email', titleVi: 'Kết thư' }, [
  n('Thanking', 'Thank you for your {help|time|assistance|support}.', 'Cảm ơn anh/chị đã giúp đỡ / dành thời gian / hỗ trợ.'),
  n(
    'Thanking',
    "I really appreciate the {help|time|assistance|support} you've given me.",
    'Tôi thật sự trân trọng sự giúp đỡ / thời gian / hỗ trợ anh/chị đã dành cho tôi.',
  ),
  n('Thanking', 'Thank you once more for your help in this matter.', 'Một lần nữa cảm ơn anh/chị đã giúp đỡ trong việc này.'),
  n('Looking ahead', 'I look forward to hearing from you soon.', 'Tôi mong sớm nhận được hồi âm của anh/chị.'),
  n('Looking ahead', 'I look forward to meeting you next Tuesday.', 'Tôi mong được gặp anh/chị vào thứ Ba tới.'),
  n('Looking ahead', 'I look forward to seeing you soon.', 'Mong sớm gặp lại anh/chị.'),
  n('Looking ahead', "I'm looking forward to your reply.", 'Tôi đang chờ hồi âm của anh/chị.'),
  n(
    'Looking ahead',
    'We hope that we may continue to rely on your valued custom.',
    'Chúng tôi hy vọng tiếp tục nhận được sự ủng hộ quý báu của quý khách.',
  ),
  n(
    'Looking ahead',
    'We look forward to a successful working relationship in the future.',
    'Chúng tôi mong có một mối quan hệ hợp tác thành công trong tương lai.',
  ),
  n('Looking ahead', 'Please advise as necessary.', 'Xin anh/chị cho ý kiến nếu cần.'),
  n('Looking ahead', 'I would appreciate your immediate attention to this matter.', 'Tôi rất mong anh/chị xử lý việc này ngay.'),
  n(
    'Offering help',
    'If I can be of assistance, please do not hesitate to contact me.',
    'Nếu tôi có thể giúp gì, xin đừng ngần ngại liên hệ với tôi.',
  ),
  n(
    'Offering help',
    'If you require any further information, feel free to contact me.',
    'Nếu cần thêm thông tin, anh/chị cứ liên hệ với tôi.',
  ),
  n('Offering help', 'If you require any further information, let me know.', 'Nếu cần thêm thông tin, anh/chị cứ cho tôi biết.'),
  n(
    'Offering help',
    'Please feel free to contact me if you need any further information.',
    'Anh/chị cứ liên hệ với tôi nếu cần thêm thông tin.',
  ),
  n('Offering help', 'Please let me know if you have any questions.', 'Có câu hỏi gì anh/chị cứ cho tôi biết.'),
  n('Offering help', 'I hope the above is useful to you.', 'Hy vọng những thông tin trên hữu ích với anh/chị.'),
  n(
    'Offering help',
    'Should you need any further information, please do not hesitate to contact me.',
    'Nếu cần thêm thông tin, xin đừng ngần ngại liên hệ với tôi.',
  ),
  n('Offering help', 'Please contact me if there are any problems.', 'Có vấn đề gì xin anh/chị liên hệ với tôi.'),
  n('Offering help', 'Drop me a line if I can do anything else for you.', 'Cần tôi giúp gì thêm thì nhắn tôi nhé.'),
])

situation({ id: 'basics', part: 'Basics', title: 'Email basics', titleVi: 'Những câu cơ bản' }, [
  p('Greeting', ['Dear {Mr|Ms|Mrs} Dupuis,', 'Kính gửi ông/bà Dupuis,'], ['{Hi|Hello} Mary,', 'Chào Mary,']),
  f('Greeting', 'Dear Mary,', 'Gửi Mary,'),
  p(
    'Previous contact',
    ['Thank you for your email of ...', 'Cảm ơn anh/chị về email ngày ...'],
    ['Thanks for your email.', 'Cảm ơn email của bạn nhé.'],
  ),
  p(
    'Previous contact',
    ['Further to your last email, ...', 'Tiếp theo email gần nhất của anh/chị, ...'],
    ['Re your email, ...', 'Về email của bạn, ...'],
  ),
  p(
    'Previous contact',
    ['I apologize for not getting in contact with you before now.', 'Tôi xin lỗi vì đến giờ mới liên lạc với anh/chị.'],
    ["Sorry I haven't written for ages, but I've been really busy.", 'Xin lỗi lâu rồi mình không viết thư, dạo này mình bận quá.'],
  ),
  p(
    'Reason for writing',
    ['I am writing in connection with ...', 'Tôi viết thư này liên quan đến ...'],
    ['Just a short note about ...', 'Vài dòng ngắn về ...'],
  ),
  p(
    'Reason for writing',
    ['I am writing with regard to ...', 'Tôi viết thư này về việc ...'],
    ["I'm writing about ...", 'Mình viết thư về ...'],
  ),
  p(
    'Reason for writing',
    ['In reply to your email, here are ...', 'Trả lời email của anh/chị, xin gửi ...'],
    ["Here's the ... you wanted.", 'Đây là ... bạn cần.'],
  ),
  p(
    'Reason for writing',
    ['Your name was given to me by ...', 'Tôi được ... giới thiệu tên anh/chị.'],
    ['I got your name from ...', 'Mình biết tên bạn qua ...'],
  ),
  p(
    'Reason for writing',
    ['We would like to point out that ...', 'Chúng tôi xin lưu ý rằng ...'],
    ['Please note that ...', 'Xin lưu ý là ...'],
  ),
  p(
    'Reason for writing',
    ["I'm writing to let you know that ...", 'Tôi viết thư để báo anh/chị biết rằng ...'],
    ['Just a note to say ...', 'Vài dòng để báo là ...'],
  ),
  p(
    'Giving information',
    ['We are able to confirm that ...', 'Chúng tôi xin xác nhận rằng ...'],
    ['We can confirm that ...', 'Bọn mình xác nhận là ...'],
  ),
  p(
    'Giving information',
    ['I am delighted to tell you that ...', 'Tôi rất vui được báo với anh/chị rằng ...'],
    ['Good news!', 'Tin vui đây!'],
  ),
  p(
    'Giving information',
    ['We regret to inform you that ...', 'Chúng tôi rất tiếc phải thông báo rằng ...'],
    ['Unfortunately, ...', 'Tiếc là ...'],
  ),
  p('Attachments', ['Please find attached my report.', 'Xin gửi kèm báo cáo của tôi.'], ["I've attached ...", 'Mình đã đính kèm ...']),
  p(
    'Attachments',
    ["I'm sending you ... as a pdf file.", 'Tôi gửi anh/chị ... dưới dạng tệp PDF.'],
    ['Here is the ... you wanted.', 'Đây là ... bạn muốn.'],
  ),
  p(
    'Asking for information',
    ['Could you give me some information about ...?', 'Anh/chị có thể cho tôi biết thông tin về ... không?'],
    ['Can you tell me a little more about ...?', 'Bạn kể thêm cho mình về ... được không?'],
  ),
  p('Asking for information', ['I would like to know ...', 'Tôi muốn biết ...'], ["I'd like to know ...", 'Mình muốn biết ...']),
  p(
    'Asking for information',
    ["I'm interested in {receiving|finding out} ...", 'Tôi muốn nhận / tìm hiểu ...'],
    ['Please send me ...', 'Gửi giúp mình ...'],
  ),
  p(
    'Requests',
    ["I'd be grateful if you could ...", 'Tôi sẽ rất biết ơn nếu anh/chị có thể ...'],
    ['Please could you ...', 'Bạn ... giúp mình nhé'],
  ),
  p('Requests', ['I wonder if you could ...', 'Không biết anh/chị có thể ... không.'], ['Could you ...?', 'Bạn ... được không?']),
  p(
    'Requests',
    ['Do you think I could have ...?', 'Liệu tôi có thể nhận ... được không?'],
    ['Can I have ...?', 'Cho mình xin ... được không?'],
  ),
  p(
    'Requests',
    ['Thank you in advance for your help in this matter.', 'Xin cảm ơn trước sự giúp đỡ của anh/chị trong việc này.'],
    ["I'd appreciate your help on this.", 'Mình rất cảm kích nếu bạn giúp việc này.'],
  ),
  p('Promising action', ['I will ...', 'Tôi sẽ ...'], ["I'll ...", 'Mình sẽ ...']),
  p('Promising action', ["I'll investigate the matter.", 'Tôi sẽ xem xét vấn đề này.'], ["I'll look into it.", 'Mình sẽ xem thử.']),
  p(
    'Promising action',
    ['I will contact you again shortly.', 'Tôi sẽ sớm liên hệ lại với anh/chị.'],
    ["I'll get back to you soon.", 'Mình sẽ trả lời bạn sớm.'],
  ),
  p(
    'Offering help',
    ['Would you like me to ...?', 'Anh/chị có muốn tôi ... không?'],
    ['Do you want me to ...?', 'Bạn có muốn mình ... không?'],
  ),
  p(
    'Offering help',
    ['If you wish, I would be happy to ...', 'Nếu anh/chị muốn, tôi rất sẵn lòng ...'],
    ['Shall I ...?', 'Để mình ... nhé?'],
  ),
  p(
    'Offering help',
    ['Let me know whether you would like me to ...', 'Xin cho tôi biết anh/chị có muốn tôi ... không.'],
    ["Let me know if you'd like me to ...", 'Cho mình biết nếu bạn muốn mình ...'],
  ),
  p('Final comments', ['Thank you for your help.', 'Cảm ơn anh/chị đã giúp đỡ.'], ['Thanks again for ...', 'Cảm ơn bạn lần nữa vì ...']),
  p(
    'Final comments',
    [
      'Do not hesitate to contact us again if you require any further information.',
      'Xin đừng ngần ngại liên hệ lại với chúng tôi nếu cần thêm thông tin.',
    ],
    ['Let me know if you need anything else.', 'Cần gì thêm cứ báo mình nhé.'],
  ),
  p(
    'Final comments',
    [
      'Please feel free to contact me if you have any questions. My direct line is ...',
      'Có câu hỏi gì xin cứ liên hệ với tôi. Số máy trực tiếp của tôi là ...',
    ],
    ['Just give me a call if you have any questions. My number is ...', 'Có gì thắc mắc cứ gọi mình nhé. Số mình là ...'],
  ),
  p('Final comments', ["I'm looking forward to ... (+ing)", 'Tôi rất mong được ...'], ['Looking forward to ... (+ing)', 'Mong được ...']),
  p('Close', ['Give my regards to ...', 'Cho tôi gửi lời hỏi thăm tới ...'], ['Best wishes to ...', 'Gửi lời chúc tốt đẹp tới ...']),
  p('Close', ['Best wishes', 'Thân chúc'], ['{Speak to|See} you soon.', 'Sớm nói chuyện / gặp lại nhé.']),
  p('Close', ['Regards', 'Trân trọng'], ['{Bye|Bye for now|All the best}', 'Tạm biệt / Chúc mọi điều tốt đẹp']),
])

// ================================ Style ================================

situation({ id: 'writing-styles', part: 'Style', title: 'Writing styles', titleVi: 'Văn phong' }, [
  p(
    'Example phrases',
    ['Thank you for your email received 12 Feb.', 'Cảm ơn email anh/chị gửi ngày 12/2.'],
    ['Thanks for the email.', 'Cảm ơn email nhé.'],
  ),
  p('Example phrases', ['With {regard|reference} to ...', 'Liên quan đến ...'], ['Re ...', 'Về ...']),
  f('Example phrases', 'I would be grateful if you could ...', 'Tôi sẽ rất biết ơn nếu anh/chị có thể ...'),
  p(
    'Example phrases',
    ['We regret to advise you that ...', 'Chúng tôi rất tiếc phải báo anh/chị rằng ...'],
    ["I'm sorry to tell you that ...", 'Mình rất tiếc phải báo là ...'],
  ),
  p('Example phrases', ['Please accept our apologies for ...', 'Xin anh/chị thứ lỗi vì ...'], ["I'm sorry for ...", 'Mình xin lỗi vì ...']),
  p('Example phrases', ['We note that you have not ...', 'Chúng tôi nhận thấy anh/chị chưa ...'], ["You haven't ...", 'Bạn chưa ...']),
  p(
    'Example phrases',
    ['We would like to remind you that ...', 'Chúng tôi xin nhắc anh/chị rằng ...'],
    ["Don't forget that ...", 'Đừng quên là ...'],
  ),
  p('Example phrases', ['It is necessary for me to ...', 'Tôi cần phải ...'], ['I need to ...', 'Mình cần ...']),
  p('Example phrases', ['It is possible that I will ...', 'Có thể tôi sẽ ...'], ['I might ...', 'Mình có thể sẽ ...']),
  p(
    'Linking',
    ['{However|In addition|Therefore}, ...', 'Tuy nhiên / Ngoài ra / Do đó, ...'],
    ['{But|Also|So}, ...', 'Nhưng / Với lại / Nên ...'],
  ),
  p(
    'Final comments',
    [
      'If you require any further information, please do not hesitate to contact me.',
      'Nếu cần thêm thông tin, xin anh/chị đừng ngần ngại liên hệ với tôi.',
    ],
    ["If you'd like more details, let me know.", 'Muốn biết thêm chi tiết thì cứ báo mình nhé.'],
  ),
  p(
    'Close',
    ['I look forward to meeting you next week.', 'Tôi mong được gặp anh/chị vào tuần sau.'],
    ['See you next week.', 'Hẹn gặp tuần sau nhé.'],
  ),
])

situation({ id: 'formal-words', part: 'Style', title: 'Formal and informal words', titleVi: 'Từ ngữ trang trọng và thân mật' }, [
  p('Word', ['assistance', 'sự hỗ trợ'], ['help', 'sự giúp đỡ']),
  p('Word', ['due to', 'do, bởi vì'], ['because of', 'vì']),
  p('Word', ['enquire', 'hỏi, thăm dò'], ['ask', 'hỏi']),
  p('Word', ['inform', 'thông báo'], ['tell', 'nói, báo']),
  p('Word', ['information', 'thông tin'], ['facts', 'sự việc, dữ kiện']),
  p('Word', ['obtain', 'đạt được, có được'], ['get', 'lấy, nhận']),
  p('Word', ['occupation', 'nghề nghiệp'], ['job', 'công việc']),
  p('Word', ['possess', 'sở hữu'], ['have', 'có']),
  p('Word', ['provide', 'cung cấp'], ['give', 'đưa, cho']),
  p('Word', ['repair', 'sửa chữa'], ['fix', 'sửa']),
  p('Word', ['request', 'yêu cầu'], ['ask for', 'xin, đòi']),
  p('Word', ['requirements', 'yêu cầu, điều kiện'], ['needs', 'nhu cầu']),
  p('Word', ['verify', 'xác minh'], ['check', 'kiểm tra']),
])

situation(
  {
    id: 'direct-indirect',
    part: 'Style',
    title: 'Direct and indirect',
    titleVi: 'Nói thẳng và nói khéo',
    columns: { formal: 'Indirect / polite', informal: 'Direct' },
  },
  [
    i('Requests', 'Can you ...?', 'Bạn ... được không?'),
    f('Requests', 'I was wondering if you could ...', 'Không biết anh/chị có thể ... được không.'),
    p('Asking for permission', ['Is it all right if ...?', 'Liệu có được không nếu ...?'], ['Can I ...?', 'Mình ... được không?']),
    p('Asking for permission', ['I wonder if I could ...?', 'Không biết tôi có thể ... không?'], ['Could I ...?', 'Tôi ... được không?']),
    f('Offering help', 'Do you need any help with ...?', 'Anh/chị có cần giúp gì về ... không?'),
    p('Making a suggestion', ["Why don't we ...?", 'Sao chúng ta không ...?'], ['What about ... (+ing)?', 'Hay là ...?']),
    p('Making a suggestion', ['Perhaps we should ...', 'Có lẽ chúng ta nên ...'], ['Shall we ...?', 'Mình ... nhé?']),
    p(
      'Softening a strong comment',
      ["I'm afraid there is a small problem.", 'Tôi e là có một vấn đề nhỏ.'],
      ['There is a problem.', 'Có vấn đề rồi.'],
    ),
    f('Softening a strong comment', 'It seems there is a slight problem.', 'Có vẻ như có một trục trặc nhỏ.'),
    p(
      'Softening a strong comment',
      ['That might be quite expensive.', 'Việc đó có thể khá tốn kém.'],
      ['That will be very expensive.', 'Cái đó sẽ rất đắt.'],
    ),
    f('Softening a strong comment', "Won't that be a bit expensive?", 'Như vậy có hơi tốn kém không?'),
    p(
      'Softening a strong comment',
      ["I'm not sure we can do that.", 'Tôi không chắc chúng ta làm được việc đó.'],
      ["We can't do that.", 'Không làm được đâu.'],
    ),
    p(
      'Softening a strong comment',
      ["Actually, that doesn't give us much time.", 'Thật ra như vậy thì chúng ta không có nhiều thời gian.'],
      ['That gives us very little time.', 'Thế thì còn rất ít thời gian.'],
    ),
    p(
      'Softening a strong comment',
      ["Wouldn't it be better to ask Heidi?", 'Hỏi Heidi chẳng phải sẽ tốt hơn sao?'],
      ['It will be better to ask Heidi.', 'Hỏi Heidi thì hơn.'],
    ),
    p(
      'Softening a strong comment',
      ["I can see what you're saying, but ...", 'Tôi hiểu ý anh/chị, nhưng ...'],
      ['I disagree.', 'Tôi không đồng ý.'],
    ),
    f('Softening a strong comment', "Don't you think that ...?", 'Anh/chị không nghĩ là ... sao?'),
    f('Softening a strong comment', 'To be honest, I think it might be better to ...', 'Thành thật mà nói, tôi nghĩ có lẽ nên ...'),
  ],
)

// ================================ Work ================================

situation({ id: 'negotiating', part: 'Work', title: 'Negotiating a project', titleVi: 'Đàm phán dự án' }, [
  n(
    'Asking for information',
    'What are your usual {charges|fees|rates} for ...?',
    'Mức phí thông thường của anh/chị cho ... là bao nhiêu?',
  ),
  n('Asking for information', 'Can you give me some more information about ...?', 'Anh/chị có thể cho tôi thêm thông tin về ... không?'),
  n('Requests', 'Do you think you could ...?', 'Anh/chị nghĩ mình có thể ... không?'),
  n('Requests', 'Would you be able to ...?', 'Anh/chị có thể ... được không?'),
  n('Emphasizing a main point', 'My main concern at this stage is ...', 'Điều tôi lo ngại nhất ở giai đoạn này là ...'),
  n('Emphasizing a main point', 'The main thing for me is ...', 'Điều quan trọng nhất với tôi là ...'),
  n('Asking for a suggestion', 'How do you think we should deal with this?', 'Theo anh/chị chúng ta nên xử lý việc này thế nào?'),
  n('Asking for a suggestion', 'What do you think is the best way forward?', 'Theo anh/chị hướng đi tốt nhất là gì?'),
  n('Making a suggestion', "Why don't you ...?", 'Sao anh/chị không ...?'),
  n('Making a suggestion', 'What about if we ...?', 'Hay là chúng ta ...?'),
  n('Being firm', "I understand what you're saying about ... (but ...)", 'Tôi hiểu điều anh/chị nói về ... (nhưng ...)'),
  n('Being flexible', 'We would be prepared to ... (if ...)', 'Chúng tôi sẵn sàng ... (nếu ...)'),
  n('Being flexible', 'I am willing to ... (if ...)', 'Tôi sẵn lòng ... (nếu ...)'),
  n('Agreeing', "Okay, I'm happy with that for now.", 'Được, trước mắt tôi thấy ổn.'),
  n('Agreeing', "That's fine.", 'Vậy là ổn.'),
  n('Next steps', "I'll be in touch again soon with more details.", 'Tôi sẽ sớm liên lạc lại với thêm chi tiết.'),
  n('Next steps', "Let's talk next week and see how things are going.", 'Tuần sau mình nói chuyện tiếp xem mọi việc thế nào nhé.'),
  n('Closing', 'I look forward to working with you.', 'Tôi mong được làm việc cùng anh/chị.'),
  n(
    'Closing',
    "I'm sorry that we couldn't use your services this time, but I hope there will be another opportunity.",
    'Rất tiếc lần này chúng tôi không thể dùng dịch vụ của anh/chị, nhưng hy vọng sẽ có dịp khác.',
  ),
])

situation({ id: 'checking-understanding', part: 'Work', title: 'Checking understanding', titleVi: 'Làm rõ thông tin' }, [
  n('Technical problems', 'Did you get my last message sent on ...?', 'Anh/chị đã nhận được tin nhắn tôi gửi hôm ... chưa?'),
  n(
    'Technical problems',
    'Sorry, you forgot to attach the file. Can you send it again?',
    'Xin lỗi, anh/chị quên đính kèm tệp. Anh/chị gửi lại được không?',
  ),
  n('Technical problems', "I got your email, but I can't open the attachment.", 'Tôi đã nhận được email nhưng không mở được tệp đính kèm.'),
  n(
    'Technical problems',
    "Did you mean to send this? I don't want to open it in case it's got a virus.",
    'Anh/chị có định gửi cái này không? Tôi không muốn mở vì sợ có virus.',
  ),
  n(
    'Asking for clarification',
    "I'm not sure what you meant by ... Could you clarify?",
    'Tôi chưa rõ ý anh/chị khi nói ... Anh/chị nói rõ hơn được không?',
  ),
  n('Asking for clarification', 'Which ... do you mean?', 'Ý anh/chị là ... nào?'),
  n('Asking for clarification', 'Are you sure about that?', 'Anh/chị có chắc về điều đó không?'),
  n(
    'Asking for clarification',
    "I don't understand this point. Can you explain in a little more detail?",
    'Tôi chưa hiểu điểm này. Anh/chị giải thích chi tiết hơn được không?',
  ),
  n('Giving clarification', 'Sorry, what I meant was ..., not ...', 'Xin lỗi, ý tôi là ..., không phải ...'),
  n('Giving clarification', 'I thought ..., but I may be wrong.', 'Tôi tưởng ..., nhưng có thể tôi nhầm.'),
  n('Giving clarification', "I'll check and get back to you.", 'Tôi sẽ kiểm tra rồi trả lời anh/chị.'),
  n(
    'Giving clarification',
    'The correct information is given below. Please amend your records accordingly.',
    'Thông tin chính xác ở bên dưới. Xin anh/chị cập nhật lại hồ sơ cho phù hợp.',
  ),
  n('Giving clarification', "Sorry, forget my last email. You're right.", 'Xin lỗi, bỏ qua email trước của tôi nhé. Anh/chị nói đúng.'),
  n('Close', 'I hope this clarifies the situation.', 'Hy vọng như vậy đã rõ.'),
  n('Close', "Get back to me if there's anything else.", 'Có gì khác thì báo lại tôi nhé.'),
])

situation({ id: 'meetings', part: 'Work', title: 'Arranging meetings', titleVi: 'Sắp xếp cuộc họp' }, [
  p(
    'Reason for writing',
    ["I'm writing to arrange a time for our meeting.", 'Tôi viết thư để sắp xếp thời gian cho cuộc họp của chúng ta.'],
    ['Just a quick note to arrange a time to meet.', 'Vài dòng để hẹn giờ gặp nhau nhé.'],
  ),
  p(
    'Suggesting a time',
    ['What time would be convenient for you?', 'Giờ nào thì tiện cho anh/chị?'],
    ['When would suit you?', 'Khi nào bạn tiện?'],
  ),
  p(
    'Suggesting a time',
    ['Could we meet on (day) in the (morning) at (time)?', 'Chúng ta có thể gặp vào (ngày), (buổi sáng) lúc (giờ) được không?'],
    ['How about (day) at (time)?', '(Ngày) lúc (giờ) thì sao?'],
  ),
  i('Suggesting a time', 'Are you free sometime next week?', 'Tuần sau bạn có rảnh lúc nào không?'),
  p(
    'Saying when you are free',
    ['I would be able to attend the meeting on Thursday morning.', 'Tôi có thể dự họp vào sáng thứ Năm.'],
    ["I'm free Thursday am.", 'Sáng thứ Năm mình rảnh.'],
  ),
  p(
    'Saying when you are free',
    ["I'm out of the office until 2pm.", 'Tôi không có ở văn phòng đến 2 giờ chiều.'],
    ["I won't be around until after lunch.", 'Sau bữa trưa mình mới có mặt.'],
  ),
  p(
    'Saying when you are free',
    ['Any time after that would be fine.', 'Sau giờ đó lúc nào cũng được.'],
    ['Any time after that is okay.', 'Sau đó lúc nào cũng ổn.'],
  ),
  p(
    'Saying when you are free',
    ["I'm afraid I can't manage next Monday.", 'Tôi e là thứ Hai tới tôi không sắp xếp được.'],
    ["Sorry, can't make it next Monday.", 'Xin lỗi, thứ Hai tới mình không đi được.'],
  ),
  p('Confirming', ["I'd like to confirm ...", 'Tôi xin xác nhận ...'], ['Thursday is good for me.', 'Thứ Năm thì mình được.']),
  p(
    'Confirming',
    [
      "That's fine. I will {call|email} you tomorrow to confirm the details.",
      'Được ạ. Ngày mai tôi sẽ gọi / gửi email để xác nhận chi tiết.',
    ],
    ["That should be okay. I'll get back to you if there's a problem.", 'Chắc là ổn. Có vấn đề gì mình sẽ báo lại.'],
  ),
  p(
    'Changing arrangements',
    [
      'This is to let you know that I will not be able to attend the next meeting next Thursday.',
      'Tôi xin báo là tôi sẽ không thể dự cuộc họp vào thứ Năm tới.',
    ],
    ["Re our meeting next week, I'm afraid I can't make Thursday.", 'Về buổi họp tuần sau, e là thứ Năm mình không đến được.'],
  ),
  p(
    'Changing arrangements',
    ['I wonder if we could move it to ...?', 'Không biết chúng ta có thể dời sang ... không?'],
    ['How about ... instead?', 'Đổi sang ... thì sao?'],
  ),
  p(
    'Changing arrangements',
    ['I apologize for any inconvenience caused.', 'Tôi xin lỗi vì những bất tiện đã gây ra.'],
    ['Sorry for the inconvenience.', 'Xin lỗi vì sự bất tiện nhé.'],
  ),
  p(
    'Close',
    ['I look forward to meeting you in Brussels.', 'Tôi mong được gặp anh/chị ở Brussels.'],
    ['See you in Brussels.', 'Gặp nhau ở Brussels nhé.'],
  ),
  p(
    'Close',
    ['Let me know if you need to change the arrangements.', 'Xin báo tôi nếu anh/chị cần thay đổi lịch hẹn.'],
    ['Give me a call if anything changes.', 'Có gì thay đổi thì gọi mình nhé.'],
  ),
])

situation({ id: 'invitations', part: 'Work', title: 'Invitations', titleVi: 'Lời mời' }, [
  p(
    'Inviting',
    ['We would be very pleased if you could come to ...', 'Chúng tôi rất vui nếu anh/chị có thể đến ...'],
    ["I'm writing to invite you to ...", 'Mình viết thư để mời bạn đến ...'],
  ),
  p(
    'Inviting',
    ['I would like to invite you to ...', 'Tôi xin trân trọng mời anh/chị đến ...'],
    ['Would you like to come to ...?', 'Bạn có muốn đến ... không?'],
  ),
  f('Inviting', 'I would like to invite you to attend our ...', 'Tôi xin mời anh/chị tham dự ... của chúng tôi.'),
  p(
    'Inviting',
    ['Please let me know if you will be able to attend.', 'Xin cho tôi biết anh/chị có thể tham dự không.'],
    ['Please let me know if you can make it.', 'Cho mình biết bạn có đến được không nhé.'],
  ),
  p(
    'Preparing',
    ['Before the meeting it would be useful if you could prepare ...', 'Trước cuộc họp, sẽ rất hữu ích nếu anh/chị có thể chuẩn bị ...'],
    ['Please prepare ... before the meeting.', 'Bạn chuẩn bị ... trước buổi họp nhé.'],
  ),
  p(
    'Preparing',
    ['It would be helpful if you could bring ...', 'Sẽ rất hữu ích nếu anh/chị mang theo ...'],
    ['Please bring to the meeting ...', 'Bạn mang ... đến buổi họp nhé.'],
  ),
  p(
    'Accepting',
    ['Thank you for your kind invitation.', 'Cảm ơn lời mời chu đáo của anh/chị.'],
    ['Thanks a lot for the invitation.', 'Cảm ơn bạn nhiều vì đã mời.'],
  ),
  p('Accepting', ['The date you suggest is fine.', 'Ngày anh/chị đề xuất là phù hợp.'], ["The date's fine for me.", 'Ngày đó mình được.']),
  p(
    'Accepting',
    [
      'I would be delighted to attend the meeting. I am sure it will be very useful.',
      'Tôi rất vui được dự cuộc họp. Chắc chắn nó sẽ rất hữu ích.',
    ],
    ["I'd love to come to the meeting. It sounds like a great idea.", 'Mình rất muốn đến buổi họp. Nghe hay đấy.'],
  ),
  p(
    'Refusing',
    [
      'Unfortunately, I have another appointment on that day. Please accept my apologies.',
      'Rất tiếc hôm đó tôi có hẹn khác. Mong anh/chị thông cảm.',
    ],
    ['Unfortunately, I have something else in my schedule on that day.', 'Tiếc là hôm đó mình có việc khác rồi.'],
  ),
  p(
    'Refusing',
    [
      'I hope we will have the opportunity to meet on another occasion in the near future.',
      'Hy vọng chúng ta sẽ có dịp gặp nhau vào lần khác trong thời gian tới.',
    ],
    ['I hope we can meet up soon.', 'Mong sớm gặp lại bạn.'],
  ),
  p(
    'Refusing',
    ['I am sure that the meeting will be a great success.', 'Tôi tin cuộc họp sẽ rất thành công.'],
    ['Good luck with the meeting!', 'Chúc buổi họp suôn sẻ nhé!'],
  ),
])

export const EMAIL_SITUATIONS: EmailSituation[] = situations
export const EMAIL_PHRASES: EmailPhrase[] = phrases
