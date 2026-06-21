import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ReviewCard } from '@/components/review-card'
import { Stars } from '@/components/rating-badge'
import { CtaSection } from '@/components/cta-section'
import { reviews, clinic } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Patient Reviews',
  description:
    'Read what our patients say about Shivay Acupuncture & Physio Spine Rehab. Rated 5.0 with 50+ reviews in Chalisgaon.',
}

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Patient Reviews"
        title="Real stories of healing and relief"
        description="We are proud to be one of the most trusted acupuncture and physiotherapy clinics in Chalisgaon."
      />

      <section className="bg-background py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-border bg-secondary/40 p-8 sm:flex-row sm:justify-center sm:gap-12">
            <div className="text-center">
              <p className="text-5xl font-bold text-primary">{clinic.rating}</p>
              <Stars className="mt-2 justify-center" />
              <p className="mt-2 text-sm text-muted-foreground">Overall Rating</p>
            </div>
            <div className="hidden h-16 w-px bg-border sm:block" />
            <div className="text-center">
              <p className="text-5xl font-bold text-primary">{clinic.reviewCount}</p>
              <p className="mt-2 text-sm text-muted-foreground">Happy Patients</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background pb-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
