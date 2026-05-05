'use client'

import { useEffect } from 'react'

/**
 * Wheel + keyboard driven section snapping.
 *
 * State machine:
 *   IDLE       — accumulator armed; wheel deltas count toward the
 *                threshold while the wheel is "snap-eligible" (section
 *                fits the viewport, OR section is taller and the edge in
 *                the scroll direction is at the viewport edge).
 *   ANIMATING  — smooth-scroll snap in flight; every wheel is swallowed.
 *   DRAINING   — snap finished; we hold for a fixed DRAIN_DURATION_MS
 *                so the trackpad inertia tail can't trigger a second
 *                snap. Wheels are swallowed but the timer is NOT
 *                extended — continuous wheeling can't lock us out.
 *
 * Behaviour spec:
 *   • One physical gesture = exactly one section step. The threshold
 *     accumulator + drain phase together absorb arbitrarily long inertia
 *     tails without falling back to a fixed-duration refractory clock.
 *   • Tall sections free-scroll inside; the accumulator resets on every
 *     pass-through wheel so reaching the edge requires a fresh ~50 px
 *     of deliberate motion to snap.
 *   • Direction reversal mid-gesture cancels the accumulator (no
 *     surprise snap from "I scrolled down then up by the same amount").
 *
 * CSS `scroll-snap-type` is intentionally OFF — JS is the single
 * authority. See globals.css.
 */

const SNAP_THRESHOLD_PX = 50 // accumulated deltaY needed to fire one snap
const DRAIN_DURATION_MS = 300 // fixed window post-scrollend; NEVER extended
const BURST_GAP_MS = 100 // gap between wheels that marks a fresh gesture
const LOCK_FALLBACK_MS = 800 // release ANIMATING if scrollend never fires
const EDGE_TOLERANCE_PX = 16 // how close to a section edge counts as "at the edge"
const SECTION_FIT_TOLERANCE_PX = 24 // sections within this of viewport count as fitting
const HEADER_FALLBACK_PX = 68

type State = 'IDLE' | 'ANIMATING' | 'DRAINING'

export function ScrollSnapController() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return

    const supportsScrollEnd = 'onscrollend' in window

    const getStops = () =>
      Array.from(document.querySelectorAll<HTMLElement>('main > section'))

    const headerOffset = (): number => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue('--header-h')
      const parsed = parseInt(raw || '', 10)
      return Number.isFinite(parsed) ? parsed : HEADER_FALLBACK_PX
    }

    /**
     * Active section = last section whose top has scrolled at-or-past the
     * probe line (header bottom + a small fudge).
     */
    function activeIndex(stops: HTMLElement[]): number {
      const probeY = headerOffset() + 4
      let best = 0
      for (let i = 0; i < stops.length; i++) {
        const stop = stops[i]
        if (!stop) continue
        const top = stop.getBoundingClientRect().top
        if (top - 1 <= probeY) best = i
      }
      return best
    }

    function targetTopFor(section: HTMLElement): number {
      return section.getBoundingClientRect().top + window.scrollY - headerOffset()
    }

    let state: State = 'IDLE'
    let accumulator = 0
    let lastWheelTime = 0
    let drainTimer: ReturnType<typeof setTimeout> | null = null
    let lockTimer: ReturnType<typeof setTimeout> | null = null

    function clearDrainTimer() {
      if (drainTimer) {
        clearTimeout(drainTimer)
        drainTimer = null
      }
    }

    function clearLockTimer() {
      if (lockTimer) {
        clearTimeout(lockTimer)
        lockTimer = null
      }
    }

    function toIdle() {
      state = 'IDLE'
      accumulator = 0
      clearDrainTimer()
      clearLockTimer()
    }

    function toAnimating() {
      state = 'ANIMATING'
      accumulator = 0
      clearLockTimer()
      // Failsafe: if scrollend never fires (e.g. very short snap, instant
      // bail-out), drop into DRAINING anyway after this many ms.
      lockTimer = setTimeout(() => {
        if (state === 'ANIMATING') toDraining()
      }, LOCK_FALLBACK_MS)
    }

    function toDraining() {
      state = 'DRAINING'
      clearLockTimer()
      scheduleDrainEnd()
    }

    function scheduleDrainEnd() {
      clearDrainTimer()
      drainTimer = setTimeout(() => {
        if (state === 'DRAINING') toIdle()
      }, DRAIN_DURATION_MS)
    }

    function snap(direction: 1 | -1) {
      const stops = getStops()
      if (stops.length < 2) return
      const i = activeIndex(stops)
      const targetIdx = Math.max(0, Math.min(stops.length - 1, i + direction))
      if (targetIdx === i) return // already at the boundary
      const target = stops[targetIdx]
      if (!target) return
      const targetY = Math.max(0, targetTopFor(target))
      if (Math.abs(window.scrollY - targetY) < 2) return
      toAnimating()
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }

    function snapToIndex(idx: number) {
      const stops = getStops()
      if (!stops.length) return
      const clamped = Math.max(0, Math.min(stops.length - 1, idx))
      const target = stops[clamped]
      if (!target) return
      const targetY = Math.max(0, targetTopFor(target))
      if (Math.abs(window.scrollY - targetY) < 2) return
      toAnimating()
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    }

    function onScrollEnd() {
      if (state === 'ANIMATING') toDraining()
    }

    function onWheel(e: WheelEvent) {
      // Pinch-zoom + ctrl-wheel = browser zoom. Never hijack.
      if (e.ctrlKey || e.metaKey) return
      // Horizontal-dominant gestures: leave native behavior alone.
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
      // Sub-pixel noise from inertia tail tip.
      if (Math.abs(e.deltaY) < 1) return

      if (state === 'ANIMATING') {
        e.preventDefault()
        return
      }

      if (state === 'DRAINING') {
        // Fixed-duration drain — swallow wheels but never extend the timer.
        // DRAIN_DURATION_MS after entering DRAINING we forcibly return to
        // IDLE, so continuous input can never lock us out.
        e.preventDefault()
        return
      }

      // state === 'IDLE'
      // Fresh-burst detection: a quiet gap means the user started a new
      // gesture, so any stale accumulator from a prior incomplete gesture
      // should NOT carry over.
      const now = performance.now()
      const isFreshBurst = now - lastWheelTime > BURST_GAP_MS
      lastWheelTime = now

      const stops = getStops()
      if (stops.length < 2) return // single-section pages: no snap

      const i = activeIndex(stops)
      const current = stops[i]
      if (!current) return
      const rect = current.getBoundingClientRect()
      const direction: 1 | -1 = e.deltaY > 0 ? 1 : -1
      const viewportH = window.innerHeight
      // Section "fits" if its full height ≤ viewport (the fixed header
      // overlays the section's top, so we don't subtract header height).
      // Tolerance absorbs sub-pixel layout rounding so a section that's
      // 1–24 px taller than the viewport still counts as fitting — without
      // this, native scroll would handle inertia wheels and move the page
      // by tiny 1-2 px increments instead of snapping.
      const sectionFits = rect.height <= viewportH + SECTION_FIT_TOLERANCE_PX

      // Tall-section edge detection.
      const atTop = rect.top >= -EDGE_TOLERANCE_PX - headerOffset()
      const atBottom = rect.bottom - viewportH <= EDGE_TOLERANCE_PX

      const goingDown = direction === 1
      const goingUp = direction === -1
      const canSnapDown = goingDown && i < stops.length - 1
      const canSnapUp = goingUp && i > 0

      let snapEligible = false
      if (sectionFits) {
        snapEligible = canSnapDown || canSnapUp
      } else if (goingDown && atBottom && canSnapDown) {
        snapEligible = true
      } else if (goingUp && atTop && canSnapUp) {
        snapEligible = true
      }

      if (!snapEligible) {
        // Mid-tall-section, or first/last section past its bound: native
        // scroll wins. Reset the accumulator so building up motion inside
        // a tall section doesn't auto-snap the moment we reach the edge.
        accumulator = 0
        return
      }

      // We own this wheel from here on — even if the threshold isn't met
      // yet, we don't want native scroll to drift the page sub-section.
      e.preventDefault()

      // Fresh burst OR direction reversal cancels prior buildup. Otherwise
      // accumulate. This stops a stale 30-px "almost-snap" from carrying
      // over after the user pauses for a second and then flicks gently.
      if (isFreshBurst || Math.sign(accumulator) !== Math.sign(e.deltaY)) {
        accumulator = e.deltaY
      } else {
        accumulator += e.deltaY
      }

      if (Math.abs(accumulator) >= SNAP_THRESHOLD_PX) {
        snap(Math.sign(accumulator) as 1 | -1)
      }
    }

    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null
      if (
        target &&
        target.matches('input, textarea, select, [contenteditable="true"]')
      ) {
        return
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (state !== 'IDLE') return

      const stops = getStops()
      if (!stops.length) return
      const i = activeIndex(stops)

      switch (e.key) {
        case 'PageDown':
          e.preventDefault()
          snapToIndex(i + 1)
          break
        case 'PageUp':
          e.preventDefault()
          snapToIndex(i - 1)
          break
        case ' ':
          // Don't fight space-bar on focusable elements (buttons, etc.).
          if (target && target.matches('button, [role="button"], a, summary')) return
          e.preventDefault()
          snapToIndex(i + (e.shiftKey ? -1 : 1))
          break
        case 'Home':
          e.preventDefault()
          snapToIndex(0)
          break
        case 'End':
          e.preventDefault()
          snapToIndex(stops.length - 1)
          break
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    if (supportsScrollEnd) {
      window.addEventListener('scrollend', onScrollEnd)
    }

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      if (supportsScrollEnd) {
        window.removeEventListener('scrollend', onScrollEnd)
      }
      clearDrainTimer()
      clearLockTimer()
    }
  }, [])

  return null
}
