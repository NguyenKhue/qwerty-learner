import { cn } from '@/utils/ui'
import { type ReactElement, type ReactNode, cloneElement, isValidElement, useId } from 'react'

export interface SwitchProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  id?: string
  /** Needed when the switch is not inside a SettingRow or next to a <label> */
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
  className?: string
}

/** On / off for a setting. Use it inside `SettingRow`; never a bare checkbox for a setting. */
export function Switch({ checked, onCheckedChange, disabled, className, ...aria }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-base ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:cursor-not-allowed disabled:opacity-50',
        checked ? 'bg-primary' : 'bg-muted-foreground/60',
        className,
      )}
      {...aria}
    >
      <span
        aria-hidden
        className={cn(
          'pointer-events-none inline-block h-5 w-5 rounded-full bg-card shadow-1 transition-transform duration-base ease-out',
          checked ? 'translate-x-[22px]' : 'translate-x-0.5',
        )}
      />
    </button>
  )
}

export interface SettingRowProps {
  label: ReactNode
  description?: ReactNode
  /** The control: a Switch, a Segmented, an Input or a Select */
  children: ReactNode
  /** Put the control under the label (wide controls: a long Segmented, a Select) */
  stack?: boolean
  className?: string
}

/**
 * One setting: label and optional description on the left, the control on the right.
 * A Switch passed as the only child is labelled by the row automatically.
 */
export function SettingRow({ label, description, children, stack = false, className }: SettingRowProps) {
  const id = useId()
  const labelId = `${id}-label`
  const descriptionId = description ? `${id}-description` : undefined
  const isSwitch = isSwitchElement(children)
  const control = isSwitch ? cloneSwitch(children, { 'aria-labelledby': labelId, 'aria-describedby': descriptionId }) : children

  return (
    <div
      role={isSwitch ? undefined : 'group'}
      aria-labelledby={isSwitch ? undefined : labelId}
      className={cn('flex min-h-[44px] gap-x-4 gap-y-2', stack ? 'flex-col items-start' : 'items-center justify-between', className)}
    >
      <div className="min-w-0">
        <div
          id={labelId}
          className={cn('text-sm font-medium text-foreground', isSwitch && 'cursor-pointer')}
          onClick={isSwitch ? () => toggleSwitch(children) : undefined}
        >
          {label}
        </div>
        {description ? (
          <p id={descriptionId} className="mt-0.5 text-xs text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center">{control}</div>
    </div>
  )
}

function isSwitchElement(node: ReactNode): node is ReactElement<SwitchProps> {
  return isValidElement(node) && node.type === Switch
}

function cloneSwitch(node: ReactElement<SwitchProps>, extra: Partial<SwitchProps>) {
  return cloneElement(node, extra)
}

function toggleSwitch(node: ReactNode) {
  if (isSwitchElement(node) && !node.props.disabled) node.props.onCheckedChange(!node.props.checked)
}
