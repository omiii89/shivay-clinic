import Image from 'next/image'
import Link from 'next/link'
import { Calendar, MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RatingBadge } from '@/components/rating-badge'
import { clinic } from '@/lib/site-data'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start gap-6">
          <RatingBadge />
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Natural Healing for a{' '}
            <span className="text-primary">Pain-Free Life</span>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Expert Acupuncture &amp; Physiotherapy Care in Chalisgaon. We help
            you recover naturally with personalised, modern rehabilitation.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/booking">
                <Calendar className="h-5 w-5" aria-hidden="true" />
                Book Appointment
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <a href={`tel:${clinic.phoneRaw}`}>
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call Now
              </a>
            </Button>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>{clinic.addressShort}</span>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-border shadow-xl">
            <Image
              src="/images/hero-treatment.png"
              alt="Acupuncture therapy being performed in a calm clinic"
              width={720}
              height={720}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 hidden rounded-2xl border border-border bg-card px-5 py-4 shadow-lg sm:block">
            <p className="text-2xl font-bold text-primary">12+</p>
            <p className="text-xs text-muted-foreground">Specialised Treatments</p>
          </div>
        </div>
      </div>
    </section>
  )
}
