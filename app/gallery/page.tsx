import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { GalleryGrid } from '@/components/gallery-grid'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Take a look inside Shivay Acupuncture & Physio Spine Rehab — our clinic, treatment rooms, equipment and patient care environment.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="A look inside our clinic"
        description="Clean, modern and welcoming — explore the spaces where your healing happens."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>
      <CtaSection />
    </>
  )
}
