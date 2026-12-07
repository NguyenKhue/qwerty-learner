import { LessonIpaContext } from '../ipa'
import { LessonSpeechContext } from '../speech'
import SlideView from './SlideView'
import { useSlideCallbacks } from './useSlideCallbacks'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/ui/page-header'
import { Select } from '@/components/ui/select'
import { collectionSlug, lessonById } from '@/lessons'
import type { Lesson } from '@/lessons/types'
import { lessonIpaAtom } from '@/store/lessons'
import { speakSentence, stopSpeaking } from '@/utils/grammar/speak'
import { type LessonState, type SlideState, loadLessonState, saveSlideState } from '@/utils/lessons/progress'
import { cn } from '@/utils/ui'
import dayjs from 'dayjs'
import { useAtom } from 'jotai'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import IconChevronLeft from '~icons/tabler/chevron-left'

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function isTypingTarget(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null
  if (!element || typeof element.tagName !== 'string') return false
  // A picture shown large is a dialog: arrows should not move the slides behind it
  if (element.closest('[role="dialog"]')) return true
  const tag = element.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || element.isContentEditable
}

function LessonNotFound() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 px-4 py-16 text-center">
      <PageHeader title="Lesson not found" subtitle="This lesson does not exist or is no longer part of the collection." />
      <Button asChild variant="outline">
        <Link to="/lessons">Back to Lessons</Link>
      </Button>
    </div>
  )
}

function LessonContent({ lesson }: { lesson: Lesson }) {
  const [state, setState] = useState<LessonState>(() => loadLessonState(lesson.id))
  const [active, setActive] = useState(0)
  const [showIpa, setShowIpa] = useAtom(lessonIpaAtom)
  const ipa = useMemo(() => ({ show: showIpa, ipa: lesson.ipa }), [showIpa, lesson.ipa])
  const slides = useRef<(HTMLElement | null)[]>([])
  const [playing, setPlaying] = useState<string | null>(null)
  const play = useCallback((text: string) => {
    if (speakSentence(text, () => setPlaying((current) => (current === text ? null : current)))) setPlaying(text)
  }, [])
  const speech = useMemo(() => ({ playing, play }), [playing, play])

  useEffect(() => stopSpeaking, [])

  const updateSlide = useCallback(
    (slideId: string, proposed: SlideState | null) => {
      // Blocks build `proposed` from the state they last rendered; merge into the latest saved answers so two
      // changes in one tick (or two blocks on one slide) never undo each other. Reset (null) still clears the slide.
      const latest = loadLessonState(lesson.id)[slideId]
      const next = proposed && { answers: { ...latest?.answers, ...proposed.answers }, checked: proposed.checked }
      saveSlideState(lesson.id, slideId, next)
      setState((previous) => {
        const copy = { ...previous }
        if (next) copy[slideId] = next
        else delete copy[slideId]
        return copy
      })
    },
    [lesson.id],
  )
  const slideIds = useMemo(() => lesson.slides.map((slide) => slide.id), [lesson.slides])
  const onSlideState = useSlideCallbacks(slideIds, updateSlide)

  const goTo = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(lesson.slides.length - 1, index))
      setActive(next)
      slides.current[next]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [lesson.slides.length],
  )

  // The slide the reader is on now, so arrow keys continue from wherever the page was scrolled to
  const currentSlide = useCallback(() => {
    let current = 0
    slides.current.forEach((node, index) => {
      if (node && node.getBoundingClientRect().top <= 96) current = index
    })
    return current
  }, [])

  // The slide list follows the scroll; the page scrolls inside the app shell, so listen in the capture phase
  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setActive(currentSlide()))
    }
    document.addEventListener('scroll', onScroll, { capture: true, passive: true })
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('scroll', onScroll, { capture: true })
    }
  }, [currentSlide])

  // A link to /lessons/<id>#slide-<slide id> opens on that slide
  useEffect(() => {
    const target = decodeURIComponent(window.location.hash.replace(/^#slide-/, ''))
    const index = lesson.slides.findIndex((slide) => slide.id === target)
    if (index <= 0) return
    setActive(index)
    // After the first layout, and without smooth scrolling, so the jump is not cut short
    const frame = requestAnimationFrame(() => slides.current[index]?.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [lesson.slides])

  // Arrow keys and Page Up/Down move between slides, except while the caret has to move in a field
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (isTypingTarget(event.target)) return
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault()
        goTo(currentSlide() + 1)
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        goTo(currentSlide() - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [currentSlide, goTo])

  return (
    <LessonIpaContext.Provider value={ipa}>
      <LessonSpeechContext.Provider value={speech}>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
          <PageHeader
            back={
              <Link
                to={`/lessons?collection=${collectionSlug(lesson.collection)}`}
                className={cn(
                  'inline-flex items-center gap-1 rounded-lg text-sm font-medium text-muted-foreground transition-colors duration-fast hover:text-foreground',
                  focusRing,
                )}
              >
                <IconChevronLeft className="h-4 w-4" aria-hidden />
                {lesson.collection}
              </Link>
            }
            title={lesson.title}
            actions={
              <Button
                variant={showIpa ? 'default' : 'outline'}
                size="sm"
                aria-pressed={showIpa}
                onClick={() => setShowIpa(!showIpa)}
                title="Show the American IPA under every line"
              >
                IPA
              </Button>
            }
            subtitle={
              <>
                <time dateTime={lesson.date}>{dayjs(lesson.date).format('D MMM YYYY')}</time> · {lesson.slides.length}{' '}
                {lesson.slides.length === 1 ? 'slide' : 'slides'}
              </>
            }
          />
          <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-8">
            <nav aria-label="Slides" className="hidden lg:sticky lg:top-6 lg:block">
              <ol className="flex max-h-[calc(100vh-3rem)] flex-col gap-0.5 overflow-y-auto pr-1">
                {lesson.slides.map((slide, index) => {
                  const current = index === active
                  return (
                    <li key={slide.id}>
                      <button
                        type="button"
                        onClick={() => goTo(index)}
                        aria-current={current ? 'step' : undefined}
                        className={cn(
                          'flex w-full items-baseline gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors duration-fast',
                          current ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                          focusRing,
                        )}
                      >
                        <span className="w-5 shrink-0 text-right text-xs tabular-nums">{index + 1}</span>
                        <span className="min-w-0 truncate">{slide.heading}</span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </nav>
            <div className="flex min-w-0 flex-col gap-4 lg:[container-type:inline-size]">
              <div className="lg:hidden">
                <label htmlFor="slide-select" className="mb-1 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Slide
                </label>
                <Select id="slide-select" value={active} onChange={(event) => goTo(Number(event.target.value))}>
                  {lesson.slides.map((slide, index) => (
                    <option key={slide.id} value={index}>
                      {index + 1}. {slide.heading}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="flex flex-col gap-6">
                {lesson.slides.map((slide, index) => (
                  <div
                    key={slide.id}
                    id={`slide-${slide.id}`}
                    className="scroll-mt-6"
                    ref={(node) => {
                      slides.current[index] = node
                    }}
                  >
                    <SlideView lesson={lesson} slide={slide} state={state[slide.id]} onState={onSlideState[slide.id]} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </LessonSpeechContext.Provider>
    </LessonIpaContext.Provider>
  )
}

export default function LessonPage() {
  const { id = '' } = useParams()
  const lesson = lessonById(id)
  if (!lesson) return <LessonNotFound />
  return <LessonContent key={lesson.id} lesson={lesson} />
}
