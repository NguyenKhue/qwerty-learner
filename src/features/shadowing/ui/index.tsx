import { WEEKS } from '../lib/plan'
import { clearWeek, dayKey, doneCount, nextDay, toggleDay } from '../lib/progress'
import { shadowingDoneAtom } from '../model/progress'
import { DayDetail } from './DayDetail'
import { DayRow } from './DayRow'
import { Button } from '@/components/ui/button'
import { List } from '@/components/ui/list'
import { Page, Section } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import { Segmented } from '@/components/ui/segmented'
import { useAtom } from 'jotai'
import { useRef, useState } from 'react'

export default function ShadowingPage() {
  const [done, setDone] = useAtom(shadowingDoneAtom)
  const next = nextDay(done)
  const [weekIndex, setWeekIndex] = useState(next?.week ?? 0)
  const [dayIndex, setDayIndex] = useState(next?.day ?? 0)
  const detailRef = useRef<HTMLDivElement>(null)

  const week = WEEKS[weekIndex]
  const count = doneCount(done, week)
  const weekDone = count === week.days.length
  const dayDone = done.includes(dayKey(week.id, dayIndex))
  const hasNextDay = dayIndex < week.days.length - 1
  const hasNextWeek = weekIndex < WEEKS.length - 1

  const showDay = (index: number) => {
    setDayIndex(index)
    // On phones the list is under the video, so bring the chosen day back into view
    const detail = detailRef.current
    if (detail && detail.getBoundingClientRect().top < 0) detail.scrollIntoView({ block: 'start' })
  }

  const showWeek = (index: number) => {
    setWeekIndex(index)
    showDay(next?.week === index ? next.day : 0)
  }

  const repeatWeek = () => {
    setDone(clearWeek(done, week.id))
    showDay(0)
  }

  return (
    <Page width="wide">
      <PageHeader title="Shadowing" subtitle="Copy how American speakers link words, pause and move. About 15 minutes of practice a day." />
      <Segmented
        label="Week of the plan"
        className="self-start"
        options={WEEKS.map((item, index) => ({ value: index, label: item.title }))}
        value={weekIndex}
        onChange={showWeek}
      />
      <Section
        title={week.goal}
        description={
          <>
            <span className="num">
              {count} of {week.days.length}
            </span>{' '}
            days done
          </>
        }
      >
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-6">
          <DayDetail ref={detailRef} day={week.days[dayIndex]} number={dayIndex + 1}>
            {dayDone && !weekDone && hasNextDay ? <Button onClick={() => showDay(dayIndex + 1)}>Go to day {dayIndex + 2}</Button> : null}
            {weekDone && hasNextWeek ? <Button onClick={() => showWeek(weekIndex + 1)}>Go to {WEEKS[weekIndex + 1].title}</Button> : null}
            {weekDone ? (
              <Button variant="outline" onClick={repeatWeek}>
                Repeat this week
              </Button>
            ) : null}
            <Button variant={dayDone ? 'ghost' : 'default'} onClick={() => setDone(toggleDay(done, week.id, dayIndex))}>
              {dayDone ? 'Mark as not done' : 'Mark as done'}
            </Button>
          </DayDetail>
          <List label={`Days of ${week.title}`}>
            {week.days.map((day, index) => (
              <DayRow
                key={dayKey(week.id, index)}
                day={day}
                number={index + 1}
                done={done.includes(dayKey(week.id, index))}
                next={next?.week === weekIndex && next.day === index}
                selected={dayIndex === index}
                onSelect={() => showDay(index)}
              />
            ))}
          </List>
        </div>
      </Section>
    </Page>
  )
}
