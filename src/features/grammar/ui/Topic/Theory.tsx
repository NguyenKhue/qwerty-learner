import { ExampleLine } from './Examples'
import { RichText } from '@/features/grammar/ui/RichText'
import type { GrammarTopic } from '@/grammar/types'

type PlayProps = { onPlay: (sentence: string) => void; playing: string | null }

export function Theory({ topic, onPlay, playing }: { topic: GrammarTopic } & PlayProps) {
  return (
    <section id="theory" className="flex scroll-mt-6 flex-col gap-4">
      <h2 className="text-heading font-semibold text-foreground">Theory</h2>
      {topic.theory.map((section, index) => (
        <div key={index} className="flex flex-col gap-3">
          <h3 lang="vi" className="text-base font-semibold text-foreground">
            {section.heading}
          </h3>
          <div lang="vi">
            <RichText text={section.text} />
          </div>
          {section.table ? (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    {section.table.columns.map((column, columnIndex) => (
                      <th key={columnIndex} scope="col" className="border-b border-border px-3 py-2 text-left font-medium text-foreground">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-b border-border last:border-0">
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex} className="px-3 py-2 text-foreground">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {section.examples?.length ? (
            <ul className="flex flex-col gap-3">
              {section.examples.map((example, exampleIndex) => (
                <li key={exampleIndex}>
                  <ExampleLine example={example} onPlay={onPlay} playing={playing} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </section>
  )
}
