import { AlertTriangle, FileVideo, FlaskConical, ShieldCheck } from 'lucide-react'

import { Reveal } from '@/components/animation/Reveal'

/**
 * Terms-at-a-glance tiles for the `/terms` route. Mirrors the visual
 * shape of the Privacy section so the two policy pages feel like a
 * matched pair, with the long-form `<TermsDoc />` immediately below.
 */
const ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Use it without strings',
    body: 'Free to install. Open source. The repository LICENSE file controls how you can copy and redistribute the code itself.',
  },
  {
    icon: FileVideo,
    title: 'Your files stay yours',
    body: 'We never see, store, or process the videos you stream. Bytes go phone → TV over your LAN — no upload, no copy, no log.',
  },
  {
    icon: AlertTriangle,
    title: 'As-is, no warranties',
    body: 'We test against common networks and TVs, but yours may differ. The app ships without warranty — use it at your own discretion.',
  },
  {
    icon: FlaskConical,
    title: 'Open beta — things may change',
    body: 'Features, defaults, and these terms can shift between releases. Material changes get a version bump and a release note.',
  },
] as const

export function Terms() {
  return (
    <section id="terms" aria-labelledby="terms-h" className="min-h-fit">
      <div className="mx-auto w-full max-w-[820px] px-6 md:px-10">
        <Reveal as="div" className="mb-14 flex max-w-[760px] flex-col gap-2.5">
          <span className="label-section">Terms at a glance</span>
          <h2 id="terms-h" className="h-display text-[clamp(32px,4.6vw,52px)]">
            Plain English. <em className="text-primary-soft">No traps.</em>
          </h2>
          <p className="m-0 max-w-[60ch] text-[17px] leading-relaxed text-ink-muted [text-wrap:pretty]">
            The full document is below. Here&apos;s the shape of it.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-[18px] md:grid-cols-2">
          {ITEMS.map((item, i) => {
            const Icon = item.icon
            return (
              <Reveal
                as="article"
                index={i}
                key={item.title}
                className="flex items-start gap-4 rounded-lg border border-hairline bg-bg-surface px-[22px] py-6"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-accent-moss/30 bg-accent-moss/[0.12] text-accent-moss">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
                </div>
                <div>
                  <h4 className="mb-1.5 font-display text-[18px] font-medium tracking-tight text-ink">
                    {item.title}
                  </h4>
                  <p className="m-0 text-[14px] leading-relaxed text-ink-muted [text-wrap:pretty]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
