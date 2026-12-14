import type { BlockProps } from './index'
import { IpaLine } from '@/components/LessonIpa'
import { SpeakLine } from '@/components/SpeakLine'
import { cn } from '@/utils/ui'

export default function TableBlock({ block }: BlockProps<'table'>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr>
            {block.columns.map((column, index) => (
              <th
                key={index}
                scope="col"
                className={cn(
                  'border border-border bg-muted/50 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground',
                  index === 0 && 'w-1/3',
                )}
              >
                {column}
                <SpeakLine text={column} />
                <IpaLine text={column} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row}>
              <th scope="row" className="border border-border px-3 py-2 text-sm font-medium text-foreground">
                {row}
                <SpeakLine text={row} />
                <IpaLine text={row} />
              </th>
              {block.columns.slice(1).map((_, index) => (
                <td key={index} className="h-16 border border-border px-3 py-2" />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
