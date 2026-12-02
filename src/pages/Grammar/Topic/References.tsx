import type { GrammarTopic } from '@/grammar/types'

export function References({ topic }: { topic: GrammarTopic }) {
  return (
    <section id="references" className="flex scroll-mt-6 flex-col gap-3">
      <h2 className="text-heading font-semibold text-foreground">References</h2>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-sm">
        {topic.references.map((reference) => (
          <li key={reference.url}>
            <a href={reference.url} target="_blank" rel="noreferrer" className="text-primary underline-offset-2 hover:underline">
              {reference.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
