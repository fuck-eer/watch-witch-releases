import type { Metadata } from 'next'

import { SiteFooter } from '@/components/sections/SiteFooter'
import { SiteHeader } from '@/components/sections/SiteHeader'
import { Terms } from '@/components/sections/Terms'
import { TermsDoc } from '@/components/sections/TermsDoc'

export const metadata: Metadata = {
  title: 'Terms — watch witch',
  description:
    "Plain-English terms for using watch witch in open beta: open-source license, LAN-only use, no warranties, your files stay yours, and how things may change as we ship.",
  alternates: { canonical: '/terms' },
}

/**
 * Standalone Terms of Service route. Mirrors `/privacy`: a quick
 * at-a-glance tile section followed by the full long-form document.
 */
export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Terms />
        <TermsDoc />
      </main>
      <SiteFooter />
    </>
  )
}
