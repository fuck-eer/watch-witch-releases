import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-sans font-semibold tracking-tight transition-[transform,box-shadow,opacity,background-color,color] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base',
  {
    variants: {
      variant: {
        // Primary CTA: ember gradient with deliberately dark ink for AAA contrast.
        // Hover BRIGHTENS the gradient (primary-glow → primary-soft) — feels like
        // an ember warming up — while pinning text to the same dark ink so the
        // global :where(a):hover rule can't flip it to primary-soft (which would
        // collide with the top of the gradient and disappear).
        primary:
          'bg-gradient-to-b from-primary-soft to-primary text-[#1A0F08] hover:text-[#1A0F08] hover:from-primary-glow hover:to-primary-soft font-bold shadow-ember-cta hover:shadow-ember-cta-hover animate-ember-cta-breathe',
        ghost:
          'bg-transparent text-ink border border-hairline-strong hover:border-primary/45 hover:text-primary-soft',
        link: 'bg-transparent text-primary hover:text-primary-soft underline-offset-4 hover:underline',
      },
      size: {
        md: 'h-[52px] px-[26px] rounded-md text-base',
        sm: 'h-10 px-4 rounded-md text-sm',
        icon: 'h-10 w-10 rounded-md',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
