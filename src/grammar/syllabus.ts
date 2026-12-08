import type { GrammarGroup, SyllabusEntry } from './types'

// The 41 topics from A1 to B2, in the suggested order (docs/superpowers/specs/2026-12-02-grammar-design.md). Tense,
// the -s endings and articles come first: Vietnamese marks none of them, so they are where learners slip most.

export const GROUPS: GrammarGroup[] = [
  { id: 'present', title: 'Sentences and the present', titleVi: 'Câu và thì hiện tại' },
  { id: 'nouns', title: 'Nouns and determiners', titleVi: 'Danh từ và từ hạn định' },
  { id: 'past-future', title: 'Past and future', titleVi: 'Quá khứ và tương lai' },
  { id: 'building', title: 'Building sentences', titleVi: 'Mở rộng câu' },
  { id: 'b1', title: 'B1', titleVi: 'Trình độ B1' },
  { id: 'b2', title: 'B2', titleVi: 'Trình độ B2' },
]

type Row = [id: string, group: string, level: SyllabusEntry['level'], title: string, titleVi: string]

const ROWS: Row[] = [
  ['word-order', 'present', 'A1', 'Word order', 'Trật tự từ trong câu'],
  ['to-be', 'present', 'A1', 'The verb to be', 'Động từ to be'],
  ['present-simple', 'present', 'A1', 'Present simple', 'Thì hiện tại đơn'],
  ['present-continuous', 'present', 'A1', 'Present continuous', 'Thì hiện tại tiếp diễn'],
  ['questions-negatives', 'present', 'A1', 'Questions and negatives', 'Câu hỏi và câu phủ định'],
  ['there-is-are', 'present', 'A1', 'There is / there are', 'Cấu trúc there is / there are'],
  ['plural-countable', 'nouns', 'A1', 'Plurals; countable and uncountable nouns', 'Số nhiều; danh từ đếm được và không đếm được'],
  ['articles', 'nouns', 'A2', 'Articles: a, an, the', 'Mạo từ a, an, the'],
  ['pronouns-possessives', 'nouns', 'A1', 'Pronouns and possessives', 'Đại từ và sở hữu'],
  ['quantifiers', 'nouns', 'A2', 'some, any, much, many, few, little', 'Lượng từ: some, any, much, many, few, little'],
  ['other-another', 'nouns', 'A2–B1', 'other, another, the other, the others', 'other, another, the other, the others'],
  ['past-simple', 'past-future', 'A2', 'Past simple', 'Thì quá khứ đơn'],
  ['past-continuous', 'past-future', 'A2', 'Past continuous', 'Thì quá khứ tiếp diễn'],
  ['present-perfect', 'past-future', 'A2–B1', 'Present perfect', 'Thì hiện tại hoàn thành'],
  ['used-to', 'past-future', 'A2', 'used to', 'Cấu trúc used to'],
  ['future-forms', 'past-future', 'A2', 'Future: will, going to, present continuous', 'Tương lai: will, going to, hiện tại tiếp diễn'],
  ['prepositions-time-place', 'building', 'A2', 'Prepositions: in, on, at', 'Giới từ in, on, at'],
  ['comparatives-superlatives', 'building', 'A2', 'Comparatives and superlatives', 'So sánh hơn và so sánh nhất'],
  ['modals', 'building', 'A2', 'can, must, should, have to', 'Động từ khuyết thiếu: can, must, should, have to'],
  ['gerund-infinitive', 'building', 'B1', 'Verb + -ing or to + verb', 'V-ing hay to V'],
  ['linking-words', 'building', 'A2', 'and, but, because, so, although', 'Từ nối: and, but, because, so, although'],
  ['time-clauses', 'building', 'B1', 'Time clauses: when, while, before, after', 'Mệnh đề thời gian: when, while, before, after'],
  ['question-tags', 'building', 'B1', 'Question tags', 'Câu hỏi đuôi'],
  ['too-enough-so-such', 'building', 'B1', 'too, enough, so, such', 'too, enough, so, such'],
  ['find-make-keep', 'building', 'B1', 'find, make, keep + object + adjective', 'find, make, keep + tân ngữ + tính từ'],
  ['conditionals-012', 'b1', 'B1', 'Conditionals: zero, first, second', 'Câu điều kiện loại 0, 1, 2'],
  ['passive', 'b1', 'B1', 'The passive', 'Câu bị động'],
  ['relative-clauses', 'b1', 'B1', 'Relative clauses', 'Mệnh đề quan hệ'],
  ['reported-speech', 'b1', 'B1', 'Reported speech', 'Câu tường thuật'],
  ['past-perfect', 'b1', 'B1', 'Past perfect', 'Thì quá khứ hoàn thành'],
  ['present-perfect-continuous', 'b1', 'B1', 'Present perfect continuous', 'Thì hiện tại hoàn thành tiếp diễn'],
  ['both-either-neither', 'b1', 'B1', 'both, either, neither', 'both, either, neither'],
  ['conditionals-3-mixed', 'b2', 'B2', 'Third and mixed conditionals', 'Câu điều kiện loại 3 và hỗn hợp'],
  ['wish-if-only', 'b2', 'B2', 'wish and if only', 'Cấu trúc wish và if only'],
  ['modals-deduction', 'b2', 'B2', 'Deduction: must, might, can’t', 'Phỏng đoán: must, might, can’t'],
  ['passive-advanced', 'b2', 'B2', 'It is said that…; have something done', 'Bị động nâng cao: it is said that, have something done'],
  ['relative-clauses-advanced', 'b2', 'B2', 'Non-defining and reduced relative clauses', 'Mệnh đề quan hệ không xác định và rút gọn'],
  ['inversion', 'b2', 'B2', 'Inversion', 'Đảo ngữ'],
  ['cleft-sentences', 'b2', 'B2', 'Cleft sentences', 'Câu chẻ'],
  ['future-continuous-perfect', 'b2', 'B2', 'Future continuous and future perfect', 'Tương lai tiếp diễn và tương lai hoàn thành'],
  ['advanced-linking', 'b2', 'B2', 'despite, whereas, unless, provided that', 'Liên từ nâng cao: despite, whereas, unless, provided that'],
]

export const SYLLABUS: SyllabusEntry[] = ROWS.map(([id, group, level, title, titleVi], index) => ({
  id,
  number: index + 1,
  group,
  level,
  title,
  titleVi,
}))
