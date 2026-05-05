import { Reveal } from '@/components/animation/Reveal'
import { Wordmark } from '@/components/animation/Wordmark'

interface Rival {
  name: string
  sub: string
  time: string
  fill: number
  /** Optional small superscript (e.g., 'min') after the time number. */
  unit?: string
  cost: string
  overflow?: boolean
}

const RIVALS: Rival[] = [
  {
    name: 'USB-C → HDMI',
    sub: 'Direct video-out from the phone.',
    time: '~30s',
    fill: 12,
    cost: 'Phone is locked to mirroring. No texts, no notes, no scrolling.',
  },
  {
    name: 'Screen mirroring',
    sub: 'Re-encode and broadcast the whole display.',
    time: '~60s',
    fill: 24,
    cost: 'Every tap, every notification — your TV sees it.',
  },
  {
    name: 'Library media server',
    sub: 'An always-on service on a NAS or PC.',
    time: '30–60',
    unit: 'min',
    fill: 96,
    overflow: true,
    cost: 'File must already be on the server. Hope you remembered to copy it.',
  },
]

export function Why() {
  return (
    <section
      id="why"
      aria-labelledby="why-h"
      className=""
    >
      <div className="mx-auto w-full max-w-container px-6 md:px-10">
        <Reveal as="div" className="mb-8 flex max-w-[760px] flex-col gap-2">
          <span className="label-section">
            Why <Wordmark />
          </span>
          <h2 id="why-h" className="h-display text-[clamp(32px,4.6vw,52px)]">
            A <em className="text-primary-soft">cable replacement</em>. Not a media empire.
          </h2>
          <p className="m-0 max-w-[60ch] text-[17px] leading-relaxed text-ink-muted [text-wrap:pretty]">
            We&apos;re not competing with library media servers. We&apos;re competing with the
            USB-C-to-HDMI cable in your drawer.
          </p>
        </Reveal>

        <Reveal as="div" className="grid gap-3">
          {/* Hero card — us */}
          <article className="relative isolate overflow-hidden rounded-lg border border-primary/30 px-8 pb-6 pt-6 [background:radial-gradient(ellipse_80%_120%_at_8%_50%,rgba(255,106,26,0.12),transparent_55%),linear-gradient(180deg,rgba(255,106,26,0.06),rgba(255,106,26,0.015))]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[50%] -z-10 animate-ember-pulse [background:radial-gradient(ellipse_28%_40%_at_18%_50%,rgba(255,106,26,0.22),transparent_60%)]"
            />
            <div className="grid items-end gap-8 md:grid-cols-[1.1fr_auto]">
              <div>
                <span className="mb-2.5 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-primary-soft">
                  <span className="block h-[7px] w-[7px] rounded-full bg-primary shadow-[0_0_10px_rgba(255,106,26,0.85)]" />
                  The shortcut
                </span>
                <h3 className="m-0 mb-2 font-display text-[clamp(26px,3.4vw,36px)] font-normal italic leading-[1.05] tracking-tight text-ink">
                  <Wordmark className="italic text-primary-soft" />
                  <span className="mt-0.5 block text-[0.72em] text-ink">Pick a file. Walk away.</span>
                </h3>
                <p className="m-0 mb-3 max-w-[540px] text-[15px] leading-[1.5] text-ink-muted">
                  Your phone <em>is</em> the server. Tap one file, lock the screen — the show keeps
                  playing. No re-encoding, no mirroring, no NAS to baby-sit.
                </p>
                <span className="inline-flex items-center gap-3 font-mono text-[13px] tracking-wider text-accent-moss">
                  <span className="block h-2 w-2 rounded-full bg-accent-moss shadow-[0_0_10px_rgba(95,165,100,0.6)]" />
                  Phone stays yours
                </span>
              </div>
              <div className="text-right max-md:text-left">
                <div className="font-display text-[clamp(56px,7vw,88px)] font-light italic leading-[0.85] tracking-[-0.04em] text-primary [text-shadow:0_0_40px_rgba(255,106,26,0.35)]">
                  ~10s
                  <span className="mt-2.5 block text-right font-mono text-[11px] font-normal not-italic uppercase tracking-[0.22em] text-ink-muted [text-shadow:none] max-md:text-left">
                    setup, every time
                  </span>
                </div>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]"
            >
              <div className="h-full w-[4%] rounded-full bg-gradient-to-r from-primary to-primary-soft shadow-[0_0_14px_rgba(255,106,26,0.65)]" />
            </div>
          </article>

          {/* Rivals grid */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {RIVALS.map((r) => (
              <article
                key={r.name}
                className="relative flex flex-col rounded-[16px] border border-hairline bg-ink/[0.018] px-5 pb-4 pt-5 transition-[border-color,background,transform] duration-200 hover:-translate-y-0.5 hover:border-hairline-strong hover:bg-ink/[0.032]"
              >
                <h4 className="m-0 mb-1 font-display text-[18px] font-medium tracking-tight text-ink">
                  {r.name}
                </h4>
                <p className="m-0 mb-3 min-h-[32px] text-[12.5px] leading-[1.45] text-ink-muted">
                  {r.sub}
                </p>
                <div className="mb-3 font-display text-[40px] font-light italic leading-[0.9] tracking-tight text-ink">
                  {r.time}
                  {r.unit ? (
                    <span className="ml-1.5 text-[0.5em] tracking-normal">{r.unit}</span>
                  ) : null}
                </div>
                <div
                  aria-hidden="true"
                  className="relative mb-3 h-1 overflow-hidden rounded-full bg-ink/[0.05]"
                >
                  <div
                    className={
                      r.overflow
                        ? '[background:linear-gradient(90deg,rgba(245,237,228,0.35)_0%,rgba(245,237,228,0.35)_80%,rgba(192,74,74,0.6)_100%)] absolute inset-y-0 left-0 rounded-full'
                        : 'absolute inset-y-0 left-0 rounded-full bg-ink/35'
                    }
                    style={{ width: `${r.fill}%` }}
                  />
                  {r.overflow ? (
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] text-[rgba(192,74,74,0.85)]">
                      →
                    </span>
                  ) : null}
                </div>
                <div className="mt-auto flex items-start gap-2.5 border-t border-hairline pt-3 text-[12.5px] leading-[1.4] text-ink-muted">
                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[rgba(192,74,74,0.7)]" />
                  {r.cost}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
