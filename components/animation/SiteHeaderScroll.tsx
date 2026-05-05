'use client'

import { useEffect } from 'react'

/**
 * Toggles the `data-scrolled` attribute on the site header once the user has
 * scrolled past the threshold. Pure side-effect — the header itself stays a
 * server component; this island just flips a data attribute.
 */
export function SiteHeaderScroll({ targetId = 'site-header' }: { targetId?: string }) {
  useEffect(() => {
    const header = document.getElementById(targetId)
    if (!header) return

    let ticking = false
    function update() {
      if (!header) return
      header.setAttribute('data-scrolled', String(window.scrollY > 24))
      ticking = false
    }
    function onScroll() {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [targetId])

  return null
}
