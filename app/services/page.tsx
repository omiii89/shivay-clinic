import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ServiceCard } from '@/components/service-card'
import { CtaSection } from '@/components/cta-section'
import { services } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore our acupuncture, physiotherapy and spine rehabilitation services in Chalisgaon — from back pain and sciatica to sports injuries and posture correction.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Complete care for pain and mobility"
        description="We offer a full range of acupuncture and physiotherapy treatments to help you recover naturally and stay pain-free."
      />
      <section className="bg-background py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} {...service} />
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  )
}
