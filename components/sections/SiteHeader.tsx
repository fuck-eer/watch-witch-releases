import Image from 'next/image'
import Link from 'next/link'

import { SiteHeaderScroll } from '@/components/animation/SiteHeaderScroll'
import { Wordmark } from '@/components/animation/Wordmark'

/**
 * Nav targets are path-absolute so links work from any route — landing
 * (`/#how`), Privacy (`/privacy`), or FAQ (`/faq`). Next.js `<Link>` handles
 * cross-page navigation + anchor scroll seamlessly.
 */
const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/faq', label: 'FAQ' },
] as const

/**
 * Floating pill header — inset from viewport edges, centered, scroll-aware
 * glassmorphism.
 *
 * Layout: 3-column grid (`auto_1fr_auto`) so the nav is exactly centered
 * regardless of the widths of the logo / CTA on either side. On mobile the
 * nav column is hidden and the empty `1fr` becomes a flexible spacer
 * between logo and CTA.
 *
 * The outer wrapper is `pointer-events-none` so clicks in the empty space
 * beside the pill fall through to the page below; the pill itself
 * re-enables pointer events.
 *
 * `--header-h: 68px` (in globals.css) still matches the visual bottom edge
 * of the pill (top-3 ≈ 12 px + ~46 px pill ≈ 58 px, plus 10 px breathing
 * room) so anchor `scroll-padding-top` and section `scroll-margin-top`
 * land content cleanly below it.
 */
export function SiteHeader() {
  return (
    <>
      <SiteHeaderScroll targetId="site-header" />
      <div className="fixed inset-x-0 z-30 px-3 pointer-events-none top-3 md:top-4 md:px-6">
        <header
          id="site-header"
          className="pointer-events-auto mx-auto grid w-full max-w-[1100px] grid-cols-[auto_1fr_auto] items-center gap-3 rounded-full border border-hairline bg-bg-base/55 py-2 pl-3 pr-2 backdrop-blur transition-[background,border-color] data-[scrolled=true]:border-hairline-strong data-[scrolled=true]:bg-bg-base/85 md:gap-6 md:pl-4 md:pr-2.5"
        >
          <Link href="/" aria-label="watch witch home" className="flex items-center gap-2.5">
            <Image src="/logo_192.png" alt="" width={28} height={28} priority />
            <Wordmark className="text-[18px]" />
          </Link>
          <nav
            className="items-center hidden justify-self-center gap-7 md:flex"
            aria-label="primary"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/#download"
            className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-[13.5px] font-semibold text-bg-base shadow-[0_4px_18px_rgba(255,106,26,0.35)] transition-colors hover:bg-primary-soft"
          >
            Download
          </Link>
        </header>
      </div>
    </>
  )
}
