export type NavItem = {
  id:
    | 'home'
    | 'typing'
    | 'study'
    | 'quiz'
    | 'match'
    | 'sentences'
    | 'dictation'
    | 'shadowing'
    | 'ipa'
    | 'verbs'
    | 'email'
    | 'lessons'
    | 'grammar'
    | 'my-sets'
    | 'library'
    | 'mistakes'
    | 'analysis'
  label: string
  to: string
  base: string
  icon:
    | 'home'
    | 'keyboard'
    | 'cards'
    | 'quiz'
    | 'match'
    | 'sentences'
    | 'dictation'
    | 'shadowing'
    | 'ipa'
    | 'verbs'
    | 'email'
    | 'lessons'
    | 'grammar'
    | 'sets'
    | 'library'
    | 'mistakes'
    | 'analysis'
  tab: boolean
  /** The labelled block of the sidebar the item sits in */
  group: NavGroup
}

export type NavGroup = 'practice' | 'skills' | 'words'

export const NAV_GROUPS: Array<{ id: NavGroup; label: string }> = [
  { id: 'practice', label: 'Practice' },
  { id: 'skills', label: 'Skills' },
  { id: 'words', label: 'Your words' },
]

export const MORE_LINKS: Array<{ label: string; to: string }> = [
  { label: 'My sets', to: '/my-sets' },
  { label: 'Library', to: '/gallery' },
  { label: 'Sentences', to: '/sentences' },
  { label: 'Dictation', to: '/dictation' },
  { label: 'Shadowing', to: '/shadowing' },
  { label: 'IPA', to: '/ipa' },
  { label: 'Verbs', to: '/verbs' },
  { label: 'Email', to: '/email' },
  { label: 'Lessons', to: '/lessons' },
  { label: 'Grammar', to: '/grammar' },
  { label: 'Error book', to: '/error-book' },
  { label: 'Analysis', to: '/analysis' },
  { label: 'AI & speech', to: '/settings/ai' },
  { label: 'About & support', to: '/about' },
]

export function buildNavItems(): NavItem[] {
  return [
    { id: 'home', label: 'Home', to: '/', base: '/', icon: 'home', tab: true, group: 'practice' },
    { id: 'typing', label: 'Typing', to: '/typing', base: '/typing', icon: 'keyboard', tab: true, group: 'practice' },
    { id: 'study', label: 'Flashcards', to: '/study', base: '/study', icon: 'cards', tab: true, group: 'practice' },
    { id: 'quiz', label: 'Quiz', to: '/quiz', base: '/quiz', icon: 'quiz', tab: true, group: 'practice' },
    { id: 'match', label: 'Match', to: '/match', base: '/match', icon: 'match', tab: true, group: 'practice' },
    { id: 'sentences', label: 'Sentences', to: '/sentences', base: '/sentences', icon: 'sentences', tab: false, group: 'skills' },
    { id: 'dictation', label: 'Dictation', to: '/dictation', base: '/dictation', icon: 'dictation', tab: false, group: 'skills' },
    { id: 'shadowing', label: 'Shadowing', to: '/shadowing', base: '/shadowing', icon: 'shadowing', tab: false, group: 'skills' },
    { id: 'ipa', label: 'IPA', to: '/ipa', base: '/ipa', icon: 'ipa', tab: false, group: 'skills' },
    { id: 'verbs', label: 'Verbs', to: '/verbs', base: '/verbs', icon: 'verbs', tab: false, group: 'skills' },
    { id: 'email', label: 'Email', to: '/email', base: '/email', icon: 'email', tab: false, group: 'skills' },
    { id: 'lessons', label: 'Lessons', to: '/lessons', base: '/lessons', icon: 'lessons', tab: false, group: 'skills' },
    { id: 'grammar', label: 'Grammar', to: '/grammar', base: '/grammar', icon: 'grammar', tab: false, group: 'skills' },
    { id: 'my-sets', label: 'My sets', to: '/my-sets', base: '/my-sets', icon: 'sets', tab: false, group: 'words' },
    { id: 'library', label: 'Library', to: '/gallery', base: '/gallery', icon: 'library', tab: false, group: 'words' },
    { id: 'mistakes', label: 'Error book', to: '/error-book', base: '/error-book', icon: 'mistakes', tab: false, group: 'words' },
    { id: 'analysis', label: 'Analysis', to: '/analysis', base: '/analysis', icon: 'analysis', tab: false, group: 'words' },
  ]
}

export function isNavActive(item: NavItem, pathname: string): boolean {
  if (item.base === '/') return pathname === '/'
  return pathname === item.base || pathname.indexOf(item.base + '/') === 0
}
