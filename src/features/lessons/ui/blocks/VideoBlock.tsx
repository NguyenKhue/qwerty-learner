import type { BlockProps } from './index'

export default function VideoBlock({ block, slide }: BlockProps<'video'>) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-muted/20">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${block.youtubeId}`}
        title={slide.heading}
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
        loading="lazy"
        className="aspect-video w-full border-0"
      />
    </div>
  )
}
