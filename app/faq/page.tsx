import type { Metadata } from 'next'

import { FAQ } from '@/components/sections/FAQ'
import { SiteFooter } from '@/components/sections/SiteFooter'
import { SiteHeader } from '@/components/sections/SiteHeader'

export const metadata: Metadata = {
  title: 'FAQ — watch witch',
  description:
    'Answers about how watch witch streams: codec support, offline LAN behaviour, phone usability while streaming, VLC pairing, subtitles, and Play Store status.',
  alternates: { canonical: '/faq' },
}

/**
 * Standalone FAQ route. Lifted off the landing page so the marketing funnel
 * stays focused on demo + download. The FAQ component is reused as-is —
 * accordion + filter behaviour is identical.
 */
export default function FAQPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <FAQ />
      </main>
      <SiteFooter />
    </>
  )
}
