import { Fragment } from 'react'

/** Words of the corrected text that are not at the same place in the checked text are marked. */
export function CorrectedText({ corrected, checked }: { corrected: string; checked: string }) {
  if (corrected.trim() === '') return <>{corrected}</>
  const words = corrected.trim().split(/\s+/)
  const original = checked.trim().split(/\s+/)
  return (
    <>
      {words.map((word, index) => {
        const text = index === 0 ? word : ` ${word}`
        if ((original[index] ?? '').toLowerCase() === word.toLowerCase()) return <Fragment key={index}>{text}</Fragment>
        return (
          <mark key={index} className="rounded bg-muted px-0.5 font-semibold text-foreground">
            {text}
          </mark>
        )
      })}
    </>
  )
}
