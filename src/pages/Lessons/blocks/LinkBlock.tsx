import type { BlockProps } from './index'
import { Button } from '@/components/ui/button'
import IconExternalLink from '~icons/tabler/external-link'

export default function LinkBlock({ block }: BlockProps<'link'>) {
  return (
    <div>
      <Button asChild variant="outline">
        <a href={block.url} target="_blank" rel="noreferrer">
          {block.label}
          <IconExternalLink className="h-4 w-4" aria-hidden />
        </a>
      </Button>
    </div>
  )
}
