import { type ShadowingWeek, WEEKS } from './plan'

/** The name a finished day is saved under; `day` counts from 0. */
export const dayKey = (weekId: string, day: number) => `${weekId}/${day + 1}`

/** The first day not done yet, as indexes into the plan; null when the whole plan is done. */
export function nextDay(done: string[]): { week: number; day: number } | null {
  for (let week = 0; week < WEEKS.length; week++) {
    const day = WEEKS[week].days.findIndex((_, index) => !done.includes(dayKey(WEEKS[week].id, index)))
    if (day !== -1) return { week, day }
  }
  return null
}

export function toggleDay(done: string[], weekId: string, day: number): string[] {
  const key = dayKey(weekId, day)
  return done.includes(key) ? done.filter((item) => item !== key) : done.concat(key)
}

export function doneCount(done: string[], week: ShadowingWeek): number {
  return week.days.filter((_, index) => done.includes(dayKey(week.id, index))).length
}

/** Unticks every day of one week, to do it again. */
export function clearWeek(done: string[], weekId: string): string[] {
  return done.filter((item) => !item.startsWith(`${weekId}/`))
}
