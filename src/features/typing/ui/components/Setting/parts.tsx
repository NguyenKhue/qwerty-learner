import { cn } from '@/utils/ui'
import * as Slider from '@radix-ui/react-slider'
import type { ReactNode } from 'react'

/** A tab's title and one line on what it holds. */
export function TabHead({ title, text }: { title: string; text: string }) {
  return (
    <div className="pr-10">
      <h3 className="m-0 text-lg font-semibold">{title}</h3>
      <p className="m-0 mt-0.5 text-[13px] text-muted-foreground">{text}</p>
    </div>
  )
}

/** A bordered group of rows, with an optional title above it. */
export function SettingsGroup({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn(title ? 'mt-[22px]' : 'mt-5', className)}>
      {title && <h4 className="mb-2 ml-0.5 mt-0 text-[13px] font-semibold text-muted-foreground">{title}</h4>}
      <div className="overflow-hidden rounded-xl border border-border">{children}</div>
    </section>
  )
}

/**
 * One setting: its name and a line on what it does on the left, the control on the right. `indent` puts it under the
 * switch it belongs to; `dim` fades it while that switch is off.
 */
export function SettingsRow({
  label,
  description,
  indent = false,
  dim = false,
  children,
}: {
  label: string
  description?: string
  indent?: boolean
  dim?: boolean
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-[18px] py-2.5 pr-4 [&+&]:border-t [&+&]:border-border/70',
        indent ? 'min-h-[48px] pl-8' : 'min-h-[54px] pl-4',
      )}
    >
      <div className={cn('flex min-w-0 flex-col leading-[1.35]', dim && 'opacity-[.45]')}>
        <span className={cn('text-sm', indent && 'text-muted-foreground')}>{label}</span>
        {description && <small className="text-[12.5px] text-muted-foreground">{description}</small>}
      </div>
      <div className={cn('shrink-0', dim && 'pointer-events-none opacity-[.45]')}>{children}</div>
    </div>
  )
}

/** A slider with its value written after it. */
export function SettingsRange({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  format: (value: number) => string
  onChange: (value: number) => void
}) {
  return (
    <div className="flex items-center gap-3">
      <Slider.Root
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([next]) => onChange(next)}
        className="relative flex h-5 w-[200px] cursor-pointer touch-none select-none items-center"
      >
        <Slider.Track className="relative h-1 grow rounded-full bg-muted">
          <Slider.Range className="absolute h-full rounded-full bg-primary" />
        </Slider.Track>
        <Slider.Thumb
          aria-label={label}
          className="block h-4 w-4 rounded-full border border-border bg-white shadow-[0_1px_3px_rgb(0_0_0/0.35)] transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </Slider.Root>
      <output className="num w-[46px] text-right text-[13px] text-muted-foreground">{format(value)}</output>
    </div>
  )
}

export const percent = (value: number) => `${Math.round(value)}%`
