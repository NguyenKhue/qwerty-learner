import { parseInline, parseRichText } from '@/features/grammar/lib/richText'
import { cn } from '@/utils/ui'
import { Fragment } from 'react'

function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((run, index) =>
        run.style === 'bold' ? (
          <strong key={index} className="font-semibold text-foreground">
            {run.text}
          </strong>
        ) : run.style === 'italic' ? (
          <em key={index}>{run.text}</em>
        ) : (
          <Fragment key={index}>{run.text}</Fragment>
        ),
      )}
    </>
  )
}

/** Theory text: paragraphs, "- " lists, **bold** and _italic_. */
export function RichText({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-3 text-sm leading-relaxed text-foreground sm:text-base', className)}>
      {parseRichText(text).map((block, index) =>
        block.kind === 'list' ? (
          <ul key={index} className="flex list-disc flex-col gap-1 pl-5">
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                <Inline text={item} />
              </li>
            ))}
          </ul>
        ) : (
          <p key={index}>
            {block.lines.map((line, lineIndex) => (
              <Fragment key={lineIndex}>
                {lineIndex > 0 ? <br /> : null}
                <Inline text={line} />
              </Fragment>
            ))}
          </p>
        ),
      )}
    </div>
  )
}
