import { buildNavItems } from '@/components/AppShell/navItems'
import { Link } from 'react-router-dom'

export default function KeyboardNotice() {
  const modes = buildNavItems()
    .filter((item) => item.id === 'study' || item.id === 'quiz' || item.id === 'match')
    .map((item) => ({ id: item.id, label: item.label, to: item.to }))
  // Recall types whole words in a text field, so a phone's on-screen keyboard works for it
  modes.unshift({ id: 'typing', label: 'Recall', to: '/typing/recall' })
  return (
    <div className="flex h-full items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6 text-center">
        <h2 className="text-lg font-semibold text-card-foreground">Typing needs a keyboard</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Typing practice works best with a physical keyboard. On a phone you can use Recall, Flashcards, Quiz and Match.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          {modes.map((mode) => (
            <Link
              key={mode.id}
              to={mode.to}
              className="flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {mode.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
