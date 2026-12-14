import { parseInline, parseRichText } from './richText'
import { describe, expect, it } from 'vitest'

describe('parseRichText', () => {
  it('splits paragraphs on blank lines and keeps line breaks', () => {
    expect(parseRichText('One\ntwo\n\nThree')).toEqual([
      { kind: 'paragraph', lines: ['One', 'two'] },
      { kind: 'paragraph', lines: ['Three'] },
    ])
  })

  it('turns a block of "- " lines into a list', () => {
    expect(parseRichText('Positions:\n\n- **before** a verb\n- after be')).toEqual([
      { kind: 'paragraph', lines: ['Positions:'] },
      { kind: 'list', items: ['**before** a verb', 'after be'] },
    ])
  })

  it('ignores empty blocks', () => {
    expect(parseRichText('\n\n  \n\nA')).toEqual([{ kind: 'paragraph', lines: ['A'] }])
  })
})

describe('parseInline', () => {
  it('finds bold and italic runs', () => {
    expect(parseInline('Say **I drink** not _tôi uống_.')).toEqual([
      { text: 'Say ', style: 'plain' },
      { text: 'I drink', style: 'bold' },
      { text: ' not ', style: 'plain' },
      { text: 'tôi uống', style: 'italic' },
      { text: '.', style: 'plain' },
    ])
  })

  it('leaves underscores inside words alone', () => {
    expect(parseInline('snake_case_name')).toEqual([{ text: 'snake_case_name', style: 'plain' }])
  })
})
