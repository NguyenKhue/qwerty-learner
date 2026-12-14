/** The chapters that have at least one finished run, from a set's chapter records. */
export function finishedChapters(records: { chapter: number | null }[]): Set<number> {
  const chapters = new Set<number>()
  for (const { chapter } of records) if (chapter !== null && chapter >= 0) chapters.add(chapter)
  return chapters
}
