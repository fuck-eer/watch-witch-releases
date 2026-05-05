import { Reveal } from '@/components/animation/Reveal'

const PAIN = [
  {
    tag: 'Tethered',
    title: 'Cables eat your phone',
    body: 'USB-C-to-HDMI works, but now your phone is a paperweight bolted to the TV. No notifications, no scrolling, no answering the door. The cable wins.',
    stage: <PainCableStage />,
    note: '× phone is locked to mirroring',
  },
  {
    tag: 'Stutter',
    title: 'Mirroring looks like a fax',
    body: 'Built-in screen-mirror protocols re-encode your entire home screen at 30 fps. Frame drops, latency, drained battery. It looks like a copy of a copy of a copy.',
    stage: <PainStutterStage />,
  },
  {
    tag: 'Overhead',
    title: 'Library servers are overkill',
    body: 'Mount the NAS. Scan the library. Sign into a third-party account. Configure the transcoder. By then your friends have left and the night is over.',
    stage: <PainOverheadStage />,
  },
] as const

export function Problem() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-h"
      className=""
    >
      <div className="mx-auto w-full max-w-container px-6 md:px-10">
        <Reveal as="div" className="mb-14 flex max-w-[760px] flex-col gap-2.5">
          <span className="label-section">The pain</span>
          <h2 id="problem-h" className="h-display text-[clamp(32px,4.6vw,52px)]">
            Phone-to-TV is <em className="text-primary-soft">still</em> miserable in 2026.
          </h2>
          <p className="m-0 max-w-[60ch] text-[17px] leading-relaxed text-ink-muted [text-wrap:pretty]">
            You shot the video on your phone. You want to watch it on the couch. The fact that this
            is hard is the bug.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-3">
          {PAIN.map((p, i) => (
            <Reveal
              as="article"
              key={p.tag}
              index={i}
              className="flex flex-col overflow-hidden rounded-lg border border-hairline bg-bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-[3px] hover:border-ink/[0.18]"
            >
              <div className="relative flex h-[200px] items-center justify-center overflow-hidden border-b border-hairline [background:radial-gradient(ellipse_70%_100%_at_50%_100%,rgba(245,237,228,0.025),transparent_65%),linear-gradient(180deg,#1A1411_0%,#14100E_100%)]">
                {p.stage}
                {'note' in p && p.note ? (
                  <div className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] text-ink-deep">
                    <span className="mr-1 text-[rgba(238,130,130,0.85)]">×</span>
                    phone is locked to mirroring
                  </div>
                ) : null}
              </div>
              <div className="flex flex-col gap-2 px-6 pb-7 pt-6">
                <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-deep">
                  <span className="block h-1.5 w-1.5 animate-pain-dot rounded-full bg-[rgba(192,74,74,0.78)] shadow-[0_0_6px_rgba(192,74,74,0.45)]" />
                  {p.tag}
                </span>
                <h3 className="m-0 mb-1.5 font-display text-[22px] font-medium tracking-tight text-ink">
                  {p.title}
                </h3>
                <p className="m-0 text-[14.5px] leading-relaxed text-ink-muted [text-wrap:pretty]">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Stage 1 — Tethered phone yanked by an offscreen cable. Returns a
 * fragment so the SVG positions absolutely against the parent
 * `pain-stage` flex container (full-width, 200px tall) and the cable
 * actually extends from the centered phone to the card's right edge.
 * Wrapping these in a single relative div clipped the SVG to the
 * phone's 56px width, hiding the cable entirely.
 */
function PainCableStage() {
  return (
    <>
      <svg
        className="pointer-events-none absolute inset-x-0 top-1/2 z-[1] h-[70px] w-full -translate-y-1/2"
        viewBox="0 0 300 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 156 35 Q 200 50, 240 30 T 300 38"
          fill="none"
          stroke="rgba(255, 138, 61, 0.4)"
          strokeWidth={2}
          strokeLinecap="round"
        />
      </svg>
      <div className="relative z-[2] h-[92px] w-14 animate-phone-yank rounded-[9px] border border-ink/[0.12] bg-gradient-to-b from-bg-elevated to-bg-surface shadow-[0_8px_24px_rgba(0,0,0,0.5)] before:absolute before:inset-1 before:rounded-[5px] before:bg-gradient-to-b before:from-ink/[0.04] before:to-transparent after:absolute after:left-1/2 after:top-1 after:h-[2.5px] after:w-[18px] after:-translate-x-1/2 after:rounded-full after:bg-black">
        <div className="absolute left-1/2 top-1/2 z-[3] flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(192,74,74,0.55)] bg-[rgba(192,74,74,0.16)]">
          <svg
            viewBox="0 0 24 24"
            className="h-[11px] w-[11px]"
            fill="none"
            stroke="rgba(238, 130, 130, 0.95)"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x={5} y={11} width={14} height={9} rx={2} />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        </div>
      </div>
    </>
  )
}

/** Stage 2 — Choppy mirroring frame (scan-line + flickering FPS + jittery fill). */
function PainStutterStage() {
  return (
    <div className="relative h-[100px] w-[168px] overflow-hidden rounded-md border border-ink/[0.12] bg-[#050403] shadow-[0_8px_24px_rgba(0,0,0,0.55)]">
      <div className="absolute inset-0 [background:repeating-linear-gradient(0deg,rgba(245,237,228,0.03)_0,rgba(245,237,228,0.03)_1px,transparent_1px,transparent_3px),radial-gradient(ellipse_70%_70%_at_40%_40%,rgba(255,138,61,0.18),transparent_70%),linear-gradient(135deg,#2A1B12_0%,#0A0706_100%)]" />
      <div className="absolute inset-x-0 top-0 z-[2] h-0.5 animate-scan-sweep bg-ink/[0.22]" />
      <div className="absolute right-2.5 top-2 z-[3] flex items-baseline gap-1 font-mono text-[9px] tracking-wider text-[rgba(238,130,130,0.9)]">
        <span className="text-[8px] text-ink-deep">FPS</span>
        <span className="inline-block min-w-3.5 motion-safe:animate-fps-flicker">14</span>
      </div>
      <div className="absolute inset-x-2 bottom-2 z-[3] h-[3px] overflow-hidden rounded-full bg-ink/[0.12]">
        <div className="absolute inset-y-0 left-0 w-0 rounded-full bg-gradient-to-r from-primary-soft to-[rgba(255,138,61,0.65)] motion-safe:animate-stutter-fill" />
      </div>
    </div>
  )
}

/** Stage 3 — Library-server setup spinner stuck on "Scan library". */
function PainOverheadStage() {
  const rows = [
    { label: 'Mount NAS', state: 'done' as const },
    { label: 'Sign into account', state: 'done' as const },
    { label: 'Scan library', state: 'active' as const, num: '1.8k / 4.2k' },
    { label: 'Configure transcoder', state: 'idle' as const },
    { label: 'Set up auth', state: 'idle' as const },
  ]
  return (
    <div className="relative">
      <div className="flex w-[196px] flex-col gap-1 font-mono text-[10px]">
        {rows.map((row) => (
          <div
            key={row.label}
            className={[
              'relative flex items-center gap-2 rounded-[5px] px-2 py-1.5 tracking-wider',
              row.state === 'done' && 'text-ink-muted',
              row.state === 'active' && 'bg-primary-soft/[0.08] text-ink',
              row.state === 'idle' && 'bg-ink/[0.025] text-ink-deep',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span
              className={[
                'h-2 w-2 shrink-0 rounded-[2px]',
                row.state === 'done' && 'bg-accent-moss',
                row.state === 'active' &&
                  'bg-primary-soft/50 ring-1 ring-primary-soft/70 motion-safe:animate-stuck-spinner',
                row.state === 'idle' && 'border border-ink-deep',
              ]
                .filter(Boolean)
                .join(' ')}
            />
            <span>{row.label}</span>
            {row.num ? (
              <span className="ml-auto text-[9px] text-primary-soft">{row.num}</span>
            ) : null}
          </div>
        ))}
      </div>
      <div className="absolute -bottom-1 right-3 font-mono text-[9px] tracking-[0.16em] text-[rgba(238,130,130,0.7)]">
        00:24:18<span className="ml-px inline-block motion-safe:animate-timer-blink">_</span>
      </div>
    </div>
  )
}
