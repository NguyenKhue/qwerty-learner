import { type ShadowingDay, clock } from '../lib/plan'
import { YouTubeEmbed } from '@/components/YouTubeEmbed'
import { Card, CardEyebrow, CardTitle } from '@/components/ui/card'
import { type ReactNode, forwardRef } from 'react'

export interface DayDetailProps {
  day: ShadowingDay
  /** Counts from 1 */
  number: number
  /** The buttons under the steps */
  children: ReactNode
}

/** The chosen day: its video as large as the column allows, then what to do with it. */
export const DayDetail = forwardRef<HTMLDivElement, DayDetailProps>(function DayDetail({ day, number, children }, ref) {
  const { video } = day
  return (
    <div ref={ref} className="min-w-0 scroll-mt-4">
      <Card className="flex flex-col gap-4">
        <div>
          <CardEyebrow>Day {number}</CardEyebrow>
          <CardTitle>{day.title}</CardTitle>
        </div>
        <div className="flex flex-col gap-2">
          <YouTubeEmbed key={video.youtubeId} youtubeId={video.youtubeId} title={video.title} start={video.part?.from} />
          <p className="text-sm text-muted-foreground">
            {video.title} · {video.channel} · <span className="num">{video.length}</span>
          </p>
          {video.part ? (
            <p className="text-sm font-medium text-foreground">
              Suggested part:{' '}
              <span className="num">
                {clock(video.part.from)}–{clock(video.part.to)}
              </span>
            </p>
          ) : null}
        </div>
        <ol className="flex list-decimal flex-col gap-2 pl-5 text-base text-foreground marker:text-muted-foreground">
          {day.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-2">{children}</div>
      </Card>
    </div>
  )
})
