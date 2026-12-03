import { spokenLine } from './speech'
import { describe, expect, it } from 'vitest'

describe('spokenLine', () => {
  it('drops item numbering and bold marks', () => {
    expect(spokenLine('A. Many workplaces have a **competitive environment**.')).toBe('Many workplaces have a competitive environment.')
    expect(spokenLine('3) Do you agree?')).toBe('Do you agree?')
  })

  it('fills each gap with its first answer', () => {
    expect(spokenLine('Workers can have a [flexible] [schedule|timetable].')).toBe('Workers can have a flexible schedule.')
  })

  it('keeps a line without marks as it is, trimmed', () => {
    expect(spokenLine('  Let’s get started with a warm-up  ')).toBe('Let’s get started with a warm-up')
    expect(spokenLine('I can’t live without my washing machine.')).toBe('I can’t live without my washing machine.')
  })
})
