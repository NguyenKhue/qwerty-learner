import { ModeFrame, ModePage } from '@/components/ModePage'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { List, ListRow } from '@/components/ui/list'
import { Section } from '@/components/ui/page'
import { call } from '@/data/rpc'
import { useLive } from '@/data/useLive'
import type { DictationVideoSummary } from '@/utils/dictation/types'
import { parseVideoId } from '@/utils/dictation/videoId'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

/** A suggested video of the built-in list (`public/dictation-videos.json`). */
type Suggestion = { id: string; title: string; channel: string; category: string }

type Props = { onOpen: (videoId: string) => void }

function progressLabel(video: DictationVideoSummary): string {
  if (video.progress?.finished) return 'Finished'
  const done = Math.min(video.progress?.position ?? 0, video.sentenceCount)
  return `${done} of ${video.sentenceCount} sentences`
}

/** Choosing a video: paste a link, continue a prepared video, or pick a suggestion. */
export default function DictationSetup({ onOpen }: Props) {
  const [link, setLink] = useState('')
  const [linkError, setLinkError] = useState('')
  const prepared = useLive(() => call('dictation.videos'), ['dictation'], [])
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])

  useEffect(() => {
    let cancelled = false
    fetch('/dictation-videos.json')
      .then((response) => (response.ok ? response.json() : []))
      .then((list: unknown) => {
        if (!cancelled && Array.isArray(list)) setSuggestions(list as Suggestion[])
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const id = parseVideoId(link)
    if (!id) {
      setLinkError('That is not a YouTube video link')
      return
    }
    setLinkError('')
    onOpen(id)
  }

  const preparedIds = new Set((prepared ?? []).map((video) => video.id))
  const categories = Array.from(new Set(suggestions.map((s) => s.category)))

  return (
    <ModeFrame>
      <ModePage title="Dictation">
        <Card className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">
            Listen to a YouTube video one sentence at a time and type what you hear. The Vietnamese meaning is shown as a hint.
          </p>
          <form className="flex flex-col gap-2 sm:flex-row" onSubmit={submit}>
            <Input
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="Paste a YouTube link"
              aria-label="YouTube link"
              aria-invalid={linkError !== ''}
            />
            <Button type="submit">Open</Button>
          </form>
          {linkError && (
            <p role="alert" className="text-sm text-destructive">
              {linkError}
            </p>
          )}
        </Card>

        {prepared && prepared.length > 0 && (
          <Section title="Your videos">
            <List label="Your videos">
              {prepared.map((video) => (
                <ListRow
                  key={video.id}
                  title={video.title}
                  meta={video.channel}
                  trailing={progressLabel(video)}
                  onClick={() => onOpen(video.id)}
                />
              ))}
            </List>
          </Section>
        )}

        {categories.map((category) => (
          <Section key={category} title={category}>
            <List label={category}>
              {suggestions
                .filter((s) => s.category === category)
                .map((s) => (
                  <ListRow
                    key={s.id}
                    title={s.title}
                    meta={s.channel}
                    trailing={preparedIds.has(s.id) ? <Badge>Prepared</Badge> : undefined}
                    onClick={() => onOpen(s.id)}
                  />
                ))}
            </List>
          </Section>
        ))}
      </ModePage>
    </ModeFrame>
  )
}
