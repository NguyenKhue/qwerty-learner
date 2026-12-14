// Email phrases by situation, from "Email Sentences and Phrases in different situations" (Eng. Mustafa Gouda).
// Markup in `text` (see src/features/email/lib/markup.ts): `...` blank, `(slot)` named blank, `{a|b}` alternatives,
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

// ================================ Business ================================

situation({ id: 'request-information', part: 'Business', title: 'Request for information', titleVi: 'Hỏi thông tin (khách hàng)' }, [
  n(
    'How you got the contact',
    'We met last Thursday on your stand at the Munich Trade Fair.',
    'Chúng ta đã gặp nhau thứ Năm tuần trước tại gian hàng của anh/chị ở Hội chợ Munich.',
  ),
  n(
    'How you got the contact',
    'I am emailing you off your website, which I found through Google.',
    'Tôi liên hệ qua trang web của anh/chị mà tôi tìm thấy trên Google.',
  ),
  n('Reason for writing', 'We are a {manufacturer|supplier|provider} of ...', 'Chúng tôi là nhà sản xuất / nhà cung cấp ...'),
  n('Reason for writing', 'We are interested in ...', 'Chúng tôi quan tâm đến ...'),
  n(
    'Reason for writing',
    'We are a Turkish company exporting to the EU, and we need ...',
    'Chúng tôi là một công ty Thổ Nhĩ Kỳ xuất khẩu sang EU và chúng tôi cần ...',
  ),
  n('General requests', 'We would be grateful for some information about ...', 'Chúng tôi rất cảm ơn nếu được cung cấp thông tin về ...'),
  n(
    'General requests',
    'Please send us information about your product range and prices.',
    'Xin gửi cho chúng tôi thông tin về các dòng sản phẩm và giá.',
  ),
  n('Specific requests', 'In particular, we would like to know ...', 'Cụ thể, chúng tôi muốn biết ...'),
  n(
    'Specific requests',
    'Please send full details of your prices, discounts, terms of payment and delivery times.',
    'Xin gửi đầy đủ chi tiết về giá, chiết khấu, điều khoản thanh toán và thời gian giao hàng.',
  ),
  n(
    'Specific requests',
    'Could you also say whether there is any minimum order?',
    'Anh/chị cũng cho biết có yêu cầu đơn hàng tối thiểu không?',
  ),
  n('Close', 'An early reply would be greatly appreciated.', 'Chúng tôi rất mong sớm nhận được hồi âm.'),
  n(
    'Close',
    'I look forward to an early reply, and am sure that there is a market for your products here in Hungary.',
    'Tôi mong sớm nhận được hồi âm và tin rằng sản phẩm của anh/chị có thị trường ở Hungary.',
  ),
])

situation({ id: 'giving-information', part: 'Business', title: 'Giving information', titleVi: 'Cung cấp thông tin (nhà cung cấp)' }, [
  n('Thanks', 'Thank you for your email of 4 June inquiring about ...', 'Cảm ơn email ngày 4/6 của anh/chị hỏi về ...'),
  n('Giving facts', 'We can quote a price of ... {CIF|FOB} Istanbul.', 'Chúng tôi có thể báo giá ... CIF / FOB Istanbul.'),
  n('Giving facts', 'We can deliver {by|within} ...', 'Chúng tôi có thể giao hàng trước / trong vòng ...'),
  n(
    'Giving facts',
    'The goods will be shipped 3 days from receipt of a firm order.',
    'Hàng sẽ được gửi đi 3 ngày sau khi nhận được đơn đặt hàng chính thức.',
  ),
  n('Giving facts', 'We can offer a discount of ... on orders over ...', 'Chúng tôi có thể giảm giá ... cho đơn hàng trên ...'),
  n(
    'Giving facts',
    'We require payment by {bank transfer|letter of credit}.',
    'Chúng tôi yêu cầu thanh toán bằng chuyển khoản / thư tín dụng.',
  ),
  n('Giving facts', 'Our normal procedure is to ...', 'Quy trình thông thường của chúng tôi là ...'),
  n('Giving facts', 'Our normal terms for first-time customers are ...', 'Điều khoản thông thường cho khách hàng lần đầu là ...'),
  n(
    'Giving facts',
    'We can supply the items you require directly from stock.',
    'Chúng tôi có thể cung cấp các mặt hàng anh/chị cần ngay từ kho.',
  ),
  n('Attachments', 'I am attaching a document that gives full details of ...', 'Tôi gửi kèm tài liệu nêu đầy đủ chi tiết về ...'),
  n(
    'Attachments',
    'I am attaching our current catalogue and price list as a pdf file.',
    'Tôi gửi kèm danh mục sản phẩm và bảng giá hiện tại dưới dạng tệp PDF.',
  ),
  n('Key points', 'You will see that ...', 'Anh/chị sẽ thấy rằng ...'),
  n(
    'Key points',
    'You will note that our line of ... is on special offer.',
    'Anh/chị sẽ thấy dòng sản phẩm ... của chúng tôi đang được ưu đãi đặc biệt.',
  ),
  n('Key points', 'You will also note that ...', 'Anh/chị cũng sẽ thấy rằng ...'),
  n('Key points', 'Our experience in this field includes ...', 'Kinh nghiệm của chúng tôi trong lĩnh vực này gồm ...'),
  n(
    'Answering questions',
    'We dispatch the goods within 24 hours of a firm order, and for first-time customers our minimum order is $1,000.',
    'Chúng tôi gửi hàng trong vòng 24 giờ sau khi có đơn chính thức, và đơn tối thiểu cho khách lần đầu là 1.000 đô la.',
  ),
  n('Answering questions', 'I am afraid that model is no longer available. However, ...', 'Tôi e là mẫu đó không còn nữa. Tuy nhiên, ...'),
  n('Close', 'We feel sure that ...', 'Chúng tôi tin chắc rằng ...'),
  n(
    'Close',
    'May I suggest that I call you at your convenience to discuss the matter further?',
    'Tôi xin phép gọi cho anh/chị vào lúc thuận tiện để bàn thêm về vấn đề này được không?',
  ),
  n(
    'Close',
    'If you need any further information, please do not hesitate to contact me. My direct line is ...',
    'Nếu cần thêm thông tin, xin đừng ngần ngại liên hệ với tôi. Số máy trực tiếp của tôi là ...',
  ),
])

situation({ id: 'making-order', part: 'Business', title: 'Making an order', titleVi: 'Đặt hàng (khách hàng)' }, [
  n(
    'Open',
    'Thank you for your recent email, and we accept your quotation.',
    'Cảm ơn email gần đây của anh/chị, chúng tôi đồng ý với báo giá.',
  ),
  n(
    'Open',
    'Our completed order form is attached, and we give full bank details below.',
    'Phiếu đặt hàng đã điền được gửi kèm, thông tin ngân hàng đầy đủ ở bên dưới.',
  ),
  n('Close', 'Please acknowledge receipt of this order.', 'Xin xác nhận đã nhận được đơn hàng này.'),
])

situation({ id: 'confirming-order', part: 'Business', title: 'Confirming an order', titleVi: 'Xác nhận đơn hàng (nhà cung cấp)' }, [
  n('Open', 'Your order has been received.', 'Đơn hàng của anh/chị đã được tiếp nhận.'),
  n('Open', 'We can confirm that your goods have been shipped.', 'Chúng tôi xác nhận hàng của anh/chị đã được gửi đi.'),
  n('Open', 'You can track shipping details on our website.', 'Anh/chị có thể theo dõi thông tin vận chuyển trên trang web của chúng tôi.'),
  n(
    'Open',
    'Due to exceptional demand these items are temporarily out of stock.',
    'Do nhu cầu tăng đột biến, các mặt hàng này tạm thời hết hàng.',
  ),
  n(
    'Open',
    'We hope to be able to ship your order within ... days and will keep you fully informed.',
    'Chúng tôi hy vọng có thể gửi đơn hàng trong vòng ... ngày và sẽ cập nhật đầy đủ cho anh/chị.',
  ),
  n('Open', 'We apologize for any inconvenience this may cause.', 'Chúng tôi xin lỗi vì mọi bất tiện có thể gây ra.'),
  n(
    'Close',
    'We are confident that the goods will meet your expectations.',
    'Chúng tôi tin rằng hàng hóa sẽ đáp ứng mong đợi của anh/chị.',
  ),
  n(
    'Close',
    'Should there be any questions, please do not hesitate to contact me, either by email or phone.',
    'Nếu có câu hỏi nào, xin đừng ngần ngại liên hệ với tôi qua email hoặc điện thoại.',
  ),
])

situation({ id: 'asking-payment', part: 'Business', title: 'Asking for payment', titleVi: 'Đòi thanh toán (nhà cung cấp)' }, [
  n(
    'First reminder: open',
    'We are writing concerning a payment of $12,600 for invoice number KJ678 which is now overdue.',
    'Chúng tôi viết thư về khoản thanh toán 12.600 đô la cho hóa đơn số KJ678 hiện đã quá hạn.',
  ),
  n('First reminder: open', 'A copy of the invoice is attached.', 'Bản sao hóa đơn được gửi kèm.'),
  n(
    'First reminder: open',
    'According to our records, the sum of $4,500 is still outstanding on your account.',
    'Theo ghi nhận của chúng tôi, tài khoản của anh/chị vẫn còn nợ 4.500 đô la.',
  ),
  n(
    'First reminder: action',
    'Please send a bank transfer to settle the account, or an explanation of why the balance is still outstanding.',
    'Xin chuyển khoản để thanh toán, hoặc giải thích vì sao khoản nợ vẫn chưa được trả.',
  ),
  n(
    'First reminder: action',
    'If you have already dealt with this matter, please disregard this email.',
    'Nếu anh/chị đã xử lý việc này, xin bỏ qua email này.',
  ),
  n(
    'First reminder: action',
    'We would appreciate your cooperation in resolving this matter as soon as possible.',
    'Chúng tôi rất mong anh/chị hợp tác giải quyết việc này sớm nhất có thể.',
  ),
  n(
    'Second reminder: open',
    "On (date) I wrote to you regarding your company's unpaid account, amounting to $4,500.",
    'Ngày (ngày), tôi đã viết thư cho anh/chị về khoản nợ chưa thanh toán của công ty anh/chị, tổng cộng 4.500 đô la.',
  ),
  n(
    'Second reminder: open',
    'May we please remind you that this amount is still outstanding.',
    'Chúng tôi xin nhắc rằng khoản tiền này vẫn chưa được thanh toán.',
  ),
  n(
    'Second reminder: open',
    'I wish to draw your attention to my previous emails of (dates) about the overdue payment on your account.',
    'Tôi muốn lưu ý anh/chị về các email trước của tôi ngày (ngày) về khoản thanh toán quá hạn.',
  ),
  n(
    'Second reminder: open',
    'We are very concerned that the matter has not yet received your attention.',
    'Chúng tôi rất lo ngại vì việc này vẫn chưa được anh/chị quan tâm.',
  ),
  n(
    'Second reminder: action',
    'We need a bank transfer in full settlement without further delay.',
    'Chúng tôi cần anh/chị chuyển khoản thanh toán đầy đủ ngay lập tức.',
  ),
  n(
    'Second reminder: action',
    'Clearly, this situation cannot be allowed to continue, and we must ask you to take immediate action to settle your account.',
    'Rõ ràng tình trạng này không thể tiếp diễn, và chúng tôi đề nghị anh/chị thanh toán ngay.',
  ),
  n(
    'Second reminder: action',
    'If you have any queries on this matter, please do not hesitate to contact me.',
    'Nếu có thắc mắc về việc này, xin đừng ngần ngại liên hệ với tôi.',
  ),
  n('Second reminder: action', 'Thank you for your cooperation.', 'Cảm ơn sự hợp tác của anh/chị.'),
  n(
    'Final demand: open',
    'Following my emails of (dates) I must inform you that we have still not received payment for the outstanding sum of $4,500.',
    'Tiếp theo các email ngày (ngày), tôi buộc phải thông báo rằng chúng tôi vẫn chưa nhận được khoản thanh toán 4.500 đô la.',
  ),
  n(
    'Final demand: open',
    'I wrote to you on (dates) regarding the balance of $12,600 on your account.',
    'Tôi đã viết thư cho anh/chị ngày (ngày) về khoản nợ 12.600 đô la.',
  ),
  n('Final demand: open', 'I attach copies of both emails.', 'Tôi gửi kèm bản sao của cả hai email.'),
  n('Final demand: open', 'This sum is now two months overdue.', 'Khoản tiền này hiện đã quá hạn hai tháng.'),
  n(
    'Final demand: action',
    'Unless we receive payment within seven days, we shall have no alternative but to take legal action to recover the money.',
    'Nếu không nhận được thanh toán trong vòng bảy ngày, chúng tôi buộc phải khởi kiện để thu hồi khoản tiền.',
  ),
  n(
    'Final demand: action',
    'In the meantime, your existing credit facilities have been suspended.',
    'Trong thời gian này, hạn mức tín dụng hiện tại của anh/chị bị tạm ngưng.',
  ),
])

situation({ id: 'complaints', part: 'Business', title: 'Complaints', titleVi: 'Khiếu nại (khách hàng)' }, [
  n(
    'Open',
    'I am writing in connection with my order FS690 which arrived this morning.',
    'Tôi viết thư về đơn hàng FS690 vừa đến sáng nay.',
  ),
  n(
    'Open',
    'I am writing to complain about the quality of a product I bought from your website.',
    'Tôi viết thư để phàn nàn về chất lượng một sản phẩm tôi mua trên trang web của anh/chị.',
  ),
  n(
    'Open',
    'I am writing to complain about the poor service we received from your company.',
    'Tôi viết thư để phàn nàn về dịch vụ kém mà chúng tôi nhận được từ công ty anh/chị.',
  ),
  n(
    'Open',
    'I am writing to draw your attention to the negative attitude of some people in your customer services section.',
    'Tôi viết thư để anh/chị lưu ý về thái độ tiêu cực của một số nhân viên bộ phận chăm sóc khách hàng.',
  ),
  n(
    'Complaint',
    'Our order dated 16 September clearly stated that we wanted 1,000 items, however you ...',
    'Đơn hàng ngày 16/9 của chúng tôi ghi rõ là cần 1.000 sản phẩm, nhưng anh/chị lại ...',
  ),
  n('Complaint', 'The goods were {faulty|damaged|in poor condition}.', 'Hàng bị lỗi / hư hỏng / trong tình trạng kém.'),
  n('Complaint', 'There seems to be {an error in the invoice|a misunderstanding}.', 'Có vẻ như hóa đơn có sai sót / có sự hiểu lầm.'),
  n(
    'Complaint',
    'The equipment I ordered has still not been delivered, despite my phone call to you last week to say that it is needed urgently.',
    'Thiết bị tôi đặt vẫn chưa được giao, dù tuần trước tôi đã gọi điện báo là cần gấp.',
  ),
  n('Complaint', 'The product I received was well below the standard expected.', 'Sản phẩm tôi nhận được kém xa tiêu chuẩn mong đợi.'),
  n(
    'Complaint',
    'To make matters worse, when I called your company staff ...',
    'Tệ hơn nữa, khi tôi gọi cho nhân viên công ty anh/chị ...',
  ),
  n('Request for action', 'Please replace the faulty goods as soon as possible.', 'Xin đổi hàng lỗi sớm nhất có thể.'),
  n(
    'Request for action',
    'We must insist on {an immediate replacement|a full refund}.',
    'Chúng tôi yêu cầu đổi hàng ngay / hoàn tiền toàn bộ.',
  ),
  n(
    'Request for action',
    'Unless I receive the goods by the end of this week, I will have no choice but to cancel my order.',
    'Nếu không nhận được hàng trước cuối tuần này, tôi buộc phải hủy đơn.',
  ),
  n(
    'Close',
    'I hope that you will deal with this matter promptly as it is causing me considerable inconvenience.',
    'Mong anh/chị xử lý việc này nhanh chóng vì nó đang gây cho tôi nhiều bất tiện.',
  ),
])

situation({ id: 'apologies', part: 'Business', title: 'Apologies', titleVi: 'Xin lỗi (nhà cung cấp)' }, [
  n('Open', 'I am writing in relation to your recent complaint.', 'Tôi viết thư liên quan đến khiếu nại gần đây của anh/chị.'),
  n('Apologizing', 'I was very concerned to learn about ...', 'Tôi rất lo lắng khi biết về ...'),
  n('Apologizing', 'Please accept my sincere apologies.', 'Xin anh/chị nhận lời xin lỗi chân thành của tôi.'),
  n(
    'Apologizing',
    'I would like to apologize for the inconvenience you have suffered.',
    'Tôi xin lỗi về những bất tiện anh/chị đã gặp phải.',
  ),
  n(
    'Denying responsibility',
    'We appreciate that this has caused you considerable inconvenience, but we cannot accept any responsibility in this matter.',
    'Chúng tôi hiểu việc này gây nhiều bất tiện cho anh/chị, nhưng chúng tôi không thể chịu trách nhiệm trong vấn đề này.',
  ),
  n(
    'Promising action',
    "Can you leave it with me? I'll look into the matter and get back to you tomorrow.",
    'Anh/chị cứ để tôi lo nhé? Tôi sẽ xem xét và trả lời anh/chị vào ngày mai.',
  ),
  n('Promising action', 'I have looked into the matter and ...', 'Tôi đã xem xét vấn đề và ...'),
  n('Promising action', 'I have spoken to the staff involved, and ...', 'Tôi đã nói chuyện với nhân viên liên quan và ...'),
  n(
    'Promising action',
    'We will {send replacement items|give you a refund} immediately.',
    'Chúng tôi sẽ gửi hàng thay thế / hoàn tiền ngay.',
  ),
  n('Promising action', 'I can assure you that this will not happen again.', 'Tôi cam đoan việc này sẽ không tái diễn.'),
  n(
    'Promising action',
    "We're having a temporary problem with ... We're doing everything we can to sort it out.",
    'Chúng tôi đang gặp sự cố tạm thời với ... Chúng tôi đang làm mọi cách để khắc phục.',
  ),
  n(
    'Compensation',
    'To compensate for the inconvenience, we would like to offer you ...',
    'Để bù đắp cho sự bất tiện, chúng tôi xin gửi tặng anh/chị ...',
  ),
  n('Close', 'Thank you for bringing this matter to my attention.', 'Cảm ơn anh/chị đã báo cho tôi biết việc này.'),
  n('Close', 'Please accept my assurance that it will not happen again.', 'Tôi xin cam đoan việc này sẽ không xảy ra nữa.'),
  n(
    'Close',
    'Once again, I hope you will accept my apologies for the inconvenience caused.',
    'Một lần nữa, mong anh/chị nhận lời xin lỗi của tôi vì sự bất tiện đã gây ra.',
  ),
  n(
    'Close',
    'I very much hope you will continue to use our services in the future.',
    'Tôi rất mong anh/chị tiếp tục sử dụng dịch vụ của chúng tôi.',
  ),
  n(
    'Close',
    'If you have any further queries, please do not hesitate to contact me on my direct line ...',
    'Nếu có thắc mắc gì thêm, xin đừng ngần ngại gọi cho tôi theo số máy trực tiếp ...',
  ),
])

// ================================ Personal ================================

situation({ id: 'being-friendly', part: 'Personal', title: 'Being friendly', titleVi: 'Viết thân thiện' }, [
  n('You heard something, but you are not sure', 'It seems that ...', 'Có vẻ như ...'),
  n('You heard something, but you are not sure', 'Apparently, ...', 'Nghe nói là ...'),
  n('Something is true, but surprising', 'Actually, ...', 'Thật ra ...'),
  n('Something is true, but surprising', 'In fact, ...', 'Thực tế là ...'),
  n('Something is obvious or already known', 'Obviously, ...', 'Rõ ràng là ...'),
  n('Something is obvious or already known', 'Of course ...', 'Tất nhiên ...'),
  n('Good or bad fortune', 'Luckily, ...', 'May mắn là ...'),
  n('Saying what you really think', 'To be honest, ...', 'Thành thật mà nói ...'),
  n('Saying what you really think', 'Frankly, ...', 'Nói thẳng ra ...'),
  n('Going back to a topic', 'Well, ...', 'À, ...'),
  n('Going back to a topic', 'So, ...', 'Vậy, ...'),
  n('Going back to a topic', 'Anyway, ...', 'Dù sao thì ...'),
  n('Changing the topic', 'By the way, ...', 'Nhân tiện ...'),
  n('Summarizing the most important point', 'Basically, ...', 'Về cơ bản ...'),
])

situation({ id: 'asking-advice', part: 'Personal', title: 'Asking for advice', titleVi: 'Xin lời khuyên' }, [
  p(
    'Open',
    ["I'd like your advice about a problem I have.", 'Tôi muốn xin lời khuyên của anh/chị về một vấn đề tôi đang gặp.'],
    ["I've got a bit of a problem.", 'Mình đang gặp chút rắc rối.'],
  ),
  p(
    'Asking for advice',
    ['I was wondering if you had any ideas about ...?', 'Không biết anh/chị có ý kiến gì về ... không?'],
    ['Do you have any ideas about ...?', 'Bạn có ý tưởng gì về ... không?'],
  ),
  p(
    'Asking for advice',
    ['What would you advise me to do?', 'Anh/chị khuyên tôi nên làm gì?'],
    ['What should I do?', 'Mình nên làm gì đây?'],
  ),
  p(
    'Close',
    ['Please write back when you have the time and let me know what you think.', 'Khi nào rảnh xin anh/chị hồi âm và cho tôi biết ý kiến.'],
    ['Please email me when you get the chance.', 'Có dịp thì email cho mình nhé.'],
  ),
])

situation({ id: 'giving-advice', part: 'Personal', title: 'Giving advice', titleVi: 'Đưa ra lời khuyên' }, [
  p(
    'Open',
    ['I was sorry to hear about your current difficulties.', 'Tôi rất tiếc khi biết về những khó khăn hiện tại của anh/chị.'],
    ["I'm sorry you're having such a hard time at the moment.", 'Tiếc là dạo này bạn gặp nhiều khó khăn quá.'],
  ),
  p(
    'Giving advice',
    ['I think it might be a good idea to ...', 'Tôi nghĩ có lẽ nên ...'],
    ['I think you should ...', 'Mình nghĩ bạn nên ...'],
  ),
  f('Giving advice', 'Have you thought of ... (+ing)?', 'Anh/chị đã nghĩ đến việc ... chưa?'),
  p('Result', ['This would mean that ...', 'Như vậy có nghĩa là ...'], ['That way, ...', 'Như thế thì ...']),
  p(
    'Options',
    ['I think this option would be preferable to ... (+ing)', 'Tôi nghĩ phương án này sẽ tốt hơn là ...'],
    ["I think it's better than ... (+ing)", 'Mình nghĩ như vậy tốt hơn là ...'],
  ),
  p(
    'Close',
    ['I hope I have been of some help.', 'Hy vọng tôi đã giúp được phần nào.'],
    ["I hope I've helped a bit.", 'Mong là mình đã giúp được chút ít.'],
  ),
])

situation({ id: 'suggestions', part: 'Personal', title: 'Suggestions', titleVi: 'Gợi ý' }, [
  n('Making a suggestion', 'I think we should ...', 'Tôi nghĩ chúng ta nên ...'),
  n('Making a suggestion', 'I suggest that we ...', 'Tôi đề nghị chúng ta ...'),
  n('Making a suggestion', "Let's go to ...", 'Mình đi ... đi.'),
  n('Making a suggestion', 'Shall we go to ...?', 'Mình đi ... nhé?'),
  n('Making a suggestion', 'Perhaps we could go to ...?', 'Có lẽ chúng ta có thể đi ...?'),
  n('Making a suggestion', "Why don't we go to ...?", 'Sao chúng ta không đi ...?'),
  n('Making a suggestion', 'I suggest ...', 'Tôi đề nghị ...'),
  n('Making a suggestion', 'How about going to ...?', 'Đi ... thì sao?'),
  n('Accepting', "It's a great idea!", 'Ý hay đấy!'),
  n('Accepting', 'I think your idea would work really well.', 'Tôi nghĩ ý tưởng của anh/chị sẽ rất hiệu quả.'),
  n('Accepting', 'It might be worth trying.', 'Có lẽ đáng để thử.'),
  n('Rejecting', "I'm not so sure about your idea.", 'Tôi không chắc lắm về ý tưởng của anh/chị.'),
  n(
    'Rejecting',
    "It sounds like a good idea, but I don't think it would work in practice.",
    'Nghe thì hay, nhưng tôi không nghĩ nó sẽ hiệu quả trong thực tế.',
  ),
  n('Rejecting', 'It sounds like a good idea, but I can see one or two problems.', 'Nghe thì hay, nhưng tôi thấy có một vài vấn đề.'),
])

situation({ id: 'special-situations', part: 'Personal', title: 'Special situations', titleVi: 'Những dịp đặc biệt' }, [
  n('Thanks', 'Just a quick note to say many thanks for ...', 'Vài dòng để cảm ơn rất nhiều vì ...'),
  n('Thanks', 'I really appreciate everything that you have done.', 'Tôi thật sự trân trọng mọi điều anh/chị đã làm.'),
  n('Good luck', 'Good luck with ...', 'Chúc may mắn với ...'),
  n(
    'Good luck',
    'I would like to take this opportunity to wish you every success in the future.',
    'Nhân dịp này tôi xin chúc anh/chị thành công trong tương lai.',
  ),
  n('Congratulations', 'Many congratulations on your {promotion|new job}.', 'Chúc mừng anh/chị được thăng chức / có công việc mới.'),
  n('Congratulations', 'I was delighted to hear the news about ...', 'Tôi rất vui khi nghe tin về ...'),
  n('Congratulations', 'Well done!', 'Giỏi lắm!'),
  n('Best wishes', 'Please give my best {wishes|regards} to ...', 'Cho tôi gửi lời chúc / hỏi thăm tới ...'),
  n('Bad news', 'I was so sorry to hear about ...', 'Tôi rất tiếc khi nghe tin về ...'),
  n('Bad news', "I was really sorry to hear you're not well ...", 'Tôi rất tiếc khi biết anh/chị không khỏe ...'),
  n('Bad news', 'Hope you feel better soon.', 'Mong anh/chị sớm khỏe lại.'),
  n('Bad news', "If there's anything I can do to help, let me know.", 'Nếu tôi có thể giúp gì, cứ cho tôi biết.'),
])

// ================================ Job application ================================

situation({ id: 'job-application', part: 'Job application', title: 'Job application', titleVi: 'Thư xin việc' }, [
  n('Greeting', 'Dear {Sir|Madam},', 'Kính gửi ông/bà,'),
  n(
    'Reason for writing',
    'With reference to your advertisement on the ... website, I am interested in applying for the post of ...',
    'Liên quan đến tin tuyển dụng của quý công ty trên trang ..., tôi muốn ứng tuyển vị trí ...',
  ),
  n(
    'Your background and experience',
    'I am 26 years old and am currently studying for a degree in ... at ... University.',
    'Tôi 26 tuổi và đang học ngành ... tại Đại học ...',
  ),
  n('Your background and experience', 'For the last two months I have been working as a ... at ...', 'Hai tháng qua tôi làm ... tại ...'),
  n('The job itself', 'I am interested in this job because ...', 'Tôi quan tâm đến công việc này vì ...'),
  n('The job itself', 'I feel that I would be well-suited for this job.', 'Tôi thấy mình rất phù hợp với công việc này.'),
  n('The job itself', 'I have a lot of experience in ...', 'Tôi có nhiều kinh nghiệm về ...'),
  n('Referring to your CV', 'I have attached my CV as a Word document.', 'Tôi gửi kèm CV dưới dạng tệp Word.'),
  n('Referring to your CV', 'You will notice that I ... as well as ...', 'Ông/bà sẽ thấy rằng tôi ... cũng như ...'),
  n('Referring to your CV', 'You will also notice that ...', 'Ông/bà cũng sẽ thấy rằng ...'),
  n('Final comments', 'I would be grateful if you would consider my application.', 'Tôi rất biết ơn nếu ông/bà xem xét hồ sơ của tôi.'),
  n(
    'Final comments',
    'You will see from my CV that two people can be contacted as references, one is ... and the other is from ...',
    'Trong CV có hai người tham chiếu ông/bà có thể liên hệ, một người là ... và người kia từ ...',
  ),
  n('Final comments', 'I am available for interview in ...', 'Tôi có thể phỏng vấn tại ...'),
  n(
    'Final comments',
    'I am available for interview by phone any weekday afternoon, and you can email me or telephone me on the number below.',
    'Tôi có thể phỏng vấn qua điện thoại vào buổi chiều các ngày trong tuần; ông/bà có thể email hoặc gọi cho tôi theo số bên dưới.',
  ),
  n('Close', 'Yours faithfully', 'Trân trọng (khi không biết tên người nhận)'),
])

// ================================ Reports ================================

situation({ id: 'reports', part: 'Reports', title: 'Reports', titleVi: 'Viết báo cáo' }, [
  n(
    'Introduction',
    'As requested at the Board meeting of 18 April, here is my report.',
    'Theo yêu cầu tại cuộc họp Hội đồng ngày 18/4, xin gửi báo cáo của tôi.',
  ),
  n(
    'Introduction',
    'The report will {discuss|consider|describe|analyze|review} ...',
    'Báo cáo sẽ thảo luận / xem xét / mô tả / phân tích / đánh giá ...',
  ),
  n('Introduction', 'The report is based on ...', 'Báo cáo dựa trên ...'),
  n('Introduction', 'I have divided the report into three sections.', 'Tôi chia báo cáo thành ba phần.'),
  n('Findings', 'The {findings|figures|results|investigations} show that ...', 'Các phát hiện / số liệu / kết quả / điều tra cho thấy ...'),
  n('Findings', 'It appears that ...', 'Có vẻ như ...'),
  n('Findings', 'This has led to a situation where ...', 'Điều này dẫn đến tình trạng ...'),
  n('Findings', 'The {graph|table} shows that ...', 'Biểu đồ / bảng cho thấy ...'),
  n('Signposts', 'As can be seen in {table 1|section 2|figure 3}, ...', 'Như có thể thấy ở bảng 1 / mục 2 / hình 3, ...'),
  n('Signposts', 'As mentioned above, ...', 'Như đã đề cập ở trên, ...'),
  n('Signposts', '..., see below.', '..., xem bên dưới.'),
  n(
    'Signposts',
    '... and I will discuss this in more detail {below|in section 3.2}.',
    '... và tôi sẽ bàn chi tiết hơn ở bên dưới / ở mục 3.2.',
  ),
  n('Conclusion', 'I {would like to|} {suggest|recommend} that ...', 'Tôi (muốn) đề xuất / khuyến nghị rằng ...'),
  n('Conclusion', 'My specific recommendations are as follows.', 'Các khuyến nghị cụ thể của tôi như sau.'),
  n('Closing comments', 'Please have a look at the report and let me have your comments.', 'Xin anh/chị xem báo cáo và cho tôi ý kiến.'),
  n('Closing comments', 'Please feel free to contact me if you have any questions.', 'Có câu hỏi gì anh/chị cứ liên hệ với tôi.'),
])

situation({ id: 'linking-words', part: 'Reports', title: 'Linking words', titleVi: 'Từ nối' }, [
  n('Sequence', '{Firstly|secondly|finally}', 'Thứ nhất / thứ hai / cuối cùng'),
  n('Talking generally', '{In general|usually|on the whole}', 'Nói chung / thường thì / nhìn chung'),
  n('Contrast', '{However|nevertheless|on the other hand}', 'Tuy nhiên / dù vậy / mặt khác'),
  n('Adding another point', '{In addition|moreover|on another point}', 'Ngoài ra / hơn nữa / một điểm khác'),
  n('Examples', '{For example|for instance|e.g.}', 'Ví dụ / chẳng hạn'),
  n('Alternatives', '{Either ... or ...|alternatively|instead of ...}', 'Hoặc ... hoặc ... / hoặc là / thay vì ...'),
  n('Real (surprising) situation', '{In fact|actually|as a matter of fact},', 'Thực tế là / thật ra'),
  n('Something is obvious', '{Clearly|obviously|of course}', 'Rõ ràng / hiển nhiên / tất nhiên'),
  n('Most important point', '{Especially|above all|in particular}', 'Đặc biệt / trên hết / nhất là'),
  n('Rephrasing', '{In other words|that is to say|i.e.}', 'Nói cách khác / tức là'),
  n('Result or consequence', '{As a result|therefore|for this reason}', 'Kết quả là / do đó / vì lý do này'),
  n('New topic', '{In relation to|regarding|with reference to}', 'Liên quan đến / về / nói về'),
])

situation({ id: 'balanced-style', part: 'Reports', title: 'Careful, balanced style', titleVi: 'Văn phong cân nhắc' }, [
  n('Giving both sides of an argument', 'In general ..., however ...', 'Nhìn chung ..., tuy nhiên ...'),
  n('Giving both sides of an argument', 'On the whole ..., but ...', 'Nhìn chung ..., nhưng ...'),
  n('Making a statement less general', '{Many|some} ...', 'Nhiều / một số ...'),
  n('Making a statement less general', '{Usually|typically|often} ...', 'Thường / thông thường / hay ...'),
  n('Making a statement less certain', 'It is {possible|probable} that ...', 'Có thể / nhiều khả năng là ...'),
  n('Making a statement less certain', 'It {seems|appears} that ...', 'Có vẻ như ...'),
  n('Making a statement less certain', '... tends to be ...', '... có xu hướng ...'),
  n(
    'Making a comparison less strong',
    '{Substantially|considerably|much} (+ comparative adjective)',
    'Đáng kể / khá nhiều / nhiều (+ tính từ so sánh hơn)',
  ),
  n(
    'Making a comparison less strong',
    '{Significantly|relatively} (+ comparative adjective)',
    'Rõ rệt / tương đối (+ tính từ so sánh hơn)',
  ),
  n('Making a comparison less strong', '{Marginally|slightly} (+ comparative adjective)', 'Hơi / một chút (+ tính từ so sánh hơn)'),
  n('Concluding', 'On balance, ...', 'Cân nhắc mọi mặt, ...'),
  n('Concluding', 'Taking all the above points into consideration, ...', 'Xem xét tất cả các điểm trên, ...'),
])

export const EMAIL_SITUATIONS: EmailSituation[] = situations
export const EMAIL_PHRASES: EmailPhrase[] = phrases
