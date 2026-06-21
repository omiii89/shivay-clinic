import { Quote } from 'lucide-react'
import { Stars } from '@/components/rating-badge'

type ReviewCardProps = {
  name: string
  location: string
  text: string
}

export function ReviewCard({ name, location, text }: ReviewCardProps) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
      <Quote className="h-7 w-7 text-primary/30" aria-hidden="true" />
      <blockquote className="mt-3 flex-1 text-pretty leading-relaxed text-foreground">
        {text}
      </blockquote>
      <Stars className="mt-5" />
      <figcaption className="mt-3 border-t border-border pt-3">
        <span className="block font-semibold text-foreground">{name}</span>
        <span className="text-sm text-muted-foreground">{location}</span>
      </figcaption>
    </figure>
  )
}
