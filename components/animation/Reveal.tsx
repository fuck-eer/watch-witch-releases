'use client'

import * as React from 'react'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'

import { cn } from '@/lib/utils'

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'whileInView'> {
  /** Delay (s) before the reveal animation kicks in. Useful for stagger. */
  delay?: number
  /** Travel distance (px) the element rises from. */
  distance?: number
  /** When the element is `--i` of a stagger group, multiply by this base delay (s). */
  index?: number
  /** Per-step delay between staggered items (s). */
  step?: number
  as?: 'div' | 'article' | 'section' | 'span' | 'li'
}

/**
 * Reveal-on-scroll wrapper. Uses `whileInView` so it fires once the element
 * crosses ~12% into the viewport. Honors prefers-reduced-motion.
 *
 * Pattern:
 *   <Reveal>...</Reveal>
 *   <Reveal index={0}>...</Reveal>   // staggered child #1
 *   <Reveal index={1}>...</Reveal>   // staggered child #2
 */
export function Reveal({
  children,
  className,
  delay,
  distance = 18,
  index,
  step = 0.08,
  as = 'div',
  ...props
}: RevealProps) {
  const reduce = useReducedMotion()
  const computedDelay = delay ?? (index !== undefined ? index * step : 0)

  if (reduce) {
    const Tag = as
    return (
      <Tag className={cn(className)} {...(props as React.HTMLAttributes<HTMLElement>)}>
        {children as React.ReactNode}
      </Tag>
    )
  }

  const MotionTag = motion[as] as typeof motion.div
  return (
    <MotionTag
      className={cn(className)}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px', amount: 0.12 }}
      transition={{ duration: 0.55, delay: computedDelay, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
