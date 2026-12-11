import { cn } from '@/utils/ui'
import { type KeyboardEvent, type ReactNode, useRef } from 'react'

export type SegmentedOption<T> = {
  value: T
  label: ReactNode
  /** Text for screen readers when the label is an icon or a short code */
  ariaLabel?: string
  disabled?: boolean
}

export interface SegmentedProps<T> {
  options: ReadonlyArray<SegmentedOption<T>>
  value: T
  onChange: (value: T) => void
  /** What is being chosen ("Number of questions"); read by screen readers */
  label: string
  size?: 'default' | 'sm'
  /** Stretch the options to fill the row (phones, narrow cards) */
  fill?: boolean
  className?: string
}

/**
 * Pick one of two to five short options: 10 / 20 / All, Week / Month / Year, Formal / Informal.
 * A radio group: arrow keys move the choice, Tab leaves the group. Not for navigation (use Tabs or links).
 */
export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
  size = 'default',
  fill = false,
  className,
}: SegmentedProps<T>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const enabled = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0)

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown'
    const backward = event.key === 'ArrowLeft' || event.key === 'ArrowUp'
    if (!forward && !backward) return
    event.preventDefault()
    const at = enabled.indexOf(index)
    const next = enabled[(at + (forward ? 1 : -1) + enabled.length) % enabled.length]
    onChange(options[next].value)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-muted p-1', fill && 'flex w-full', className)}
    >
      {options.map((option, index) => {
        const selected = option.value === value
        return (
          <button
            key={String(option.value)}
            ref={(el) => (refs.current[index] = el)}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={option.ariaLabel}
            disabled={option.disabled}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              'num inline-flex min-w-[44px] items-center justify-center whitespace-nowrap rounded-md px-3 text-sm font-medium transition-[color,background-color,box-shadow] duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
              size === 'sm' ? 'h-8' : 'h-9',
              fill && 'flex-1',
              selected ? 'bg-card text-foreground shadow-1' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
