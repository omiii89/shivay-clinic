import type { Metadata } from 'next'
import Image from 'next/image'
import { CheckCircle2, HeartPulse, Sparkles, Target } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { CtaSection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Shivay Acupuncture & Physio Spine Rehab in Chalisgaon — our mission, experience and personalised approach to natural healing.',
}

const stats = [
  { value: '10+', label: 'Years of Experience' },
  { value: '5.0', label: 'Patient Rating' },
  { value: '12+', label: 'Specialised Treatments' },
  { value: '1000+', label: 'Patients Treated' },
]

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To provide accessible, natural and effective pain relief that helps every patient return to an active, comfortable life.',
  },
  {
    icon: HeartPulse,
    title: 'Personalised Care',
    description:
      'No two bodies are the same. We design each treatment plan around your unique condition, lifestyle and recovery goals.',
  },
  {
    icon: Sparkles,
    title: 'Modern Techniques',
    description:
      'We blend traditional acupuncture with the latest physiotherapy and spine rehabilitation methods for the best outcomes.',
  },
]

const expertise = [
  'Acupuncture and dry needling therapy',
  'Advanced physiotherapy and manual therapy',
  'Spine rehabilitation and posture correction',
  'Sports injury recovery and strengthening',
  'Chronic pain and arthritis management',
  'Patient education and home-care guidance',
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Caring for Chalisgaon, one patient at a time"
        description="At Shivay Acupuncture & Physio Spine Rehab, healing is personal. We combine proven therapies with genuine care to treat the cause of your pain."
      />

      <section className="bg-background py-10 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-border shadow-lg">
            <Image
              src="/images/about-clinic.png"
              alt="Interior of Shivay Acupuncture & Physio Spine Rehab clinic"
              width={640}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              A trusted name in acupuncture and physiotherapy
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              For over a decade, our clinic in Chalisgaon has helped patients
              overcome neck pain, back pain, sciatica, joint problems and sports
              injuries. We believe in treating people, not just symptoms —
              listening carefully, explaining clearly and guiding you through
              every step of recovery.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our welcoming, hygienic clinic and patient-first approach make
              treatment comfortable for everyone, including elderly patients and
              first-time visitors.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {expertise.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:gap-8 sm:px-6 sm:py-12 lg:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold sm:text-3xl lg:text-4xl">{stat.value}</p>
              <p className="mt-1 text-xs text-primary-foreground/80 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/40 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-border bg-card p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                  <value.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
