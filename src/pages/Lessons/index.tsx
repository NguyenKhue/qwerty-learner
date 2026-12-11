import { Panel } from '@/components/ModePage'
import { EmptyState } from '@/components/ui/empty-state'
import { Page, Section } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import { Segmented } from '@/components/ui/segmented'
import { call } from '@/data/rpc'
import { lessonsByCollection } from '@/lessons'
import type { Lesson } from '@/lessons/types'
import { checkedCount, loadLessonState } from '@/utils/lessons/progress'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import IconPresentation from '~icons/tabler/presentation'

/** How many spoken answers a lesson has; fetched after the page shows, so it never holds the list up. */
function useAttemptCount(lessonId: string): number {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let active = true
    call('speaking.attempts', lessonId).then(
      (attempts) => active && setCount(attempts.length),
      () => undefined,
    )
    return () => {
      active = false
    }
  }, [lessonId])
  return count
}

function LessonCard({ lesson }: { lesson: Lesson }) {
  const { checked, exercises } = checkedCount(lesson, loadLessonState(lesson.id))
  const attempts = useAttemptCount(lesson.id)
  return (
    <Link
      to={`/lessons/${lesson.id}`}
      className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Panel className="flex h-full flex-col gap-1 transition-shadow duration-base group-hover:shadow-2">
        <time dateTime={lesson.date} className="text-xs uppercase tracking-wide text-muted-foreground">
          {dayjs(lesson.date).format('D MMM YYYY')}
        </time>
        <h3 className="text-heading text-foreground">{lesson.title}</h3>
        <p className="text-sm text-muted-foreground">
          {lesson.slides.length} {lesson.slides.length === 1 ? 'slide' : 'slides'} · {checked} of {exercises}{' '}
          {exercises === 1 ? 'exercise' : 'exercises'} checked
          {attempts > 0 ? ` · ${attempts} speaking ${attempts === 1 ? 'attempt' : 'attempts'}` : ''}
        </p>
      </Panel>
    </Link>
  )
}

export default function LessonsPage() {
  const [params, setParams] = useSearchParams()
  const groups = lessonsByCollection()
  const current = groups.find((group) => group.slug === params.get('collection'))
  const shown = current ? [current] : groups

  const selectCollection = (slug: string | null) => {
    const next = new URLSearchParams(params)
    if (slug) next.set('collection', slug)
    else next.delete('collection')
    setParams(next)
  }

  return (
    <Page width="default">
      <PageHeader title="Lessons" subtitle="Your class materials, slide by slide." />
      {groups.length >= 2 ? (
        <Segmented
          label="Filter by collection"
          className="self-start"
          options={[{ value: '', label: 'All' }, ...groups.map((group) => ({ value: group.slug, label: group.collection }))]}
          value={current?.slug ?? ''}
          onChange={(slug) => selectCollection(slug || null)}
        />
      ) : null}
      {shown.length === 0 ? (
        <EmptyState icon={IconPresentation} title="No lessons yet" description="Lessons added from your class materials show up here." />
      ) : null}
      {shown.map((group) => (
        <Section key={group.slug} title={group.collection}>
          <div className="grid gap-4 sm:grid-cols-2">
            {group.lessons.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        </Section>
      ))}
    </Page>
  )
}
