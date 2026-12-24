import { WEEKS } from '../lib/plan'
import { clearWeek, dayKey, doneCount, nextDay, toggleDay } from '../lib/progress'
import { shadowingDoneAtom } from '../model/progress'
import { DayRow } from './DayRow'
import { Button } from '@/components/ui/button'
import { List } from '@/components/ui/list'
import { Page, Section } from '@/components/ui/page'
import { PageHeader } from '@/components/ui/page-header'
import { Segmented } from '@/components/ui/segmented'
import { useAtom } from 'jotai'
import { useState } from 'react'

export default function ShadowingPage() {
  const [done, setDone] = useAtom(shadowingDoneAtom)
  const next = nextDay(done)
  const [weekIndex, setWeekIndex] = useState(next?.week ?? 0)
  // The open day of the shown week; one at a time, so only one video is loaded
  const [openDay, setOpenDay] = useState<number | null>(next?.day ?? null)

  const week = WEEKS[weekIndex]
  const count = doneCount(done, week)
  const weekDone = count === week.days.length
  const hasNextWeek = weekIndex < WEEKS.length - 1

  const showWeek = (index: number) => {
    setWeekIndex(index)
    setOpenDay(next?.week === index ? next.day : null)
  }

  const repeatWeek = () => {
    setDone(clearWeek(done, week.id))
    setOpenDay(0)
  }

  return (
    <Page width="narrow">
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
        <List label={`Days of ${week.title}`}>
          {week.days.map((day, index) => (
            <DayRow
              key={dayKey(week.id, index)}
              day={day}
              number={index + 1}
              done={done.includes(dayKey(week.id, index))}
              next={next?.week === weekIndex && next.day === index}
              open={openDay === index}
              onOpenChange={() => setOpenDay(openDay === index ? null : index)}
              onToggleDone={() => setDone(toggleDay(done, week.id, index))}
            />
          ))}
        </List>
        {weekDone ? (
          <div className="flex flex-wrap gap-2">
            {hasNextWeek ? <Button onClick={() => showWeek(weekIndex + 1)}>Go to {WEEKS[weekIndex + 1].title}</Button> : null}
            <Button variant="outline" onClick={repeatWeek}>
              Repeat this week
            </Button>
          </div>
        ) : null}
      </Section>
    </Page>
  )
}
