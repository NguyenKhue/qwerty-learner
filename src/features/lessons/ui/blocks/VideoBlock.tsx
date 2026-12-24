import type { BlockProps } from './index'
import { YouTubeEmbed } from '@/components/YouTubeEmbed'

export default function VideoBlock({ block, slide }: BlockProps<'video'>) {
  return <YouTubeEmbed youtubeId={block.youtubeId} title={slide.heading} />
}
