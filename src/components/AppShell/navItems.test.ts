import { MORE_LINKS, buildNavItems, isNavActive } from './navItems'
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const byId = (id: string) => {
  const item = buildNavItems().find((i) => i.id === id)
  if (!item) throw new Error(id)
  return item
}

describe('buildNavItems', () => {
  it('lists the modes in order and marks five tabs for phones', () => {
    const items = buildNavItems()
    expect(items.map((i) => i.id)).toEqual([
      'home',
      'typing',
      'study',
      'quiz',
      'match',
      'sentences',
      'dictation',
      'shadowing',
      'ipa',
      'verbs',
      'email',
      'lessons',
      'grammar',
      'my-sets',
      'library',
      'mistakes',
      'analysis',
    ])
    expect(items.filter((i) => i.tab).map((i) => i.id)).toEqual(['home', 'typing', 'study', 'quiz', 'match'])
  })
  it('points the mode links at the pages that use the current set', () => {
    expect(byId('study').to).toBe('/study')
    expect(byId('quiz').to).toBe('/quiz')
    expect(byId('match').to).toBe('/match')
    expect(byId('sentences').to).toBe('/sentences')
    expect(byId('dictation').to).toBe('/dictation')
  })
})

describe('isNavActive', () => {
  it('matches home only on the exact root path', () => {
    expect(isNavActive(byId('home'), '/')).toBe(true)
    expect(isNavActive(byId('home'), '/typing')).toBe(false)
  })
  it('matches mode links by prefix', () => {
    expect(isNavActive(byId('study'), '/study')).toBe(true)
    expect(isNavActive(byId('study'), '/study/custom%3A12')).toBe(true)
    expect(isNavActive(byId('quiz'), '/quiz/anything')).toBe(true)
    expect(isNavActive(byId('quiz'), '/quizzes')).toBe(false)
    expect(isNavActive(byId('sentences'), '/sentences/custom%3A1')).toBe(true)
    expect(isNavActive(byId('sentences'), '/sentencesx')).toBe(false)
    expect(isNavActive(byId('dictation'), '/dictation/dQw4w9WgXcQ')).toBe(true)
    expect(isNavActive(byId('ipa'), '/ipa')).toBe(true)
    expect(isNavActive(byId('verbs'), '/verbs/practice')).toBe(true)
    expect(isNavActive(byId('email'), '/email/write')).toBe(true)
    expect(isNavActive(byId('lessons'), '/lessons/technology-skills')).toBe(true)
    expect(isNavActive(byId('grammar'), '/grammar/articles')).toBe(true)
    expect(isNavActive(byId('grammar'), '/grammar')).toBe(true)
  })
  it('keeps My Sets active inside the set editor', () => {
    expect(isNavActive(byId('my-sets'), '/my-sets/3')).toBe(true)
  })
  it('does not activate anything on unrelated paths', () => {
    for (const item of buildNavItems()) expect(isNavActive(item, '/not-a-page')).toBe(false)
  })
})

describe('MORE_LINKS', () => {
  it('offers the pages that have no tab', () => {
    expect(MORE_LINKS.map((l) => l.to)).toEqual([
      '/my-sets',
      '/gallery',
      '/sentences',
      '/dictation',
      '/shadowing',
      '/ipa',
      '/verbs',
      '/email',
      '/lessons',
      '/grammar',
      '/error-book',
      '/analysis',
      '/settings/ai',
      '/about',
    ])
  })
})

describe('the page addresses', () => {
  it('are not shadowed by a file or folder of public/, which the dev server and the static server would serve instead', () => {
    for (const item of buildNavItems()) if (item.base !== '/') expect(existsSync(`public${item.base}`), item.base).toBe(false)
  })
})
