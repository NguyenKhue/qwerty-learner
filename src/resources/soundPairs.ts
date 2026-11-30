/**
 * Minimal pairs for the sounds Vietnamese speakers confuse, written for this app. Each pair differs in one
 * sound only; `a` holds the contrast's first sound, `b` its second. IPA is General American, in the notation
 * of the IPA chart (src/resources/ipa.ts). Words that read two ways (read, lead, live as an adjective…) are
 * avoided, since the word audio cannot be told which one is meant.
 */

export type SoundContrast = {
  id: string
  /** Shown on the chips and in the result, e.g. "i – ɪ" */
  label: string
  /** How to hear and make the difference, in Vietnamese */
  tip: string
}

export type PairWord = { word: string; ipa: string }
export type SoundPair = { contrast: string; a: PairWord; b: PairWord }

export const SOUND_CONTRASTS: SoundContrast[] = [
  { id: 'i-ɪ', label: 'i – ɪ', tip: '/i/ dài, môi dàn sang hai bên. /ɪ/ ngắn và lỏng hơn, nằm giữa "i" và "ê".' },
  { id: 'æ-ɛ', label: 'æ – ɛ', tip: '/æ/ mở miệng rộng như "a" nhưng lưỡi đặt như "e". /ɛ/ miệng mở ít hơn, gần "e".' },
  { id: 'u-ʊ', label: 'u – ʊ', tip: '/u/ dài, chu tròn môi. /ʊ/ ngắn, môi tròn ít hơn.' },
  { id: 'ʌ-ɑ', label: 'ʌ – ɑ', tip: '/ʌ/ ngắn, gần "ă". /ɑ/ mở miệng rộng, lưỡi hạ thấp, gần "a".' },
  { id: 'θ-s', label: 'θ – s', tip: '/θ/ lưỡi đặt giữa hai hàm răng. /s/ lưỡi ở sau răng, như "x".' },
  { id: 'θ-t', label: 'θ – t', tip: '/θ/ thổi hơi qua lưỡi đặt giữa hai hàm răng. /t/ đầu lưỡi chạm lợi trên rồi bật ra.' },
  { id: 'ð-d', label: 'ð – d', tip: '/ð/ lưỡi giữa hai hàm răng và rung. /d/ đầu lưỡi chạm lợi trên rồi bật ra.' },
  { id: 'ʃ-s', label: 'ʃ – s', tip: '/ʃ/ chu môi, hơi mạnh như khi suỵt. /s/ dàn môi, như "x".' },
  { id: 'tʃ-ʃ', label: 'tʃ – ʃ', tip: '/tʃ/ lưỡi chạm lợi rồi bật ra, có tiếng tắc. /ʃ/ hơi thoát ra liên tục, không tắc.' },
  { id: 'r-l', label: 'r – l', tip: '/r/ cong lưỡi về sau, không chạm vòm miệng. /l/ đầu lưỡi chạm lợi trên.' },
  { id: 'final-s-z', label: 'final s – z', tip: '/z/ cuối từ rung dây thanh như tiếng ong, nguyên âm trước nó dài hơn. /s/ chỉ có hơi.' },
  { id: 'final-t-d', label: 'final t – d', tip: 'Nguyên âm trước /d/ dài hơn trước /t/. Nghe độ dài nguyên âm là dễ phân biệt nhất.' },
  { id: 'final-p-b', label: 'final p – b', tip: 'Nguyên âm trước /b/ dài hơn trước /p/, và /b/ cuối hơi rung.' },
  {
    id: 'final-none',
    label: 'final consonant – none',
    tip: 'Một từ có phụ âm cuối, từ kia không. Người Việt hay nuốt âm cuối, nên hãy nghe kỹ phần kết thúc.',
  },
]

const p = (contrast: string, a: string, aIpa: string, b: string, bIpa: string): SoundPair => ({
  contrast,
  a: { word: a, ipa: aIpa },
  b: { word: b, ipa: bIpa },
})

export const SOUND_PAIRS: SoundPair[] = [
  p('i-ɪ', 'sheep', 'ʃip', 'ship', 'ʃɪp'),
  p('i-ɪ', 'seat', 'sit', 'sit', 'sɪt'),
  p('i-ɪ', 'feel', 'fil', 'fill', 'fɪl'),
  p('i-ɪ', 'heat', 'hit', 'hit', 'hɪt'),
  p('i-ɪ', 'beat', 'bit', 'bit', 'bɪt'),
  p('i-ɪ', 'eat', 'it', 'it', 'ɪt'),
  p('i-ɪ', 'sleep', 'slip', 'slip', 'slɪp'),
  p('i-ɪ', 'steal', 'stil', 'still', 'stɪl'),

  p('æ-ɛ', 'bad', 'bæd', 'bed', 'bɛd'),
  p('æ-ɛ', 'man', 'mæn', 'men', 'mɛn'),
  p('æ-ɛ', 'sad', 'sæd', 'said', 'sɛd'),
  p('æ-ɛ', 'pan', 'pæn', 'pen', 'pɛn'),
  p('æ-ɛ', 'bat', 'bæt', 'bet', 'bɛt'),
  p('æ-ɛ', 'had', 'hæd', 'head', 'hɛd'),
  p('æ-ɛ', 'land', 'lænd', 'lend', 'lɛnd'),
  p('æ-ɛ', 'sat', 'sæt', 'set', 'sɛt'),

  p('u-ʊ', 'fool', 'ful', 'full', 'fʊl'),
  p('u-ʊ', 'pool', 'pul', 'pull', 'pʊl'),
  p('u-ʊ', 'Luke', 'luk', 'look', 'lʊk'),
  p('u-ʊ', 'suit', 'sut', 'soot', 'sʊt'),
  p('u-ʊ', 'cooed', 'kud', 'could', 'kʊd'),
  p('u-ʊ', 'stewed', 'stud', 'stood', 'stʊd'),

  p('ʌ-ɑ', 'cut', 'kʌt', 'cot', 'kɑt'),
  p('ʌ-ɑ', 'luck', 'lʌk', 'lock', 'lɑk'),
  p('ʌ-ɑ', 'duck', 'dʌk', 'dock', 'dɑk'),
  p('ʌ-ɑ', 'cup', 'kʌp', 'cop', 'kɑp'),
  p('ʌ-ɑ', 'hut', 'hʌt', 'hot', 'hɑt'),
  p('ʌ-ɑ', 'shut', 'ʃʌt', 'shot', 'ʃɑt'),
  p('ʌ-ɑ', 'nut', 'nʌt', 'not', 'nɑt'),

  p('θ-s', 'think', 'θɪŋk', 'sink', 'sɪŋk'),
  p('θ-s', 'thank', 'θæŋk', 'sank', 'sæŋk'),
  p('θ-s', 'thick', 'θɪk', 'sick', 'sɪk'),
  p('θ-s', 'thing', 'θɪŋ', 'sing', 'sɪŋ'),
  p('θ-s', 'path', 'pæθ', 'pass', 'pæs'),
  p('θ-s', 'mouth', 'maʊθ', 'mouse', 'maʊs'),
  p('θ-s', 'faith', 'feɪθ', 'face', 'feɪs'),
  p('θ-s', 'worth', 'wərθ', 'worse', 'wərs'),

  p('θ-t', 'three', 'θri', 'tree', 'tri'),
  p('θ-t', 'thank', 'θæŋk', 'tank', 'tæŋk'),
  p('θ-t', 'thin', 'θɪn', 'tin', 'tɪn'),
  p('θ-t', 'thought', 'θɔt', 'taught', 'tɔt'),
  p('θ-t', 'both', 'boʊθ', 'boat', 'boʊt'),
  p('θ-t', 'math', 'mæθ', 'mat', 'mæt'),
  p('θ-t', 'theme', 'θim', 'team', 'tim'),

  p('ð-d', 'they', 'ðeɪ', 'day', 'deɪ'),
  p('ð-d', 'then', 'ðɛn', 'den', 'dɛn'),
  p('ð-d', 'those', 'ðoʊz', 'doze', 'doʊz'),
  p('ð-d', 'though', 'ðoʊ', 'dough', 'doʊ'),
  p('ð-d', 'there', 'ðɛr', 'dare', 'dɛr'),
  p('ð-d', 'breathe', 'brið', 'breed', 'brid'),
  p('ð-d', 'worthy', 'ˈwərði', 'wordy', 'ˈwərdi'),

  p('ʃ-s', 'ship', 'ʃɪp', 'sip', 'sɪp'),
  p('ʃ-s', 'she', 'ʃi', 'see', 'si'),
  p('ʃ-s', 'shoe', 'ʃu', 'sue', 'su'),
  p('ʃ-s', 'sheet', 'ʃit', 'seat', 'sit'),
  p('ʃ-s', 'shell', 'ʃɛl', 'sell', 'sɛl'),
  p('ʃ-s', 'mesh', 'mɛʃ', 'mess', 'mɛs'),
  p('ʃ-s', 'shine', 'ʃaɪn', 'sign', 'saɪn'),
  p('ʃ-s', 'shave', 'ʃeɪv', 'save', 'seɪv'),

  p('tʃ-ʃ', 'chip', 'tʃɪp', 'ship', 'ʃɪp'),
  p('tʃ-ʃ', 'chair', 'tʃɛr', 'share', 'ʃɛr'),
  p('tʃ-ʃ', 'cheap', 'tʃip', 'sheep', 'ʃip'),
  p('tʃ-ʃ', 'watch', 'wɑtʃ', 'wash', 'wɑʃ'),
  p('tʃ-ʃ', 'match', 'mætʃ', 'mash', 'mæʃ'),
  p('tʃ-ʃ', 'catch', 'kætʃ', 'cash', 'kæʃ'),
  p('tʃ-ʃ', 'choose', 'tʃuz', 'shoes', 'ʃuz'),

  p('r-l', 'right', 'raɪt', 'light', 'laɪt'),
  p('r-l', 'rock', 'rɑk', 'lock', 'lɑk'),
  p('r-l', 'road', 'roʊd', 'load', 'loʊd'),
  p('r-l', 'rake', 'reɪk', 'lake', 'leɪk'),
  p('r-l', 'rice', 'raɪs', 'lice', 'laɪs'),
  p('r-l', 'wrong', 'rɔŋ', 'long', 'lɔŋ'),
  p('r-l', 'fry', 'fraɪ', 'fly', 'flaɪ'),
  p('r-l', 'grass', 'ɡræs', 'glass', 'ɡlæs'),

  p('final-s-z', 'ice', 'aɪs', 'eyes', 'aɪz'),
  p('final-s-z', 'place', 'pleɪs', 'plays', 'pleɪz'),
  p('final-s-z', 'bus', 'bʌs', 'buzz', 'bʌz'),
  p('final-s-z', 'price', 'praɪs', 'prize', 'praɪz'),
  p('final-s-z', 'race', 'reɪs', 'raise', 'reɪz'),
  p('final-s-z', 'peace', 'pis', 'peas', 'piz'),
  p('final-s-z', 'loose', 'lus', 'lose', 'luz'),

  p('final-t-d', 'bet', 'bɛt', 'bed', 'bɛd'),
  p('final-t-d', 'cart', 'kɑrt', 'card', 'kɑrd'),
  p('final-t-d', 'write', 'raɪt', 'ride', 'raɪd'),
  p('final-t-d', 'seat', 'sit', 'seed', 'sid'),
  p('final-t-d', 'hat', 'hæt', 'had', 'hæd'),
  p('final-t-d', 'beat', 'bit', 'bead', 'bid'),
  p('final-t-d', 'coat', 'koʊt', 'code', 'koʊd'),

  p('final-p-b', 'cap', 'kæp', 'cab', 'kæb'),
  p('final-p-b', 'rope', 'roʊp', 'robe', 'roʊb'),
  p('final-p-b', 'mop', 'mɑp', 'mob', 'mɑb'),
  p('final-p-b', 'lap', 'læp', 'lab', 'læb'),
  p('final-p-b', 'tap', 'tæp', 'tab', 'tæb'),
  p('final-p-b', 'cup', 'kʌp', 'cub', 'kʌb'),

  p('final-none', 'bike', 'baɪk', 'buy', 'baɪ'),
  p('final-none', 'light', 'laɪt', 'lie', 'laɪ'),
  p('final-none', 'rice', 'raɪs', 'rye', 'raɪ'),
  p('final-none', 'side', 'saɪd', 'sigh', 'saɪ'),
  p('final-none', 'seat', 'sit', 'see', 'si'),
  p('final-none', 'mine', 'maɪn', 'my', 'maɪ'),
  p('final-none', 'played', 'pleɪd', 'play', 'pleɪ'),
  p('final-none', 'goes', 'ɡoʊz', 'go', 'ɡoʊ'),
]

/** The contrast the IPA chart's "Practice" link opens for a symbol, when the drill has one */
const CONTRAST_BY_SYMBOL: Record<string, string> = {
  ɪ: 'i-ɪ',
  æ: 'æ-ɛ',
  ʊ: 'u-ʊ',
  θ: 'θ-s',
  ð: 'ð-d',
  ʃ: 'ʃ-s',
  tʃ: 'tʃ-ʃ',
  r: 'r-l',
  z: 'final-s-z',
}

export function contrastForSymbol(symbol: string): string | undefined {
  return CONTRAST_BY_SYMBOL[symbol]
}
