import { Hero } from '@/components/home/hero'
import { Intro } from '@/components/home/intro'
import { ServicesOverview } from '@/components/home/services-overview'
import { WhyChooseUs } from '@/components/home/why-choose-us'
import { ReviewsPreview } from '@/components/home/reviews-preview'
import { CtaSection } from '@/components/cta-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesOverview />
      <WhyChooseUs />
      <ReviewsPreview />
      <CtaSection />
    </>
  )
}
