// A lesson is typed data: slides made of blocks, rendered by the lesson page.
import type { RolePlayScenario } from '@/core/contract/rolePlay'

export type Lesson = {
  id: string // 'working-around-the-world'
  title: string
  date: string // '2026-11-30'
  collection: string // the group on /lessons: where the material comes from, e.g. 'ESL Brains'
  vocabulary: { text: string; vi: string; example: string }[] // the set's cards
  slides: Slide[]
  /** American IPA (connected speech) for every line the lesson shows, keyed by the exact source line; see docs/lessons.md */
  ipa: Record<string, string>
}

export type Slide = {
  id: string
  heading: string
  part?: string
  instruction?: string
  layout?: 'cover' | 'section' | 'content'
  blocks: Block[]
}

export type Block =
  | { kind: 'text'; text: string } // paragraphs; **bold** marks words in bold in the PDF
  | { kind: 'list'; items: string[]; ordered?: 'letters' | 'numbers' }
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'video'; youtubeId: string }
  | { kind: 'link'; label: string; url: string }
  | { kind: 'gap-text'; text: string; bank?: string[]; firstLetters?: boolean } // blanks written [answer] or [a|b]
  | { kind: 'tick'; items: { text: string; correct: boolean }[]; groups?: { label: string; items: number[] }[] } // groups: a question over its options
  | { kind: 'categorize'; categories: string[]; items: { text: string; answer: string }[]; groups?: { label: string; items: number[] }[] }
  | { kind: 'yes-no'; items: { text: string; answer: boolean }[] }
  | { kind: 'questions'; items: { text: string; answer: string }[] } // self-checked
  | { kind: 'speak'; prompts: { id: string; text: string }[]; targets?: string[]; seconds?: number }
  | { kind: 'game'; rules: string; example: string[]; cards: { title: string; text: string }[]; seconds: number }
  | { kind: 'table'; columns: string[]; rows: string[] } // rows are row headings (first column); the other cells are empty, to discuss
  | ({ kind: 'role-play'; id: string } & RolePlayScenario) // practised with the AI as the partner; id keys saved conversations

export type BlockKind = Block['kind']
