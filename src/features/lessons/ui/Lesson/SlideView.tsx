import { BLOCKS, type BlockProps } from '../blocks'
import { IpaLine } from '@/components/LessonIpa'
import { Panel } from '@/components/ModePage'
import { SpeakLine } from '@/components/SpeakLine'
import type { Block, BlockKind, Lesson, Slide } from '@/lessons/types'
import type { SlideState } from '@/utils/lessons/progress'
import { cn } from '@/utils/ui'
import { memo } from 'react'
import type { ReactNode } from 'react'

const REGISTRY = BLOCKS as unknown as Record<BlockKind, (props: BlockProps) => JSX.Element>

function BlockView(props: BlockProps) {
  const Component = REGISTRY[props.block.kind]
  return <Component {...props} />
}

/** Consecutive pictures become one grid; every other block stands on its own. */
function blockNodes({
  lesson,
  slide,
  state,
  onState,
}: {
  lesson: Lesson
  slide: Slide
  state: SlideState | undefined
  onState: (next: SlideState | null) => void
}): ReactNode[] {
  const nodes: ReactNode[] = []
  let index = 0
  while (index < slide.blocks.length) {
    const block: Block = slide.blocks[index]
    if (block.kind === 'image') {
      const start = index
      while (index < slide.blocks.length && slide.blocks[index].kind === 'image') index++
      nodes.push(
        <div key={`images-${start}`} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {slide.blocks.slice(start, index).map((image, offset) => (
            <BlockView
              key={start + offset}
              block={image}
              lesson={lesson}
              slide={slide}
              blockIndex={start + offset}
              state={state}
              onState={onState}
            />
          ))}
        </div>,
      )
    } else {
      nodes.push(<BlockView key={index} block={block} lesson={lesson} slide={slide} blockIndex={index} state={state} onState={onState} />)
      index++
    }
  }
  return nodes
}

/** Memoized: only the slide whose answers changed is redrawn, not every slide of the lesson (thousands of IPA elements). */
export default memo(function SlideView({
  lesson,
  slide,
  state,
  onState,
}: {
  lesson: Lesson
  slide: Slide
  state: SlideState | undefined
  onState: (next: SlideState | null) => void
}) {
  const layout = slide.layout ?? 'content'
  const covered = layout === 'cover'
  const section = layout === 'section'
  const blocks = blockNodes({ lesson, slide, state, onState })

  return (
    <Panel
      className={cn(
        'relative flex scroll-mt-6 flex-col overflow-hidden border-l-4 border-l-[#f26d5b] p-5 sm:p-8',
        slide.part && 'pt-10 sm:pt-12',
        covered && 'justify-center bg-[#fdeeea] text-center dark:bg-[#f26d5b]/10',
        section && 'justify-center',
        // 16:9 of the content column as a floor; longer content makes the card taller
        'lg:min-h-[56.25cqw]',
      )}
    >
      {slide.part ? (
        <span className="absolute left-0 top-0 rounded-br-md bg-[#f26d5b] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white">
          part {slide.part}
        </span>
      ) : null}
      {covered ? (
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-3xl font-bold text-[#1b1f3b] dark:text-foreground sm:text-4xl lg:text-5xl">
            {slide.heading}
            <SpeakLine text={slide.heading} />
            <IpaLine text={slide.heading} className="text-base sm:text-lg" />
          </h2>
          {slide.instruction ? (
            <p className="max-w-3xl font-semibold text-foreground">
              {slide.instruction}
              <SpeakLine text={slide.instruction} />
              <IpaLine text={slide.instruction} />
            </p>
          ) : null}
          {blocks.length > 0 ? <div className="flex w-full flex-col gap-4 text-left">{blocks}</div> : null}
        </div>
      ) : (
        <div className={cn('flex flex-1 flex-col gap-4', section && 'justify-center')}>
          <header className={cn('flex flex-col gap-2', section && 'items-center text-center')}>
            <h2
              className={cn(
                'font-bold text-[#1b1f3b] dark:text-foreground',
                section ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-xl sm:text-2xl',
              )}
            >
              {slide.heading}
              <SpeakLine text={slide.heading} />
              <IpaLine text={slide.heading} className="text-base" />
            </h2>
            {slide.instruction ? (
              <p className="max-w-3xl font-semibold text-foreground">
                {slide.instruction}
                <SpeakLine text={slide.instruction} />
                <IpaLine text={slide.instruction} />
              </p>
            ) : null}
          </header>
          {blocks.length > 0 ? <div className="flex flex-col gap-4">{blocks}</div> : null}
        </div>
      )}
    </Panel>
  )
})
