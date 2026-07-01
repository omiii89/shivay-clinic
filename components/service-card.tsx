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
    <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 sm:p-6">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:h-12 sm:w-12">
        <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-3 text-sm font-semibold text-foreground sm:mt-5 sm:text-lg">{title}</h3>
      <p className="mt-1.5 hidden flex-1 text-sm leading-relaxed text-muted-foreground sm:mt-2 sm:block">
        {description}
      </p>
      <Link
        href="/booking"
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary sm:mt-4 sm:text-sm"
      >
        Learn More
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  )
}
