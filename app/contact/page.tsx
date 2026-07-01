import type { Metadata } from 'next'
import { Clock, MapPin, Phone } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { ContactForm } from '@/components/contact-form'
import { clinic } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Shivay Acupuncture & Physio Spine Rehab in Chalisgaon. Find our address, phone number and location map.',
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="We're here to help"
        description="Have a question or want to visit? Reach out and our team will be happy to assist you."
      />

      <section className="bg-background py-10 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-1">
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold text-foreground">Address</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {clinic.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold text-foreground">Phone</h2>
                  <a
                    href={`tel:${clinic.phoneRaw}`}
                    className="mt-1 inline-block text-sm text-muted-foreground hover:text-primary"
                  >
                    {clinic.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold text-foreground">Timing</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{clinic.timing}</p>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Clinic location on Google Maps"
                src={`https://www.google.com/maps?q=${clinic.mapsQuery}&output=embed`}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Send us a message</h2>
            <p className="mt-2 text-muted-foreground">
              Fill in the form and we&apos;ll respond as soon as possible.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
