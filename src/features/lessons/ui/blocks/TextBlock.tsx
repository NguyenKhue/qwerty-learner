import type { BlockProps } from './index'
import { IpaLine } from '@/components/LessonIpa'
import { SpeakLine } from '@/components/SpeakLine'
import { cn } from '@/utils/ui'
import { Fragment, type ReactNode } from 'react'

/** `**x**` renders bold and a single newline renders a line break. */
function inline(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-foreground">
        {part}
      </strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  )
}

/** Paragraphs split on blank lines, with line breaks kept inside each paragraph; each line has its IPA under it. */
export function Paragraphs({ text, className }: { text: string; className?: string }) {
  const paragraphs = text.split(/\n{2,}/).filter((paragraph) => paragraph.trim() !== '')
  return (
    <div className={cn('flex flex-col gap-3 text-sm leading-relaxed text-foreground sm:text-base', className)}>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          {paragraph.split('\n').map((line, lineIndex) => (
            <Fragment key={lineIndex}>
              {lineIndex > 0 ? <br /> : null}
              {inline(line)}
              <SpeakLine text={line} />
              <IpaLine text={line} />
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  )
}

export default function TextBlock({ block }: BlockProps<'text'>) {
  return <Paragraphs text={block.text} />
}
