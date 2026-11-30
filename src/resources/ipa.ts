/**
 * The sounds of General American English, in the order of vocabulary.com's IPA chart
 * (https://www.vocabulary.com/resources/ipa-pronunciation/), whose recordings the page links to: the
 * audio stays on their CDN, nothing is copied into the repo. Extracted on 2026-11-30.
 *
 * Examples mark the letters that make the sound with [brackets]. Tips and the `hard` flags are this
 * app's own, written for Vietnamese speakers.
 */

export type IpaGroup = 'consonant' | 'vowel' | 'rare'

export type IpaSound = {
  symbol: string
  group: IpaGroup
  examples: string[]
  audio: string
  /** A sound Vietnamese lacks or that Vietnamese speakers commonly get wrong */
  hard: boolean
  /** How to make the sound, in Vietnamese */
  tip: string
}

export const IPA_GROUPS: Array<{ id: IpaGroup; label: string }> = [
  { id: 'consonant', label: 'Consonants' },
  { id: 'vowel', label: 'Vowels' },
  { id: 'rare', label: 'Less common sounds' },
]

const CDN = 'https://cdn.vocabulary.com/media/dictionary/ipa/'

export const IPA_SOUNDS: IpaSound[] = [
  {
    symbol: 'p',
    group: 'consonant',
    examples: ['[p]it', 'li[p]'],
    audio: CDN + 'consonants/p-1it7yor.mp3',
    hard: false,
    tip: "Như 'p' nhưng bật hơi mạnh ở đầu từ. Ở cuối từ (lip) vẫn mím môi rồi nhả nhẹ, đừng nuốt mất.",
  },
  {
    symbol: 'b',
    group: 'consonant',
    examples: ['[b]it', 'tu[b]'],
    audio: CDN + 'consonants/b-1r9c1qm.mp3',
    hard: false,
    tip: "Như 'b' tiếng Việt nhưng nhẹ hơn. Ở cuối từ (tub) vẫn phải đọc ra, đừng đổi thành 'p'.",
  },
  {
    symbol: 't',
    group: 'consonant',
    examples: ['[t]ip', 'si[t]'],
    audio: CDN + 'consonants/t-1ygqg9g.mp3',
    hard: false,
    tip: "Đầu lưỡi chạm lợi trên rồi bật hơi mạnh, nghe gần 'th' tiếng Việt. Âm cuối (sit) phải nghe rõ.",
  },
  {
    symbol: 'd',
    group: 'consonant',
    examples: ['[d]ig', 'sa[d]'],
    audio: CDN + 'consonants/d-9gcnn8.mp3',
    hard: false,
    tip: "Đầu lưỡi chạm lợi trên, giống 'đ' nhưng lưỡi đặt cao hơn. Ở cuối từ (sad) đừng bỏ.",
  },
  {
    symbol: 'k',
    group: 'consonant',
    examples: ['[c]up', 's[k]y', '[c]li[ck]'],
    audio: CDN + 'consonants/k-19h13fx.mp3',
    hard: false,
    tip: "Như 'c' nhưng bật hơi mạnh ở đầu từ (cup). Sau 's' (sky) thì không bật hơi. Âm cuối (click) phải nghe được.",
  },
  {
    symbol: 'g',
    group: 'consonant',
    examples: ['[g]uy', 'ba[g]'],
    audio: CDN + 'consonants/g-yfu8hw.mp3',
    hard: false,
    tip: "Như 'g' tiếng Việt nhưng tắc hẳn rồi mới bật ra. Ở cuối từ (bag) đừng bỏ.",
  },
  {
    symbol: 'm',
    group: 'consonant',
    examples: ['[m]y', 'ja[m]'],
    audio: CDN + 'consonants/m-guw48u.mp3',
    hard: false,
    tip: "Như 'm' tiếng Việt.",
  },
  {
    symbol: 'n',
    group: 'consonant',
    examples: ['[n]ot', 'ra[n]'],
    audio: CDN + 'consonants/n-1smc314.mp3',
    hard: false,
    tip: "Như 'n' tiếng Việt.",
  },
  {
    symbol: 'ŋ',
    group: 'consonant',
    examples: ['si[ng]', 'fi[ng]er', 'li[n]k'],
    audio: CDN + 'consonants/eng-k596t3.mp3',
    hard: false,
    tip: "Như 'ng' tiếng Việt. Trong 'finger' có thêm /g/ phía sau, còn 'singer' thì không.",
  },
  {
    symbol: 'tʃ',
    group: 'consonant',
    examples: ['[ch]eck', 'et[ch]'],
    audio: CDN + 'consonants/voiceless_affricate-1athyop.mp3',
    hard: true,
    tip: "Không phải 'ch' tiếng Việt: chu môi, đầu lưỡi chạm lợi rồi bật ra kèm tiếng xì. Âm cuối (etch) phải bật hơi.",
  },
  {
    symbol: 'dʒ',
    group: 'consonant',
    examples: ['[j]ust', '[g]iant', '[j]u[dg]e', 'a[g]e'],
    audio: CDN + 'consonants/voiced_affricate-1f87c12.mp3',
    hard: true,
    tip: "Giống /tʃ/ nhưng rung dây thanh. Đừng đọc thành 'gi' hay 'd' tiếng Việt.",
  },
  {
    symbol: 'f',
    group: 'consonant',
    examples: ['[f]ish', 'cu[ff]'],
    audio: CDN + 'consonants/f-1o300yb.mp3',
    hard: false,
    tip: "Như 'ph' tiếng Việt. Ở cuối từ (cuff) vẫn giữ hơi, đừng bỏ.",
  },
  {
    symbol: 'v',
    group: 'consonant',
    examples: ['[v]owel', 'lea[v]e'],
    audio: CDN + 'consonants/v-1byjed.mp3',
    hard: false,
    tip: "Răng trên chạm môi dưới và rung, như 'v' giọng Bắc. Ở cuối từ (leave) đừng đổi thành 'f' hay bỏ.",
  },
  {
    symbol: 'θ',
    group: 'consonant',
    examples: ['[th]igh', 'brea[th]'],
    audio: CDN + 'consonants/theta-ip7r5s.mp3',
    hard: true,
    tip: "Tiếng Việt không có âm này. Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi, không rung. Đừng đọc thành 'th' hay 't'.",
  },
  {
    symbol: 'ð',
    group: 'consonant',
    examples: ['[th]y', 'fa[th]er', 'brea[th]e'],
    audio: CDN + 'consonants/eth-icm6j7.mp3',
    hard: true,
    tip: "Giống /θ/, lưỡi giữa hai hàm răng, nhưng rung dây thanh. Đừng đọc thành 'đ' hay 'd'.",
  },
  {
    symbol: 's',
    group: 'consonant',
    examples: ['[s]ip', 'ma[ss]'],
    audio: CDN + 'consonants/s-uozw9d.mp3',
    hard: false,
    tip: "Như 'x' tiếng Việt. Âm /s/ ở cuối từ (mass, và cả đuôi -s) rất quan trọng, đừng bỏ.",
  },
  {
    symbol: 'z',
    group: 'consonant',
    examples: ['[z]ip', 'ja[zz]'],
    audio: CDN + 'consonants/z-4qicum.mp3',
    hard: true,
    tip: "Giống /s/ nhưng rung dây thanh, như tiếng ong vo ve. Đừng đọc thành 'd' hay 'gi', và ở cuối từ (jazz) đừng đổi thành /s/.",
  },
  {
    symbol: 'ʃ',
    group: 'consonant',
    examples: ['[sh]op', 'wi[sh]'],
    audio: CDN + 'consonants/sh-fpj6ik.mp3',
    hard: true,
    tip: "Chu môi, đẩy hơi như khi suỵt, mạnh hơn 's' tiếng Việt. Đừng lẫn với /s/: 'ship' khác 'sip'.",
  },
  {
    symbol: 'ʒ',
    group: 'consonant',
    examples: ['[g]enre', 'plea[s]ure', 'bei[g]e'],
    audio: CDN + 'consonants/zh-fy90bw.mp3',
    hard: true,
    tip: "Giống /ʃ/ nhưng rung dây thanh. Đừng đọc thành 'gi' hay 'd'.",
  },
  {
    symbol: 'h',
    group: 'consonant',
    examples: ['[h]ouse', 'a[h]ead'],
    audio: CDN + 'consonants/h-1mgl9zt.mp3',
    hard: false,
    tip: "Như 'h' tiếng Việt, chỉ là một luồng hơi nhẹ.",
  },
  {
    symbol: 'w',
    group: 'consonant',
    examples: ['[w]it', 's[w]ap'],
    audio: CDN + 'consonants/w-1dz44nh.mp3',
    hard: false,
    tip: "Chu tròn môi như 'u' rồi mở nhanh, như 'qu' trong 'quê'.",
  },
  {
    symbol: 'j',
    group: 'consonant',
    examples: ['[y]es', '[y]oung'],
    audio: CDN + 'consonants/j-x57k1g.mp3',
    hard: false,
    tip: "Như 'y' trong 'yêu'.",
  },
  {
    symbol: 'r',
    group: 'consonant',
    examples: ['[r]ip', 'wate[r]', '[wr]ite'],
    audio: CDN + 'consonants/r-1xq1912.mp3',
    hard: true,
    tip: "Không rung lưỡi như 'r' tiếng Việt: cong lưỡi về sau, không chạm vòm miệng, môi hơi tròn. Ở cuối từ (water) vẫn có âm r nhẹ.",
  },
  {
    symbol: 'l',
    group: 'consonant',
    examples: ['[l]ap', 'pu[ll]'],
    audio: CDN + 'consonants/l-1o1w14c.mp3',
    hard: false,
    tip: "Đầu từ giống 'l' tiếng Việt. Ở cuối từ (pull) lưỡi vẫn chạm lợi trên, nghe hơi giống 'âu', đừng bỏ.",
  },
  {
    symbol: 'i',
    group: 'vowel',
    examples: ['f[ee]t', 's[ea]t', 'm[e]', 'happ[y]'],
    audio: CDN + 'vowels/i-gvz91l.mp3',
    hard: false,
    tip: "Như 'i' kéo dài, môi dàn sang hai bên như khi cười.",
  },
  {
    symbol: 'ɪ',
    group: 'vowel',
    examples: ['s[i]t', 'g[y]m'],
    audio: CDN + 'vowels/small_cap_i-p6cj9p.mp3',
    hard: true,
    tip: "Ngắn và lỏng hơn /i/, nằm giữa 'i' và 'ê'. 'sit' khác 'seat'.",
  },
  {
    symbol: 'eɪ',
    group: 'vowel',
    examples: ['l[a]te', 'br[ea]k', 's[ay]'],
    audio: CDN + 'vowels/e-qxx7n8.mp3',
    hard: false,
    tip: "Đi từ 'ê' sang 'i', đọc liền thành một âm. Đừng đọc thành 'ê' đơn.",
  },
  {
    symbol: 'ɛ',
    group: 'vowel',
    examples: ['l[e]t', 'b[e]st'],
    audio: CDN + 'vowels/epsilon-yoyztd.mp3',
    hard: false,
    tip: "Như 'e' tiếng Việt nhưng miệng mở ít hơn, nằm giữa 'e' và 'ê'.",
  },
  {
    symbol: 'æ',
    group: 'vowel',
    examples: ['c[a]t', 'm[a]d'],
    audio: CDN + 'vowels/ash-qgmo8e.mp3',
    hard: true,
    tip: "Tiếng Việt không có. Mở miệng rộng như 'a' nhưng lưỡi đặt như 'e'. 'bad' khác 'bed'.",
  },
  {
    symbol: 'ʌ',
    group: 'vowel',
    examples: ['b[u]t', 'tr[u]st', '[u]nder'],
    audio: CDN + 'vowels/mid_central-gqxn5h.mp3',
    hard: false,
    tip: "Như 'ă' hoặc 'â' tiếng Việt, ngắn. Gặp ở âm tiết có trọng âm.",
  },
  {
    symbol: 'ə',
    group: 'vowel',
    examples: ['comm[a]', 'b[a]zaar', 'th[e]'],
    audio: CDN + 'vowels/mid_central-gqxn5h.mp3',
    hard: true,
    tip: "Âm 'ơ' rất ngắn và nhẹ, gặp ở âm tiết không nhấn. Đừng đọc rõ theo mặt chữ.",
  },
  {
    symbol: 'u',
    group: 'vowel',
    examples: ['g[oo]se', 'r[u]de', 'cr[ue]l'],
    audio: CDN + 'vowels/u-1mr7xyn.mp3',
    hard: false,
    tip: "Như 'u' kéo dài, chu tròn môi.",
  },
  {
    symbol: 'ʊ',
    group: 'vowel',
    examples: ['f[oo]t', 't[oo]k'],
    audio: CDN + 'vowels/horseshoe-1inthj0.mp3',
    hard: true,
    tip: "Ngắn và lỏng hơn /u/, môi tròn ít hơn. 'full' khác 'fool'.",
  },
  {
    symbol: 'oʊ',
    group: 'vowel',
    examples: ['b[oa]t', '[o]we', 'n[o]'],
    audio: CDN + 'vowels/o-c3q2rv.mp3',
    hard: false,
    tip: "Đi từ 'ô' sang 'u', đọc liền. Đừng đọc thành 'ô' đơn.",
  },
  {
    symbol: 'ɔ',
    group: 'vowel',
    examples: ['fr[o]g', 'b[ou]ght', 'l[au]nch'],
    audio: CDN + 'vowels/open_o-1olavce.mp3',
    hard: false,
    tip: "Như 'o' tiếng Việt, miệng mở tròn. Nhiều người Mỹ đọc âm này gần như /ɑ/.",
  },
  {
    symbol: 'ɑ',
    group: 'vowel',
    examples: ['n[o]t', 'f[a]ther'],
    audio: CDN + 'vowels/ah-1f3x3pk.mp3',
    hard: false,
    tip: "Như 'a' tiếng Việt, miệng mở rộng, lưỡi hạ thấp.",
  },
  {
    symbol: 'aɪ',
    group: 'vowel',
    examples: ['b[uy]', '[ai]sle', '[i]sle'],
    audio: CDN + 'vowels/ai-vmgin8.mp3',
    hard: false,
    tip: "Như 'ai' tiếng Việt.",
  },
  {
    symbol: 'aʊ',
    group: 'vowel',
    examples: ['c[ow]', 'm[ou]th'],
    audio: CDN + 'vowels/ow-mmmc8y.mp3',
    hard: false,
    tip: "Như 'ao' tiếng Việt, kết thúc bằng môi tròn.",
  },
  {
    symbol: 'ɔɪ',
    group: 'vowel',
    examples: ['s[oi]l', 'b[oy]'],
    audio: CDN + 'vowels/oi-15ych4z.mp3',
    hard: false,
    tip: "Như 'oi' tiếng Việt.",
  },
  {
    symbol: 'x',
    group: 'rare',
    examples: ['lo[ch]', '[ch]allah'],
    audio: CDN + 'less-common-sounds/x-1rkf9v4.mp3',
    hard: false,
    tip: "Như 'kh' tiếng Việt. Hiếm gặp trong tiếng Anh, chủ yếu ở từ mượn.",
  },
  {
    symbol: 'ʔ',
    group: 'rare',
    examples: ['uh[-]oh'],
    audio: CDN + 'less-common-sounds/glottal_stop-f5amoj.mp3',
    hard: false,
    tip: "Tắc ngắn ở cổ họng, như chỗ ngắt giữa 'uh' và 'oh'. Người Mỹ hay dùng nó thay /t/, như trong 'button'.",
  },
]

export type ExamplePart = { text: string; mark: boolean }

/** Splits "li[p]" into plain and marked parts; an unclosed bracket stays plain text. */
export function parseExample(example: string): ExamplePart[] {
  const parts: ExamplePart[] = []
  const re = /\[([^\]]*)\]/g
  let last = 0
  for (let m = re.exec(example); m; m = re.exec(example)) {
    if (m.index > last) parts.push({ text: example.slice(last, m.index), mark: false })
    if (m[1]) parts.push({ text: m[1], mark: true })
    last = m.index + m[0].length
  }
  if (last < example.length) parts.push({ text: example.slice(last), mark: false })
  return parts
}

/** The word an example spells, without its marks */
export function exampleWord(example: string): string {
  return parseExample(example)
    .map((p) => p.text)
    .join('')
}
