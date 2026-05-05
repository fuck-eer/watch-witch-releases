import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownToLine } from 'lucide-react'

import { Wordmark } from '@/components/animation/Wordmark'
import { DataPackets } from '@/components/devices/DataPackets'
import { HeroPhone, HeroTV } from '@/components/devices/HeroDevices'
import { Button } from '@/components/ui/button'
import { getLatestRelease } from '@/lib/release'

/**
 * Hero — full-bleed scene with the phone anchored 25% off-screen left, TV
 * anchored 70% off-screen right, and a continuous packet stream connecting
 * them. The foreground brand block centers above all of it.
 *
 * Server component. The slide-in choreography is pure CSS keyframes
 * (animate-phone-enter / animate-tv-enter / animate-text-enter /
 * animate-scroll-hint-in) wrapped in `motion-safe:` so reduced-motion users
 * land directly on the static end state. DataPackets is a small client
 * island — everything else here renders on the server.
 *
 * Section snapping is handled by `ScrollSnapController` (JS-driven).
 */
export async function Hero() {
  const release = await getLatestRelease()

  return (
    <section
      id="top"
      aria-labelledby="hero-h"
      className="relative grid min-h-[100vh] place-items-center overflow-hidden px-0 pb-[100px] pt-[140px] max-[720px]:min-h-0 max-[720px]:pb-[72px] max-[720px]:pt-[110px]"
    >
      {/* Background scene */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Ember halo */}
        <div className="absolute inset-0 z-0 animate-ember-pulse [background:radial-gradient(ellipse_70%_55%_at_50%_38%,rgba(255,106,26,0.22),transparent_65%),radial-gradient(ellipse_35%_40%_at_18%_80%,rgba(255,138,61,0.10),transparent_60%),radial-gradient(ellipse_30%_35%_at_82%_25%,rgba(255,138,61,0.08),transparent_60%)]" />

        {/* Phone — anchored 25% off-screen left. Slide-in only at xl breakpoint
            because intermediate widths apply a static scale-down via CSS. */}
        <div className="hero-phone-anchor xl:motion-safe:animate-phone-enter">
          <HeroPhone />
        </div>

        {/* Packet stream between phone and TV — z-1 so packets fly INTO the TV. */}
        <DataPackets />

        {/* TV — anchored 70% off-screen right. Same animation gating as phone. */}
        <div className="hero-tv-anchor xl:motion-safe:animate-tv-enter">
          <div className="relative">
            {/* Soft fade on the TV's left edge so the visible peek dissolves
                into the coal background instead of cutting hard. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[5] rounded-[18px] [background:linear-gradient(90deg,rgba(10,7,6,0.78)_0%,rgba(10,7,6,0.45)_14%,rgba(10,7,6,0.18)_26%,transparent_40%)]"
            />
            <HeroTV />
          </div>
        </div>

        {/* Text-legibility vignette */}
        <div className="absolute inset-0 z-[3] [background:radial-gradient(ellipse_50%_65%_at_50%_52%,rgba(10,7,6,0.78)_0%,rgba(10,7,6,0.55)_30%,rgba(10,7,6,0.20)_55%,transparent_75%)]" />
      </div>

      {/* Foreground brand block */}
      <div className="relative z-[5] mx-auto w-full max-w-container px-6 md:px-10">
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-3.5 text-center motion-safe:animate-text-enter">
          <Image
            src="/logo_512.png"
            alt=""
            width={168}
            height={168}
            priority
            className="mb-1.5 h-[168px] w-[168px] object-contain drop-shadow-[0_16px_40px_rgba(255,106,26,0.45)] max-sm:h-[124px] max-sm:w-[124px]"
          />
          <h1
            id="hero-h"
            className="m-0 font-display text-[clamp(56px,9.5vw,112px)] font-medium italic leading-none tracking-[-0.03em] text-ink"
          >
            <Wordmark />
          </h1>
          <p className="m-0 max-w-[30ch] font-display text-[clamp(18px,2.6vw,26px)] font-light italic text-ink-muted">
            A private film vault, on your TV.
          </p>
          <p className="m-0 mb-3 mt-3.5 max-w-[56ch] text-[clamp(15px,1.4vw,17px)] leading-[1.65] text-ink-muted [text-wrap:pretty]">
            Stream videos from your phone to any DLNA-capable TV — like a private{' '}
            <em>mini-Netflix</em> that lives in your pocket.{' '}
            <strong className="font-semibold text-ink">Your phone is the server.</strong> No cable,
            no screen-mirror lag, no cloud. Pick a video, walk away, the TV plays it.
          </p>
          <div className="mt-1.5 flex flex-wrap justify-center gap-3.5">
            <Button asChild variant="primary">
              <Link href="#download" aria-label="Download the Android APK">
                <ArrowDownToLine className="h-[18px] w-[18px]" strokeWidth={2.4} />
                Download APK
              </Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="#how">See how it works</Link>
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-[18px] font-mono text-[12.5px] tracking-wide text-ink-deep">
            <span>Android 10+</span>
            {release.sizeLabel ? (
              <>
                <span aria-hidden="true" className="block h-1 w-1 rounded-full bg-ink-deep" />
                <span>{release.sizeLabel}</span>
              </>
            ) : null}
            <span aria-hidden="true" className="block h-1 w-1 rounded-full bg-ink-deep" />
            <span>LAN-only · no accounts</span>
          </div>
        </div>
      </div>

      {/* Scroll hint — fades out once the header reports scrolled state. */}
      <div
        aria-hidden="true"
        className="hero-scroll-hint pointer-events-none absolute bottom-7 left-1/2 z-[6] flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-deep transition-opacity [transition-duration:400ms] motion-safe:animate-scroll-hint-in"
      >
        <span>scroll</span>
        <span className="block h-6 w-px origin-top animate-scroll-line bg-gradient-to-b from-transparent to-ink-deep" />
      </div>
    </section>
  )
}
