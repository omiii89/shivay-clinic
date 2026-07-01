import Link from 'next/link'
import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { clinic } from '@/lib/site-data'

export function CtaSection() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 lg:px-8 lg:py-20">
        <h2 className="text-balance text-2xl font-bold sm:text-3xl lg:text-4xl">
          Ready to start your journey to a pain-free life?
        </h2>
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
          Book your appointment today or call us directly. Our caring team is
          here to help you heal naturally.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
            <Link href="/booking">Book Appointment</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary sm:w-auto"
          >
            <a href={`tel:${clinic.phoneRaw}`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {clinic.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
