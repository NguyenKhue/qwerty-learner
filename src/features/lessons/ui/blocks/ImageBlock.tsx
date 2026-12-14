import type { BlockProps } from './index'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { useState } from 'react'

export default function ImageBlock({ block }: BlockProps<'image'>) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View ${block.alt} larger`}
        className="group flex w-full items-center justify-center rounded-lg border border-border bg-muted/20 p-2 transition-colors duration-fast hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <img
          src={block.src}
          alt={block.alt}
          loading="lazy"
          className="h-20 w-full object-contain transition-transform duration-base group-hover:scale-105 sm:h-24"
        />
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl" aria-describedby={undefined}>
          <DialogTitle className="text-sm font-medium text-muted-foreground">{block.alt}</DialogTitle>
          <img src={block.src} alt={block.alt} className="max-h-[70vh] w-full object-contain" />
        </DialogContent>
      </Dialog>
    </>
  )
}
