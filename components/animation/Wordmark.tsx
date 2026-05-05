import { cn } from '@/lib/utils'

/**
 * The "watch witch" wordmark. Always renders with non-breaking space so it
 * never wraps mid-mark. Single-source for the brand text.
 */
export function Wordmark({
  className,
  as: As = 'span',
}: {
  className?: string
  as?: 'span' | 'h1' | 'h2'
}) {
  return <As className={cn('wordmark', className)}>watch&nbsp;witch</As>
}
