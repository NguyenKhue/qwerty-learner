import { Panel, PanelFoot, PanelHead, PanelTransition, keepPageKeys } from '../ToolPanel'
import { CHAPTER_LENGTH } from '@/constants'
import { useFinishedChapters } from '@/features/typing/api/useFinishedChapters'
import { currentChapterAtom, currentDictIdAtom, currentDictInfoAtom, isReviewModeAtom } from '@/store'
import { cn } from '@/utils/ui'
import { Popover } from '@headlessui/react'
import { useAtom, useAtomValue } from 'jotai'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import IconBook from '~icons/tabler/book'
import IconChevronDown from '~icons/tabler/chevron-down'

const whereClass =
  'flex h-12 items-center gap-[11px] rounded-xl pl-1.5 pr-3 text-left transition-colors duration-fast hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function WhereText({ set, title }: { set: string; title: ReactNode }) {
  return (
    <>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-primary/[.14] text-[17px] text-primary">
        <IconBook aria-hidden />
      </span>
      <span className="flex min-w-0 flex-col leading-[1.2]">
        <small className="max-w-[200px] truncate text-xs text-muted-foreground">{set}</small>
        <b className="whitespace-nowrap text-base font-semibold">{title}</b>
      </span>
    </>
  )
}

/** Where the learner is: the set and the chapter, as one button that opens a grid of the set's chapters. */
export const DictChapterButton = () => {
  const dict = useAtomValue(currentDictInfoAtom)
  const dictId = useAtomValue(currentDictIdAtom)
  const [currentChapter, setCurrentChapter] = useAtom(currentChapterAtom)
  const isReviewMode = useAtomValue(isReviewModeAtom)
  const finished = useFinishedChapters(dictId)
  const chapterCount = dict.chapterCount

  if (isReviewMode) {
    return (
      <Link to="/gallery" className={whereClass} aria-label={`${dict.name}, mistake review. Switch set`}>
        <WhereText set={dict.name} title="Mistake review" />
      </Link>
    )
  }

  return (
    <Popover className="relative">
      {({ open, close }) => (
        <>
          <Popover.Button
            className={cn(whereClass, open && 'bg-muted')}
            onKeyDownCapture={keepPageKeys}
            aria-label={`${dict.name}, chapter ${currentChapter + 1} of ${chapterCount}. Switch chapter`}
          >
            <WhereText
              set={dict.name}
              title={
                <>
                  Chapter {currentChapter + 1} <span className="font-normal text-muted-foreground">of {chapterCount}</span>
                </>
              }
            />
            <IconChevronDown
              aria-hidden
              className={cn('h-4 w-4 text-muted-foreground transition-transform duration-base ease-out', open && 'rotate-180')}
            />
          </Popover.Button>
          <PanelTransition>
            <Popover.Panel className="absolute left-0 top-full z-30 mt-2.5 w-[344px]">
              <Panel>
                <PanelHead
                  title={dict.name}
                  text={`${chapterCount} ${chapterCount === 1 ? 'chapter' : 'chapters'}, ${CHAPTER_LENGTH} words each`}
                  extra={
                    <Link to="/gallery" className="whitespace-nowrap text-[13px] font-medium text-primary hover:underline">
                      Change set
                    </Link>
                  }
                />
                <div className="grid max-h-[236px] grid-cols-6 gap-1.5 overflow-auto px-4 pb-2.5 pt-1.5">
                  {Array.from({ length: chapterCount }, (_, index) => {
                    const current = index === currentChapter
                    const done = finished?.has(index) ?? false
                    return (
                      <button
                        key={index}
                        type="button"
                        aria-label={`Chapter ${index + 1}${done ? ', finished' : ''}`}
                        aria-current={current ? 'true' : undefined}
                        onClick={() => {
                          setCurrentChapter(index)
                          close()
                        }}
                        className={cn(
                          'num relative h-10 rounded-[9px] text-sm font-medium transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                          current
                            ? 'bg-primary font-bold text-primary-foreground'
                            : cn('bg-muted/60 hover:bg-muted', done && 'text-accent'),
                        )}
                      >
                        {index + 1}
                        {done && (
                          <span
                            aria-hidden
                            className={cn(
                              'absolute right-1.5 top-1.5 h-[5px] w-[5px] rounded-full',
                              current ? 'bg-primary-foreground/80' : 'bg-accent',
                            )}
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
                {finished && (
                  <PanelFoot>
                    <span className="flex items-center gap-3.5">
                      <span>
                        <i className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-[1px]" />
                        Finished
                      </span>
                      <span>
                        {[...finished].filter((chapter) => chapter < chapterCount).length} of {chapterCount} done
                      </span>
                    </span>
                  </PanelFoot>
                )}
              </Panel>
            </Popover.Panel>
          </PanelTransition>
        </>
      )}
    </Popover>
  )
}
