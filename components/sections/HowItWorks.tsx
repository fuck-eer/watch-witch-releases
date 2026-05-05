'use client'

import * as React from 'react'

import { Reveal } from '@/components/animation/Reveal'
import { Wordmark } from '@/components/animation/Wordmark'
import { cn } from '@/lib/utils'

import { HowBroadcast } from './how/HowBroadcast'
import { HowPick } from './how/HowPick'
import { HowPlay } from './how/HowPlay'

import '@/styles/howitworks.css'

const STEP_DURATION_MS = 5800

interface Step {
  id: 1 | 2 | 3
  num: string
  title: React.ReactNode
  body: React.ReactNode
  Stage: React.ComponentType
}

const STEPS: Step[] = [
  {
    id: 1,
    num: 'step one',
    title: 'Pick a video on your phone',
    body: (
      <>
        Open <Wordmark />, tap &ldquo;Pick a video,&rdquo; choose any file the system picker
        shows. One file at a time — by design.
      </>
    ),
    Stage: HowPick,
  },
  {
    id: 2,
    num: 'step two',
    title: 'Phone broadcasts on Wi-Fi',
    body: 'The phone runs a tiny DLNA server, advertises itself with SSDP. No router config, no port forwarding, no cloud relay. Strictly your local network.',
    Stage: HowBroadcast,
  },
  {
    id: 3,
    num: 'step three',
    title: 'Open VLC on the TV. Play.',
    body: (
      <>
        VLC&apos;s <span className="text-ink">Local Network</span> tab shows{' '}
        <Wordmark />. Tap your video. The TV streams it directly. Your phone stays free.
      </>
    ),
    Stage: HowPlay,
  },
]

/**
 * Three-step cinematic carousel. Auto-advances every {STEP_DURATION_MS}ms while
 * the section is visible; pauses out-of-viewport via IntersectionObserver.
 *
 * Why a client component:
 *   - active step is local UI state
 *   - the step-progress bar must restart each time activeStep flips
 *   - we observe viewport visibility to avoid burning timers off-screen
 *
 * The cinematic stage choreography itself is pure CSS — every keyframe in
 * `styles/howitworks.css` gates on `[data-active="true"]`. When activeStep
 * changes, React re-renders with the new attribute set, the browser reapplies
 * the matching animation rules, and stage 0..1 plays from frame 0 again.
 */
export function HowItWorks() {
  const [activeStep, setActiveStep] = React.useState<1 | 2 | 3>(1)
  const sectionRef = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return // freeze on step 1

    let timer: number | null = null
    let inView = false

    function tick() {
      setActiveStep((curr) => ((curr % 3) + 1) as 1 | 2 | 3)
    }

    function start() {
      if (timer != null) return
      timer = window.setInterval(tick, STEP_DURATION_MS)
    }

    function stop() {
      if (timer == null) return
      window.clearInterval(timer)
      timer = null
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        inView = entry.isIntersecting
        if (inView) start()
        else stop()
      },
      { threshold: 0.25 },
    )
    observer.observe(root)

    return () => {
      observer.disconnect()
      stop()
    }
  }, [])

  function handleSelect(id: 1 | 2 | 3) {
    setActiveStep(id)
  }

  return (
    <section
      ref={sectionRef}
      id="how"
      aria-labelledby="how-h"
      className=""
    >
      <div className="mx-auto w-full max-w-container px-6 md:px-10">
        <Reveal as="div" className="mb-14 flex max-w-[760px] flex-col gap-2.5">
          <span className="label-section">How it works</span>
          <h2 id="how-h" className="h-display text-[clamp(32px,4.6vw,52px)]">
            Three taps. <em className="text-primary-soft">No setup.</em>
          </h2>
          <p className="m-0 max-w-[60ch] text-[17px] leading-relaxed text-ink-muted [text-wrap:pretty]">
            The phone announces itself on your Wi-Fi. The TV finds it. You play.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="How it works — 3 steps"
          className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.18fr)] lg:grid-rows-[repeat(3,auto)] lg:gap-x-16 lg:gap-y-[22px] xl:gap-x-[88px] xl:gap-y-7"
        >
          {STEPS.map((step) => {
            const isActive = step.id === activeStep
            return (
              <StepRow
                key={step.id}
                step={step}
                isActive={isActive}
                onSelect={handleSelect}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

interface StepRowProps {
  step: Step
  isActive: boolean
  onSelect: (id: 1 | 2 | 3) => void
}

/**
 * One row = clickable step text + matching cinematic stage. On mobile it's a
 * vertical card (text on top, stage below). On lg+ the text columns stack on
 * the left while all three stages overlap in the right column — only the
 * active one is `display:flex`, the rest are `display:none`.
 */
function StepRow({ step, isActive, onSelect }: StepRowProps) {
  const { id, num, title, body, Stage } = step

  return (
    <div
      data-step={id}
      data-active={isActive ? 'true' : 'false'}
      className={cn(
        'relative flex flex-col overflow-hidden rounded-lg border border-hairline bg-bg-surface',
        // Desktop carousel: dissolve container chrome — text + stage breathe directly
        'lg:contents',
      )}
    >
      <button
        type="button"
        role="tab"
        aria-selected={isActive}
        aria-controls={`how-stage-${id}`}
        id={`how-step-${id}`}
        tabIndex={isActive ? 0 : -1}
        onClick={() => onSelect(id)}
        className={cn(
          // Base (mobile card)
          'group relative flex w-full cursor-default flex-col gap-2.5 border-0 bg-transparent px-6 pb-[26px] pt-[22px] text-left text-inherit transition-[opacity,background] duration-300',
          // Desktop carousel cell
          'lg:cursor-pointer lg:rounded-md lg:px-7 lg:pb-8 lg:pt-[26px]',
          'lg:[grid-column:1] focus-visible:outline-2 focus-visible:outline-primary-soft focus-visible:[outline-offset:-3px]',
          id === 1 && 'lg:[grid-row:1]',
          id === 2 && 'lg:[grid-row:2]',
          id === 3 && 'lg:[grid-row:3]',
          // Inactive (desktop): faded; active: full + ember rail + ember bg wash
          !isActive && 'lg:opacity-40 lg:hover:opacity-70',
          isActive &&
            'lg:opacity-100 lg:[background:radial-gradient(ellipse_90%_220%_at_0%_50%,rgba(255,106,26,0.06),transparent_60%)]',
        )}
      >
        {/* Active rail (desktop only) */}
        {isActive ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-0 top-4 hidden w-[3px] rounded-r bg-gradient-to-b from-transparent via-primary to-primary-soft lg:block"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, var(--primary) 40%, var(--primary-soft) 60%, transparent 100%)',
            }}
          />
        ) : null}
        <div className="flex flex-col gap-2.5">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-primary-soft">
            <span className="block h-[5px] w-[5px] rounded-full bg-primary shadow-[0_0_6px_rgba(255,106,26,0.7)]" />
            {num}
          </span>
          <h3 className="m-0 mb-1.5 mt-1 font-display text-[22px] font-medium tracking-tight text-ink">
            {title}
          </h3>
          <p className="m-0 max-w-[44ch] text-[14.5px] leading-relaxed text-ink-muted [text-wrap:pretty]">
            {body}
          </p>
        </div>
        {/* Desktop progress bar — visible only on active row, animates 0→100 each cycle */}
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute bottom-2.5 left-7 right-7 hidden h-[2px] overflow-hidden rounded-full bg-ink/[0.06] transition-opacity duration-300 lg:block xl:left-9 xl:right-9',
            isActive ? 'opacity-100' : 'opacity-0',
          )}
        >
          <span
            key={`${id}-${isActive}`}
            className={cn(
              'block h-full rounded-full bg-gradient-to-r from-primary to-primary-soft',
              isActive ? 'animate-[step-progress_5800ms_linear_forwards]' : 'w-0',
            )}
          />
        </span>
      </button>
      <div
        id={`how-stage-${id}`}
        role="tabpanel"
        aria-labelledby={`how-step-${id}`}
        aria-hidden={!isActive}
        data-active={isActive ? 'true' : 'false'}
        className={cn(
          // Mobile: stage stacks below text, full width with ember-tinted backdrop
          "cw-stage relative isolate min-h-[440px] overflow-hidden border-t border-hairline [background:radial-gradient(ellipse_60%_100%_at_50%_100%,rgba(255,106,26,0.08),transparent_65%),linear-gradient(180deg,#1A1411_0%,#14100E_100%)]",
          // Desktop: all stages overlap in column 2; only active is shown
          'lg:border-0 lg:bg-none lg:[grid-column:2] lg:[grid-row:1/span_3] xl:min-h-[520px]',
          isActive
            ? 'lg:flex lg:items-center lg:justify-center lg:overflow-visible lg:motion-safe:animate-[stage-enter_480ms_cubic-bezier(0.22,0.61,0.36,1)_both]'
            : 'lg:hidden',
        )}
      >
        <Stage />
      </div>
    </div>
  )
}
