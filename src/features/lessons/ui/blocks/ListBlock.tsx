import type { BlockProps } from './index'
import { IpaLine } from '@/components/LessonIpa'
import { SpeakLine } from '@/components/SpeakLine'

function marker(ordered: 'letters' | 'numbers' | undefined, index: number): string {
  if (ordered === 'numbers') return `${index + 1}.`
  if (ordered === 'letters') return `${String.fromCharCode(65 + index)}.`
  return '•'
}

export default function ListBlock({ block }: BlockProps<'list'>) {
  return (
    <ul role="list" className="flex flex-col gap-2">
      {block.items.map((item, index) => (
        <li key={index} className="flex gap-2 text-sm text-foreground sm:text-base">
          <span aria-hidden className="w-5 shrink-0 font-semibold text-muted-foreground">
            {marker(block.ordered, index)}
          </span>
          <span>
            {item}
            <SpeakLine text={item} />
            <IpaLine text={item} />
          </span>
        </li>
      ))}
    </ul>
  )
}
