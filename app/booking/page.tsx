import type { Metadata } from 'next'
import { Clock, MapPin, Phone } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { BookingForm } from '@/components/booking-form'
import { clinic } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Book Appointment',
  description:
    'Book your acupuncture or physiotherapy appointment at Shivay Spine Rehab, Chalisgaon. Quick and easy online booking.',
}

export default function BookingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book Appointment"
        title="Schedule your visit"
        description="Fill in the form below and our team will confirm your appointment. You can also call or message us anytime."
      />
      <section className="bg-background py-10 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Mobile clinic info strip — shown above form on small screens */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 lg:hidden">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{clinic.addressShort}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={`tel:${clinic.phoneRaw}`} className="hover:text-primary font-medium">{clinic.phone}</a>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{clinic.timing}</span>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <BookingForm />
            </div>
            <aside className="hidden space-y-4 lg:block">
              <div className="rounded-2xl border border-border bg-secondary/40 p-6">
                <h2 className="text-lg font-semibold text-foreground">
                  Clinic Information
                </h2>
                <ul className="mt-4 space-y-4 text-sm text-muted-foreground">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{clinic.address}</span>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <a href={`tel:${clinic.phoneRaw}`} className="hover:text-primary">
                      {clinic.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{clinic.timing}</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
                <h3 className="font-semibold text-foreground">Need help fast?</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Call us directly and we&apos;ll find a slot that works for you.
                </p>
                <a
                  href={`tel:${clinic.phoneRaw}`}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {clinic.phone}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
