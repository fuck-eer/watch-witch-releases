import Link from 'next/link'
import { Clock, Download, Github } from 'lucide-react'

import { Reveal } from '@/components/animation/Reveal'
import { DataPackets } from '@/components/devices/DataPackets'
import { Button } from '@/components/ui/button'
import { getLatestRelease } from '@/lib/release'

export async function FinalCTA() {
  const release = await getLatestRelease()
  const buttonLabel = release.versionLabel
    ? `Download APK · ${release.versionLabel}`
    : 'Download APK'
  const ariaLabel = release.versionLabel
    ? `Download the watch witch APK ${release.versionLabel}`
    : 'Download the watch witch APK'

  return (
    <section
      id="download"
      aria-labelledby="download-h"
      className="relative overflow-hidden pb-[88px] pt-[100px] text-center justify-center"
    >
      {/* Ambient ember halo behind the CTA copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_50%_60%_at_50%_50%,rgba(255,106,26,0.10),transparent_60%)]"
      />

      {/* Same packet stream as the Hero — dimmed to 50% so it reads as
          ambient background motion, not a focal point. `!z-0` overrides
          `.scene-packets`'s default `z-index: 1` so the stream sits BEHIND
          the CTA content (`z-10` below). Hidden < 1024px via the
          `.scene-packets` media query in globals.css. */}
      <DataPackets className="opacity-50 !z-0" />

      <div className="relative z-10 mx-auto w-full max-w-container px-6 md:px-10">
        <Reveal>
          <span className="label-section mb-3.5 inline-block">Download</span>
        </Reveal>
        <Reveal>
          <h2
            id="download-h"
            className="m-0 mb-3.5 font-display text-[clamp(34px,5vw,56px)] font-normal italic leading-[1.05] tracking-tight [text-wrap:balance]"
          >
            Stop pretending the <em className="text-primary-soft">cable</em> is fine.
          </h2>
        </Reveal>
        <Reveal>
          <p className="mx-auto mb-7 max-w-[56ch] text-[17px] text-ink-muted [text-wrap:pretty]">
            Install the APK on any Android 10+ phone. No Play Store account. No telemetry.
            {release.sizeLabel ? <> {release.sizeLabel}.</> : null}
          </p>
        </Reveal>
        <Reveal>
          <div className="mb-4 flex flex-wrap justify-center gap-3.5">
            <Button asChild variant="primary">
              <Link href={release.downloadUrl} aria-label={ariaLabel}>
                <Download className="h-[18px] w-[18px]" strokeWidth={2.4} />
                {buttonLabel}
              </Link>
            </Button>
            <Button asChild variant="ghost">
              <Link
                href="https://github.com/fuck-eer/watch-witch-releases"
                aria-label="View source on GitHub"
              >
                <Github className="h-[18px] w-[18px]" />
                View source
              </Link>
            </Button>
          </div>
        </Reveal>
        <Reveal>
          <p className="inline-flex items-center justify-center gap-2 font-mono text-[13px] tracking-wider text-ink-deep">
            <Clock className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Coming soon to the Play Store</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
