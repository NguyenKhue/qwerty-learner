import { areWeTiredOfSmartphones } from './esl-brains/are-we-tired-of-smartphones'
import { officeSoftware } from './esl-brains/office-software'
import { technologySkills } from './esl-brains/technology-skills'
import { theRightToDisconnect } from './esl-brains/the-right-to-disconnect'
import { translationAndTech } from './esl-brains/translation-and-tech'
import { videoCalling } from './esl-brains/video-calling'
import { willWeLiveInASmartCity } from './esl-brains/will-we-live-in-a-smart-city'
import { workingAroundTheWorld } from './esl-brains/working-around-the-world'
import type { Lesson } from './types'

export const LESSONS: Lesson[] = [
  workingAroundTheWorld,
  technologySkills,
  theRightToDisconnect,
  willWeLiveInASmartCity,
  officeSoftware,
  translationAndTech,
  videoCalling,
  areWeTiredOfSmartphones,
]

/** A lesson by its id, or undefined when no lesson has it. */
export function lessonById(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id)
}

/** A collection's name in kebab-case: 'ESL Brains' → 'esl-brains'. */
export function collectionSlug(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, '-')
}

/** The lessons grouped by collection, collections A→Z and lessons newest first. */
export function lessonsByCollection(): { collection: string; slug: string; lessons: Lesson[] }[] {
  const groups = new Map<string, Lesson[]>()
  for (const lesson of LESSONS) {
    const lessons = groups.get(lesson.collection) ?? []
    lessons.push(lesson)
    groups.set(lesson.collection, lessons)
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([collection, lessons]) => ({
      collection,
      slug: collectionSlug(collection),
      lessons: [...lessons].sort((a, b) => b.date.localeCompare(a.date)),
    }))
}
