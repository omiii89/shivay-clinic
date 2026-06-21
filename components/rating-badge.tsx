import { Star } from 'lucide-react'
import { clinic } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function Stars({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-0.5 text-amber-500', className)} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </span>
  )
}

export function RatingBadge({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-sm',
        className,
      )}
    >
      <Stars />
      <span className="text-sm font-semibold text-foreground">{clinic.rating}</span>
      <span className="text-sm text-muted-foreground">({clinic.reviewCount} Reviews)</span>
    </div>
  )
}
