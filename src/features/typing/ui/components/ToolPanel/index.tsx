import { cn } from '@/utils/ui'
import { Popover, Switch, Transition } from '@headlessui/react'
import type { KeyboardEventHandler, ReactNode } from 'react'
import { Fragment } from 'react'

/** The look of a toolbar button: muted when its option is off, primary when on, raised while its panel is open. */
export function toolButtonClass({ on = false, open = false }: { on?: boolean; open?: boolean } = {}) {
  return cn(
    'group relative inline-flex h-9 min-w-[36px] items-center justify-center gap-[5px] rounded-[9px] px-2 text-[17px] transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    on ? 'text-primary hover:bg-primary/[.12]' : 'text-muted-foreground hover:bg-foreground/[.06] hover:text-foreground',
    open && 'bg-card shadow-1 ring-1 ring-inset ring-border hover:bg-card',
  )
}

/** The name of a toolbar button (and its shortcut), shown under it on hover or keyboard focus. */
export function ToolTip({ text, hidden = false }: { text: string; hidden?: boolean }) {
  if (hidden) return null
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-full z-30 mt-2.5 -translate-x-1/2 whitespace-nowrap rounded-[7px] bg-foreground px-[9px] py-[5px] text-xs font-medium leading-none text-background opacity-0 transition-opacity duration-fast group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {text}
    </span>
  )
}

/** A short label on a toolbar button: the accent, the repeat count. */
export function ToolTag({ children }: { children: ReactNode }) {
  return <span className="text-[11.5px] font-semibold leading-none tracking-[.01em]">{children}</span>
}

// Space and Enter belong to the page (start, pause): a button clicked with the mouse keeps the focus, and Headless UI
// would open its panel on these keys as well. Headless UI skips its own handler when the event is already prevented
export const keepPageKeys: KeyboardEventHandler<HTMLButtonElement> = (event) => {
  if (event.key === ' ' || event.key === 'Enter') event.preventDefault()
}

/** The toolbar tray that holds a group of buttons. */
export function ToolGroup({ label, plain = false, children }: { label: string; plain?: boolean; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className={cn('flex gap-0.5 rounded-xl p-[3px]', !plain && 'bg-muted/70')}>
      {children}
    </div>
  )
}

/** A toolbar button that opens a panel under it. */
export function ToolPopover({
  label,
  icon,
  tag,
  on,
  align = 'center',
  width = 300,
  children,
}: {
  label: string
  icon: ReactNode
  tag?: ReactNode
  on: boolean
  align?: 'center' | 'start'
  width?: number
  children: ReactNode
}) {
  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button className={toolButtonClass({ on, open })} onKeyDownCapture={keepPageKeys} aria-label={label}>
            {icon}
            {tag && <ToolTag>{tag}</ToolTag>}
            <ToolTip text={label} hidden={open} />
          </Popover.Button>
          <PanelTransition>
            <Popover.Panel
              className={cn('absolute top-full z-30 mt-2.5', align === 'center' ? 'left-1/2 -translate-x-1/2' : 'left-0')}
              style={{ width }}
            >
              <Panel>{children}</Panel>
            </Popover.Panel>
          </PanelTransition>
        </>
      )}
    </Popover>
  )
}

export function PanelTransition({ children }: { children: ReactNode }) {
  return (
    <Transition
      as={Fragment}
      enter="transition ease-out duration-200"
      enterFrom="opacity-0 -translate-y-1"
      enterTo="opacity-100 translate-y-0"
      leave="transition ease-in duration-100"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
    >
      {children}
    </Transition>
  )
}

/** The card of every toolbar panel. */
export function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="select-none rounded-[14px] border border-border bg-card pb-1.5 pt-1 text-left text-foreground shadow-[0_18px_40px_-12px_rgb(0_0_0/0.35),0_2px_8px_-2px_rgb(0_0_0/0.12)] dark:shadow-[0_18px_40px_-10px_rgb(0_0_0/0.65),0_2px_8px_-2px_rgb(0_0_0/0.4)]">
      {children}
    </div>
  )
}

/** A panel's title, one line on what it does, and an optional item on the right (a link, a shortcut). */
export function PanelHead({ title, text, extra }: { title: string; text: string; extra?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 px-4 pb-2 pt-3">
      <div>
        <h3 className="m-0 text-sm font-semibold">{title}</h3>
        <p className="m-0 mt-px text-[12.5px] text-muted-foreground">{text}</p>
      </div>
      {extra}
    </div>
  )
}

/** One option: its name and a short description on the left, the control on the right. */
export function PanelRow({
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
        'flex min-h-[48px] items-center justify-between gap-3.5 py-[9px] pr-4 [&+&]:border-t [&+&]:border-border/70',
        indent ? 'pl-[30px]' : 'pl-4',
      )}
    >
      <div className={cn('flex flex-col leading-[1.3]', dim && 'opacity-[.45]')}>
        <span className="text-sm">{label}</span>
        {description && <small className="text-xs text-muted-foreground">{description}</small>}
      </div>
      <div className={cn(dim && 'pointer-events-none opacity-[.45]')}>{children}</div>
    </div>
  )
}

/** A control that takes the whole width of the panel (a row of choices). */
export function PanelBlock({ dim = false, children }: { dim?: boolean; children: ReactNode }) {
  return <div className={cn('px-4 pb-2.5 pt-1', dim && 'pointer-events-none opacity-[.45]')}>{children}</div>
}

export function PanelFoot({ children }: { children: ReactNode }) {
  return <div className="mx-4 mt-1 border-t border-border/70 pb-1 pt-2.5 text-[12.5px] text-muted-foreground">{children}</div>
}

/** A keyboard shortcut, drawn as a key. */
export function Key({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-[5px] border border-b-2 border-border bg-background px-[5px] font-mono text-[10.5px] font-semibold text-muted-foreground">
      {children}
    </kbd>
  )
}

export function PanelSwitch({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
  disabled?: boolean
}) {
  return (
    <Switch
      checked={checked}
      onChange={onChange}
      disabled={disabled}
      aria-label={label}
      className="relative inline-flex h-[22px] w-[38px] shrink-0 cursor-pointer rounded-full bg-muted-foreground/[.35] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ui-checked:bg-primary"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute left-[3px] top-[3px] h-4 w-4 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.3)] transition-transform duration-200 ui-checked:translate-x-4"
      />
    </Switch>
  )
}

/** One choice out of a few, as segments. `columns` puts them on several rows. */
export function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
  columns,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  columns?: number
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="grid gap-0.5 rounded-[10px] bg-muted p-[3px]"
      style={{ gridTemplateColumns: `repeat(${columns ?? options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              'h-[30px] whitespace-nowrap rounded-[7px] px-2.5 text-[13px] font-medium transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              selected ? 'bg-card text-foreground shadow-1 ring-1 ring-inset ring-border' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
