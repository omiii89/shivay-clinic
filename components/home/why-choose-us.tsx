import { Award, Clock, HeartHandshake, ShieldCheck, Stethoscope, Users } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: '5.0 Star Rated',
    description: 'Trusted by 50+ patients with consistently excellent reviews.',
  },
  {
    icon: Stethoscope,
    title: 'Expert Practitioners',
    description: 'Skilled in both acupuncture and modern physiotherapy.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalised Care',
    description: 'Treatment plans tailored to your body and your goals.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Hygienic',
    description: 'Sterile, single-use needles and a spotless clinic.',
  },
  {
    icon: Users,
    title: 'Patient-First Approach',
    description: 'Caring, patient staff who listen and explain clearly.',
  },
  {
    icon: Clock,
    title: 'Convenient Timings',
    description: 'Open Monday to Saturday, 9:30 AM onwards.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-background py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Why Choose Us
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            A clinic patients in Chalisgaon trust
          </h2>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 sm:gap-4 sm:p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <feature.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
