import { slotGroups } from './LetterSlots'
import { diffLetters } from '@/features/recall/lib/answer'
import { describe, expect, it } from 'vitest'

describe('slotGroups', () => {
  it('splits a phrase into its words', () => {
    const groups = slotGroups(diffLetters('a b', 'a b'))
    expect(groups.map((g) => g.slots.map(({ slot }) => slot.char).join(''))).toEqual(['a', 'b'])
  })

  it('keeps letters typed after a space: they open the next word', () => {
    const groups = slotGroups(diffLetters('grounded xon', 'grounded on'))
    expect(groups).toHaveLength(2)
    expect(groups[1].extra).toBe('x')
  })

  it('letters typed before the first letter open the first word', () => {
    expect(slotGroups(diffLetters('xcat', 'cat'))[0].extra).toBe('x')
  })
})
