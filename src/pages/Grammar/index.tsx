import { Panel } from '@/components/ModePage'
import { PageHeader } from '@/components/ui/page-header'
import { GROUPS, SYLLABUS, topicById } from '@/grammar'
import type { SyllabusEntry } from '@/grammar/types'
import { loadTopicState, topicProgress } from '@/utils/grammar/progress'
import { Link } from 'react-router-dom'

function TopicCard({ entry }: { entry: SyllabusEntry }) {
  const topic = topicById(entry.id)
  const progress = topic ? topicProgress(topic, loadTopicState(topic.id)) : undefined
  const percent = progress && progress.total > 0 ? Math.round((progress.right / progress.total) * 100) : undefined
  const card = (
    <Panel className="flex h-full flex-col gap-1 transition-shadow duration-base group-hover:shadow-2">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {entry.number} · {entry.level}
      </p>
      <h3 className="text-heading text-foreground">{entry.title}</h3>
      <p className="text-sm text-muted-foreground">{entry.titleVi}</p>
      <p className="text-sm text-muted-foreground">
        {progress ? (
          <>
            {progress.checked} of {progress.exercises} exercises checked
            {percent !== undefined ? ` · ${percent}%` : ''}
          </>
        ) : (
          'Coming soon'
        )}
      </p>
    </Panel>
  )
  if (!topic) return <div className="opacity-60">{card}</div>
  return (
    <Link
      to={`/grammar/${entry.id}`}
      className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {card}
    </Link>
  )
}

export default function GrammarPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
      <PageHeader title="Grammar" subtitle="40 chủ điểm ngữ pháp từ A1 đến B2: lý thuyết, ví dụ và bài tập." />
      {GROUPS.map((group) => (
        <section key={group.id} className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <h2 className="text-heading text-foreground">{group.title}</h2>
            <span className="text-sm text-muted-foreground">{group.titleVi}</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SYLLABUS.filter((entry) => entry.group === group.id).map((entry) => (
              <TopicCard key={entry.id} entry={entry} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
