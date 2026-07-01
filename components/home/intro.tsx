import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const points = [
  'Trusted acupuncture and physiotherapy expertise',
  'Personalised treatment plans for every patient',
  'Modern, evidence-based rehabilitation techniques',
  'Clean, calm and welcoming clinic environment',
]

export function Intro() {
  return (
    <section className="bg-background py-10 sm:py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="order-2 overflow-hidden rounded-3xl border border-border shadow-lg lg:order-1">
          <Image
            src="/images/therapist.png"
            alt="Professional physiotherapist at Shivay Spine Rehab"
            width={640}
            height={640}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Welcome to Shivay Spine Rehab
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Compassionate care that treats the root cause, not just the pain
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            At Shivay Acupuncture &amp; Physio Spine Rehab in Chalisgaon, we
            combine traditional acupuncture with modern physiotherapy and spine
            rehabilitation. Our goal is simple: to help you move freely, live
            comfortably and heal naturally.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-8">
            <Link href="/about">Learn More About Us</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
