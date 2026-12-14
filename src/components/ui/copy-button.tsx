import { copyText } from '@/utils/clipboard'
import { cn } from '@/utils/ui'
import { useEffect, useRef, useState } from 'react'
import IconCheck from '~icons/tabler/check'
import IconCopy from '~icons/tabler/copy'

const SHOWN_MS = 1500

/**
 * A small icon button that puts `text` on the clipboard as plain text, showing a check for a moment once it did. Sits
 * beside a line or a heading, the size of the play buttons next to lesson lines.
 */
export function CopyButton({ text, label = 'Copy text', className }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number>()
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    const copied = await copyText(text)
    setState(copied ? 'copied' : 'failed')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), SHOWN_MS)
  }

  const title = state === 'copied' ? 'Copied' : state === 'failed' ? "Couldn't copy" : label
  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-label={label}
      title={title}
      className={cn(
        'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md align-middle font-normal normal-case hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        state === 'copied' ? 'text-accent' : state === 'failed' ? 'text-destructive' : 'text-muted-foreground',
        className,
      )}
    >
      {state === 'copied' ? <IconCheck className="h-4 w-4" aria-hidden /> : <IconCopy className="h-4 w-4" aria-hidden />}
      <span role="status" className="sr-only">
        {state === 'copied' ? 'Copied' : state === 'failed' ? "Couldn't copy" : ''}
      </span>
    </button>
  )
}
