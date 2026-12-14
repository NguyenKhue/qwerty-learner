import type { GrammarTopic } from '@/grammar/types'

export function Mistakes({ topic }: { topic: GrammarTopic }) {
  return (
    <section id="mistakes" className="flex scroll-mt-6 flex-col gap-4">
      <h2 className="text-heading font-semibold text-foreground">Common mistakes</h2>
      <ul className="flex flex-col gap-4">
        {topic.mistakes.map((mistake, index) => (
          <li key={index} className="flex flex-col gap-1">
            <p className="flex items-start gap-2 text-sm text-destructive">
              <span aria-hidden>✗</span>
              <span className="line-through">{mistake.wrong}</span>
            </p>
            <p className="flex items-start gap-2 text-sm text-green-700 dark:text-green-400">
              <span aria-hidden>✓</span>
              <span>{mistake.right}</span>
            </p>
            <p lang="vi" className="text-sm text-muted-foreground">
              {mistake.why}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
