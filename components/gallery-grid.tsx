'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { galleryImages } from '@/lib/site-data'

export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null)
  const current = active !== null ? galleryImages[active] : null

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActive(index)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`View ${image.caption}`}
          >
            <Image
              src={image.src || '/placeholder.svg'}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-4 text-left text-sm font-medium text-background opacity-0 transition-opacity group-hover:opacity-100">
              {image.caption}
            </span>
          </button>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-3xl overflow-hidden p-0">
          <DialogTitle className="sr-only">{current?.caption ?? 'Gallery image'}</DialogTitle>
          {current && (
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={current.src || '/placeholder.svg'}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-4 text-sm font-medium text-background">
                {current.caption}
              </span>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
