// Irregular verbs: base form, past simple and past participle, from the e-grammar.org list
// (www.e-grammar.org/irregular-verbs-list/). Archaic, rare and offensive verbs are left out; American forms come first.

export type VerbGroupId = 'aaa' | 'abb' | 'aba' | 'aab' | 'abc'

export type IrregularVerb = {
  base: string
  /** Accepted variants; the first is the one shown first. */
  past: string[]
  participle: string[]
  /** Vietnamese, the verb's most common sense. */
  meaning: string
}

export const VERB_GROUPS: { id: VerbGroupId; name: string; example: string; tip: string }[] = [
  {
    id: 'aaa',
    name: 'A – A – A',
    example: 'cut – cut – cut',
    tip: 'Ba dạng giống hệt nhau. Phần lớn kết thúc bằng -t hoặc -d.',
  },
  {
    id: 'abb',
    name: 'A – B – B',
    example: 'buy – bought – bought',
    tip: 'Quá khứ và quá khứ phân từ giống nhau. Học theo vần: -ought/-aught, -ept, -ent, -ound, -old.',
  },
  {
    id: 'aba',
    name: 'A – B – A',
    example: 'come – came – come',
    tip: 'Quá khứ phân từ quay về dạng gốc. Chỉ có vài động từ, đáng thuộc riêng.',
  },
  {
    id: 'aab',
    name: 'A – A – B',
    example: 'beat – beat – beaten',
    tip: 'Quá khứ giống dạng gốc, quá khứ phân từ thêm -en.',
  },
  {
    id: 'abc',
    name: 'A – B – C',
    example: 'sing – sang – sung',
    tip: 'Ba dạng khác nhau. Học theo mẫu: i – a – u, -ew – -own, -o – -en, -ore – -orn.',
  },
]

const v = (base: string, past: string, participle: string, meaning: string): IrregularVerb => ({
  base,
  past: past.split('/'),
  participle: participle.split('/'),
  meaning,
})

export const IRREGULAR_VERBS: IrregularVerb[] = [
  // A – A – A
  v('cut', 'cut', 'cut', 'cắt'),
  v('put', 'put', 'put', 'đặt, để'),
  v('let', 'let', 'let', 'để cho, cho phép'),
  v('set', 'set', 'set', 'đặt, thiết lập'),
  v('beset', 'beset', 'beset', 'bủa vây, gây khó khăn'),
  v('upset', 'upset', 'upset', 'làm buồn, làm đảo lộn'),
  v('bet', 'bet', 'bet', 'đánh cược'),
  v('hit', 'hit', 'hit', 'đánh, va vào'),
  v('slit', 'slit', 'slit', 'rạch, xẻ'),
  v('split', 'split', 'split', 'chia, tách'),
  v('shut', 'shut', 'shut', 'đóng'),
  v('hurt', 'hurt', 'hurt', 'làm đau'),
  v('burst', 'burst', 'burst', 'nổ, vỡ tung'),
  v('cast', 'cast', 'cast', 'ném; chọn vai'),
  v('broadcast', 'broadcast/broadcasted', 'broadcast/broadcasted', 'phát sóng'),
  v('forecast', 'forecast/forecasted', 'forecast/forecasted', 'dự báo'),
  v('cost', 'cost', 'cost', 'có giá, tốn'),
  v('thrust', 'thrust', 'thrust', 'đẩy mạnh, đâm'),
  v('bid', 'bid/bade', 'bid/bidden', 'trả giá, đấu thầu'),
  v('rid', 'rid', 'rid', 'loại bỏ'),
  v('read', 'read', 'read', 'đọc'),
  v('shed', 'shed', 'shed', 'rụng, làm đổ'),
  v('spread', 'spread', 'spread', 'trải ra, lan truyền'),

  // A – B – B
  // -ought / -aught
  v('bring', 'brought', 'brought', 'mang đến'),
  v('buy', 'bought', 'bought', 'mua'),
  v('fight', 'fought', 'fought', 'đánh nhau, chiến đấu'),
  v('seek', 'sought', 'sought', 'tìm kiếm'),
  v('think', 'thought', 'thought', 'nghĩ'),
  v('catch', 'caught', 'caught', 'bắt, bắt kịp'),
  v('teach', 'taught', 'taught', 'dạy'),
  // long vowel → short vowel + t
  v('keep', 'kept', 'kept', 'giữ'),
  v('sleep', 'slept', 'slept', 'ngủ'),
  v('oversleep', 'overslept', 'overslept', 'ngủ quên'),
  v('sweep', 'swept', 'swept', 'quét'),
  v('weep', 'wept', 'wept', 'khóc'),
  v('creep', 'crept', 'crept', 'bò, rón rén'),
  v('leap', 'leaped/leapt', 'leaped/leapt', 'nhảy vọt'),
  v('kneel', 'knelt/kneeled', 'knelt/kneeled', 'quỳ'),
  v('feel', 'felt', 'felt', 'cảm thấy'),
  v('deal', 'dealt', 'dealt', 'giải quyết, xử lý'),
  v('mean', 'meant', 'meant', 'có nghĩa là, ý muốn nói'),
  v('dream', 'dreamed/dreamt', 'dreamed/dreamt', 'mơ'),
  v('lean', 'leaned/leant', 'leaned/leant', 'dựa, nghiêng'),
  v('leave', 'left', 'left', 'rời đi, để lại'),
  v('lose', 'lost', 'lost', 'mất, thua'),
  // -ed or -t
  v('burn', 'burned/burnt', 'burned/burnt', 'đốt cháy'),
  v('learn', 'learned/learnt', 'learned/learnt', 'học'),
  v('smell', 'smelled/smelt', 'smelled/smelt', 'ngửi, có mùi'),
  v('spoil', 'spoiled/spoilt', 'spoiled/spoilt', 'làm hỏng; chiều hư'),
  v('dwell', 'dwelled/dwelt', 'dwelled/dwelt', 'cư ngụ; nghĩ mãi về'),
  // -d → -t
  v('bend', 'bent', 'bent', 'uốn cong, cúi'),
  v('lend', 'lent', 'lent', 'cho mượn'),
  v('send', 'sent', 'sent', 'gửi'),
  v('spend', 'spent', 'spent', 'tiêu (tiền), dành (thời gian)'),
  v('build', 'built', 'built', 'xây dựng'),
  // -aid / -ade / -ard
  v('lay', 'laid', 'laid', 'đặt, đẻ (trứng)'),
  v('pay', 'paid', 'paid', 'trả tiền'),
  v('say', 'said', 'said', 'nói'),
  v('make', 'made', 'made', 'làm, tạo ra'),
  v('have', 'had', 'had', 'có'),
  v('hear', 'heard', 'heard', 'nghe'),
  v('overhear', 'overheard', 'overheard', 'nghe lỏm'),
  // -ound
  v('bind', 'bound', 'bound', 'buộc, ràng buộc'),
  v('find', 'found', 'found', 'tìm thấy'),
  v('grind', 'ground', 'ground', 'xay, nghiền'),
  v('wind', 'wound', 'wound', 'cuộn, lên dây'),
  // long vowel → short vowel + d
  v('bleed', 'bled', 'bled', 'chảy máu'),
  v('breed', 'bred', 'bred', 'nuôi, sinh sản'),
  v('feed', 'fed', 'fed', 'cho ăn'),
  v('flee', 'fled', 'fled', 'chạy trốn'),
  v('lead', 'led', 'led', 'dẫn dắt'),
  v('speed', 'sped/speeded', 'sped/speeded', 'tăng tốc, chạy nhanh'),
  v('meet', 'met', 'met', 'gặp'),
  // -ung / -uck / -uck
  v('cling', 'clung', 'clung', 'bám chặt'),
  v('fling', 'flung', 'flung', 'ném mạnh, quăng'),
  v('sting', 'stung', 'stung', 'chích, đốt'),
  v('string', 'strung', 'strung', 'xâu, căng dây'),
  v('swing', 'swung', 'swung', 'đu đưa'),
  v('wring', 'wrung', 'wrung', 'vắt, xoắn'),
  v('hang', 'hung/hanged', 'hung/hanged', 'treo'),
  v('spin', 'spun', 'spun', 'quay tròn'),
  v('dig', 'dug', 'dug', 'đào'),
  v('stick', 'stuck', 'stuck', 'dán, mắc kẹt'),
  v('strike', 'struck', 'struck', 'đánh, đình công'),
  // -old / -eld
  v('sell', 'sold', 'sold', 'bán'),
  v('tell', 'told', 'told', 'kể, bảo'),
  v('foretell', 'foretold', 'foretold', 'tiên đoán'),
  v('hold', 'held', 'held', 'cầm, tổ chức'),
  // -ood
  v('stand', 'stood', 'stood', 'đứng'),
  v('understand', 'understood', 'understood', 'hiểu'),
  v('withstand', 'withstood', 'withstood', 'chịu đựng, chống lại'),
  // other vowel changes
  v('shine', 'shone', 'shone', 'chiếu sáng'),
  v('shoot', 'shot', 'shot', 'bắn, quay phim'),
  v('sit', 'sat', 'sat', 'ngồi'),
  v('spit', 'spat/spit', 'spat/spit', 'khạc, nhổ'),
  v('slide', 'slid', 'slid', 'trượt'),
  v('win', 'won', 'won', 'thắng'),

  // A – B – A
  v('come', 'came', 'come', 'đến'),
  v('become', 'became', 'become', 'trở thành'),
  v('run', 'ran', 'run', 'chạy; điều hành'),

  // A – A – B
  v('beat', 'beat', 'beaten', 'đánh bại, đánh'),

  // A – B – C
  // i – a – u
  v('begin', 'began', 'begun', 'bắt đầu'),
  v('drink', 'drank', 'drunk', 'uống'),
  v('ring', 'rang', 'rung', 'reo, gọi điện'),
  v('sing', 'sang', 'sung', 'hát'),
  v('sink', 'sank', 'sunk', 'chìm'),
  v('shrink', 'shrank', 'shrunk', 'co lại'),
  v('spring', 'sprang', 'sprung', 'nhảy bật lên'),
  v('stink', 'stank', 'stunk', 'bốc mùi hôi'),
  v('swim', 'swam', 'swum', 'bơi'),
  // -ew – -own
  v('blow', 'blew', 'blown', 'thổi'),
  v('grow', 'grew', 'grown', 'lớn lên, trồng'),
  v('know', 'knew', 'known', 'biết'),
  v('throw', 'threw', 'thrown', 'ném'),
  v('fly', 'flew', 'flown', 'bay'),
  v('draw', 'drew', 'drawn', 'vẽ; kéo'),
  v('withdraw', 'withdrew', 'withdrawn', 'rút (tiền), rút lui'),
  v('show', 'showed', 'shown', 'cho xem, chỉ'),
  // -o – -en
  v('break', 'broke', 'broken', 'làm vỡ'),
  v('speak', 'spoke', 'spoken', 'nói'),
  v('wake', 'woke', 'woken', 'thức dậy'),
  v('awake', 'awoke/awaked', 'awoken', 'thức tỉnh'),
  v('choose', 'chose', 'chosen', 'chọn'),
  v('freeze', 'froze', 'frozen', 'đóng băng'),
  v('steal', 'stole', 'stolen', 'ăn trộm'),
  v('weave', 'wove', 'woven', 'dệt'),
  v('forget', 'forgot', 'forgotten', 'quên'),
  v('get', 'got', 'gotten/got', 'nhận được, trở nên'),
  // -ore – -orn
  v('bear', 'bore', 'born', 'chịu đựng; sinh ra'),
  v('swear', 'swore', 'sworn', 'thề; chửi thề'),
  v('tear', 'tore', 'torn', 'xé'),
  v('wear', 'wore', 'worn', 'mặc, đội, đeo'),
  // i – o – iven / idden
  v('drive', 'drove', 'driven', 'lái xe'),
  v('strive', 'strove', 'striven', 'cố gắng, phấn đấu'),
  v('ride', 'rode', 'ridden', 'cưỡi, đi (xe)'),
  v('stride', 'strode', 'stridden', 'sải bước'),
  v('rise', 'rose', 'risen', 'mọc, tăng lên'),
  v('arise', 'arose', 'arisen', 'nảy sinh, xuất hiện'),
  v('write', 'wrote', 'written', 'viết'),
  v('bite', 'bit', 'bitten', 'cắn'),
  v('hide', 'hid', 'hidden', 'giấu, trốn'),
  v('forbid', 'forbade/forbad', 'forbidden', 'cấm'),
  // -ook – -aken
  v('take', 'took', 'taken', 'lấy, cầm'),
  v('mistake', 'mistook', 'mistaken', 'nhầm lẫn'),
  v('undertake', 'undertook', 'undertaken', 'đảm nhận'),
  v('shake', 'shook', 'shaken', 'lắc, rung'),
  // -ave – -iven
  v('give', 'gave', 'given', 'cho, đưa'),
  v('forgive', 'forgave', 'forgiven', 'tha thứ'),
  // -ell – -allen, -aw – -een
  v('fall', 'fell', 'fallen', 'ngã, rơi'),
  v('befall', 'befell', 'befallen', 'xảy đến (điều xấu)'),
  v('see', 'saw', 'seen', 'nhìn thấy'),
  v('foresee', 'foresaw', 'foreseen', 'thấy trước'),
  // the rest
  v('eat', 'ate', 'eaten', 'ăn'),
  v('lie', 'lay', 'lain', 'nằm'),
  v('do', 'did', 'done', 'làm'),
  v('undo', 'undid', 'undone', 'tháo, hủy thao tác'),
  v('go', 'went', 'gone', 'đi'),
  v('be', 'was/were', 'been', 'thì, là, ở'),
]

/** The pattern of a verb's forms, read from the first variant of each. */
export function verbGroup(verb: IrregularVerb): VerbGroupId {
  const base = verb.base
  const past = verb.past[0]
  const participle = verb.participle[0]
  if (base === past && past === participle) return 'aaa'
  if (past === participle) return 'abb'
  if (base === participle) return 'aba'
  if (base === past) return 'aab'
  return 'abc'
}
