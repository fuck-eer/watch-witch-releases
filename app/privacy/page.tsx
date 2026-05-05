import type { Metadata } from 'next'

import { Privacy } from '@/components/sections/Privacy'
import { PrivacyPolicyDoc } from '@/components/sections/PrivacyPolicyDoc'
import { SiteFooter } from '@/components/sections/SiteFooter'
import { SiteHeader } from '@/components/sections/SiteHeader'

export const metadata: Metadata = {
  title: 'Privacy — watch witch',
  description:
    'How watch witch keeps your bytes on your LAN: streamed-not-uploaded, link-local discovery, no accounts, no telemetry, read-only file grants revoked on stop. Full open-beta privacy policy included.',
  alternates: { canonical: '/privacy' },
}

/**
 * Standalone Privacy route. Renders the four at-a-glance tiles followed by
 * the long-form privacy policy. Two `<section>` siblings — the snap
 * controller treats them as separate stops; the doc is taller than the
 * viewport so it free-scrolls naturally inside its own section.
 */
export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Privacy />
        <PrivacyPolicyDoc />
      </main>
      <SiteFooter />
    </>
  )
}
