import type { BlockProps } from './index'
import { ExerciseActions } from '@/components/ExerciseActions'
import { IpaLines } from '@/components/LessonIpa'
import { SpeakLines } from '@/components/SpeakLine'
import { Input } from '@/components/ui/input'
import { answerKey, checkedState, readAnswer, writeAnswer } from '@/utils/lessons/answers'
import { type GapPart, firstLetters, isRightGap, normalizeAnswer, parseGapText } from '@/utils/lessons/check'
import { cn } from '@/utils/ui'
import { Fragment, type KeyboardEvent, useMemo, useRef } from 'react'

type Paragraph = { text: string; parts: GapPart[]; firstGap: number }
type Gap = Extract<GapPart, { kind: 'gap' }> & { index: number }

function gapParts(parts: GapPart[]): Extract<GapPart, { kind: 'gap' }>[] {
  return parts.filter((part): part is Extract<GapPart, { kind: 'gap' }> => part.kind === 'gap')
}

export default function GapTextBlock({ block, blockIndex, state, onState }: BlockProps<'gap-text'>) {
  const inputs = useRef<(HTMLInputElement | null)[]>([])
  const checked = state?.checked ?? false

  // Paragraphs are split first, then each one is parsed, so gap numbers stay global to the block
  const paragraphs = useMemo<Paragraph[]>(() => {
    let offset = 0
    return block.text.split(/\n{2,}/).map((text) => {
      const parts = parseGapText(text)
      const firstGap = offset
      offset += gapParts(parts).length
      return { text, parts, firstGap }
    })
  }, [block.text])

  const gaps = useMemo<Gap[]>(
    () => paragraphs.flatMap(({ parts, firstGap }) => gapParts(parts).map((part) => ({ ...part, index: firstGap + part.index }))),
    [paragraphs],
  )

  const typed = (index: number) => readAnswer(state, answerKey(blockIndex, index), '')
  const isRight = (index: number, answers: string[]) => isRightGap(typed(index), answers)
  const right = (gap: Gap) => isRight(gap.index, gap.answers)
  const rightCount = gaps.filter(right).length

  const usedInBank = (word: string) =>
    checked && gaps.some((gap) => gap.answers.some((answer) => normalizeAnswer(answer) === normalizeAnswer(word)) && right(gap))

  const onGapKeyDown = (index: number) => (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    const next = inputs.current[index + 1]
    if (next) next.focus()
    else onState(checkedState(state))
  }

  return (
    <div className="flex flex-col gap-3">
      {block.bank && block.bank.length > 0 ? (
        <div className="flex flex-wrap gap-2" aria-label="Word bank">
          {block.bank.map((word) => (
            <span
              key={word}
              className={cn(
                'rounded-full border border-border bg-muted px-3 py-1 text-sm text-foreground',
                usedInBank(word) && 'bg-muted/50 text-muted-foreground line-through',
              )}
            >
              {word}
            </span>
          ))}
        </div>
      ) : null}
      <div className="flex flex-col gap-3">
        {paragraphs.map((paragraph, paragraphIndex) => (
          <Fragment key={paragraphIndex}>
            <p className="whitespace-pre-line text-sm leading-relaxed text-foreground sm:text-base">
              {paragraph.parts.map((part, partIndex) => {
                if (part.kind === 'text') return <Fragment key={partIndex}>{part.text}</Fragment>
                const index = paragraph.firstGap + part.index
                const correct = checked && isRight(index, part.answers)
                const width = Math.max(6, ...part.answers.map((answer) => answer.length))
                return (
                  <span key={partIndex} className="inline-flex items-baseline gap-1 align-baseline">
                    <Input
                      ref={(node) => {
                        inputs.current[index] = node
                      }}
                      value={typed(index)}
                      onChange={(event) => onState(writeAnswer(state, answerKey(blockIndex, index), event.target.value))}
                      onKeyDown={onGapKeyDown(index)}
                      aria-label={`Gap ${index + 1}`}
                      aria-invalid={checked && !correct}
                      autoComplete="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder={block.firstLetters ? firstLetters(part.answers[0] ?? '') : undefined}
                      style={{ width: `calc(${width}ch + 1.5rem)` }}
                      className={cn(
                        'inline-block h-8 w-auto min-w-0 px-2 align-baseline',
                        checked && (correct ? 'border-accent text-accent' : 'border-destructive text-destructive'),
                      )}
                    />
                    {checked && !correct ? <span className="text-sm font-medium text-accent">{part.answers.join(' / ')}</span> : null}
                  </span>
                )
              })}
              {/* Read with the answers, so the gaps can be filled by ear; its label does not say them */}
              <SpeakLines text={paragraph.text} label="Play this line, answers included" />
            </p>
            {/* After Check only: the IPA holds the missing words */}
            {checked ? (
              <p className="-mt-2 text-sm leading-relaxed sm:text-base">
                <IpaLines text={paragraph.text} />
              </p>
            ) : null}
          </Fragment>
        ))}
      </div>
      <ExerciseActions state={state} onState={onState} right={rightCount} total={gaps.length} />
    </div>
  )
}
