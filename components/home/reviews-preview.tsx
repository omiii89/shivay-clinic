import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ReviewCard } from '@/components/review-card'
import { Stars } from '@/components/rating-badge'
import { reviews, clinic } from '@/lib/site-data'

export function ReviewsPreview() {
  return (
    <section className="bg-secondary/40 py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Patient Reviews
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Loved by patients across Chalisgaon
          </h2>
          <div className="flex items-center gap-3">
            <Stars className="text-amber-500" />
            <span className="text-lg font-bold text-foreground">{clinic.rating}/5</span>
            <span className="text-muted-foreground">from {clinic.reviewCount} reviews</span>
          </div>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.slice(0, 3).map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/reviews">
              Read More Reviews
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
