import { Keycap } from '@/components/ui/keycap'

/** A key hint that is also a button, for touch screens and the mouse. */
export default function KeyButton({ keyLabel, label, onClick }: { keyLabel: string; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3 transition-colors duration-fast hover:bg-muted hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Keycap>{keyLabel}</Keycap> {label}
    </button>
  )
}
