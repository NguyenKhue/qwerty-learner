import { WEEKS, clock } from './plan'
import { clearWeek, dayKey, doneCount, nextDay, toggleDay } from './progress'
import { describe, expect, it } from 'vitest'

const allDays = WEEKS.flatMap((week) => week.days.map((_, index) => dayKey(week.id, index)))

describe('the shadowing plan', () => {
  it('has seven days in every week, each with a video and steps', () => {
    for (const week of WEEKS) {
      expect(week.days, week.id).toHaveLength(7)
      for (const day of week.days) {
        expect(day.video.youtubeId, day.title).toMatch(/^[\w-]{11}$/)
        expect(day.steps.length, day.title).toBeGreaterThan(0)
      }
    }
  })
  it('suggests a part of 30 to 70 seconds on the days that shadow one', () => {
    for (const week of WEEKS) {
      const parts = week.days.map((day) => day.video.part)
      expect(
        parts.map((part) => part !== undefined),
        week.id,
      ).toEqual([false, true, true, true, false, true, false])
      for (const part of parts) {
        if (!part) continue
        expect(part.to - part.from, week.id).toBeGreaterThanOrEqual(30)
        expect(part.to - part.from, week.id).toBeLessThanOrEqual(70)
      }
    }
  })
  it('gives every week its own id, because progress is saved under it', () => {
    expect(new Set(WEEKS.map((week) => week.id)).size).toBe(WEEKS.length)
  })
})

describe('clock', () => {
  it('shows seconds as YouTube does', () => {
    expect(clock(446)).toBe('7:26')
    expect(clock(65)).toBe('1:05')
  })
})

describe('nextDay', () => {
  it('starts at the first day of the first week', () => {
    expect(nextDay([])).toEqual({ week: 0, day: 0 })
  })
  it('is the first day not done, even when a later one is', () => {
    expect(nextDay([dayKey('week-1', 0), dayKey('week-1', 3)])).toEqual({ week: 0, day: 1 })
  })
  it('moves to the next week when a week is finished', () => {
    expect(nextDay(allDays.slice(0, 7))).toEqual({ week: 1, day: 0 })
  })
  it('is null when every day is done', () => {
    expect(nextDay(allDays)).toBeNull()
  })
})

describe('ticking days', () => {
  it('ticks a day and unticks it again', () => {
    const done = toggleDay([], 'week-1', 2)
    expect(done).toEqual([dayKey('week-1', 2)])
    expect(toggleDay(done, 'week-1', 2)).toEqual([])
  })
  it('counts the days of one week only and ignores days the plan does not have', () => {
    const done = [dayKey('week-1', 0), dayKey('week-1', 1), dayKey('week-2', 0), dayKey('week-1', 9), 'old']
    expect(doneCount(done, WEEKS[0])).toBe(2)
  })
  it('clears one week and keeps the others', () => {
    expect(clearWeek([dayKey('week-1', 0), dayKey('week-2', 0)], 'week-1')).toEqual([dayKey('week-2', 0)])
  })
})
