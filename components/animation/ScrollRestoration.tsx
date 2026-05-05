'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Forces deterministic page-load scroll position.
 *
 * Why: browsers default to `history.scrollRestoration === 'auto'`, so a
 * reload re-applies the previous scroll offset — which means a user who
 * reloads while mid-section lands mid-section, not at the top. With
 * full-viewport snap sections that produces a jarring "where am I?" feel.
 *
 * Behaviour:
 *   • Disable native scroll restoration once on mount.
 *   • On every route change (and the very first commit): jump to the hash
 *     target if the URL has one, else to the top of the page.
 *   • Use `behavior: 'auto'` so the destination is instant — we don't
 *     want a smooth-scroll animation racing the snap controller right at
 *     load time.
 *
 * Mounted once in the root layout — covers `/`, `/privacy`, `/faq`.
 * Anchor links inside the same route (`Link href="/#how"` while on `/`)
 * are still handled natively by Next.js; pathname doesn't change so this
 * effect doesn't fire and doesn't fight the native hash scroll.
 */
export function ScrollRestoration() {
  const pathname = usePathname()

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    const hash = window.location.hash
    if (hash && hash.length > 1) {
      // Wait one frame so the new route's DOM is committed before we
      // try to find the target. Without this, the element may not
      // exist yet on a fresh navigation.
      const id = requestAnimationFrame(() => {
        let el: Element | null = null
        try {
          el = document.querySelector(hash)
        } catch {
          // Malformed hash — fall through to scroll-to-top.
          el = null
        }
        if (el) {
          ;(el as HTMLElement).scrollIntoView({ behavior: 'auto', block: 'start' })
        } else {
          window.scrollTo(0, 0)
        }
      })
      return () => cancelAnimationFrame(id)
    }
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
