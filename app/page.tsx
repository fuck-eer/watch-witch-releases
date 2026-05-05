import { ScrollSnapController } from '@/components/animation/ScrollSnapController'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { Hero } from '@/components/sections/Hero'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Problem } from '@/components/sections/Problem'
import { SiteFooter } from '@/components/sections/SiteFooter'
import { SiteHeader } from '@/components/sections/SiteHeader'
import { Why } from '@/components/sections/Why'

/**
 * Marketing landing page entry. Server component — every section is RSC except
 * the small client islands (HowItWorks carousel, ScrollSnapController,
 * Reveal/SiteHeaderScroll observers) which are explicitly opted-in via
 * `'use client'` in their own files.
 *
 * Privacy and FAQ live on dedicated routes (`/privacy`, `/faq`) — they're
 * deliberately off the landing page so the funnel stays focused on "see it,
 * download it" rather than scrolling through reference material.
 */
export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Problem />
        <HowItWorks />
        <Why />
        <FinalCTA />
      </main>
      <SiteFooter />
      <ScrollSnapController />
    </>
  )
}
