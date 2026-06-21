import Link from 'next/link'
import {
  Activity,
  AlignVerticalJustifyCenter,
  ArrowRight,
  Bone,
  Dumbbell,
  Hand,
  HeartPulse,
  PersonStanding,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Waves,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Activity,
  Bone,
  PersonStanding,
  Stethoscope,
  ShieldCheck,
  Hand,
  Dumbbell,
  AlignVerticalJustifyCenter,
  HeartPulse,
  Zap,
  Waves,
}

type ServiceCardProps = {
  title: string
  description: string
  icon: string
}

export function ServiceCard({ title, description, icon }: ServiceCardProps) {
  const Icon = iconMap[icon] ?? Sparkles
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <Link
        href="/booking"
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
      >
        Learn More
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  )
}
