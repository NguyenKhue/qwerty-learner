export interface YouTubeEmbedProps {
  youtubeId: string
  title: string
  /** Where the video opens, in seconds */
  start?: number
}

/** A YouTube video that plays inside the page, without tracking cookies. */
export function YouTubeEmbed({ youtubeId, title, start }: YouTubeEmbedProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-muted/20">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}${start ? `?start=${start}` : ''}`}
        title={title}
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
        loading="lazy"
        className="aspect-video w-full border-0"
      />
    </div>
  )
}
