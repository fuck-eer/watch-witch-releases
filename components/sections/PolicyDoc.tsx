import { CalendarDays, FlaskConical, Mail } from 'lucide-react'

import { Reveal } from '@/components/animation/Reveal'

export interface PolicySection {
  /** Anchor id used by the table of contents and deep links. */
  id: string
  heading: string
  body: React.ReactNode
}

export interface PolicyDocProps {
  /** Small caps label above the title (e.g. "Privacy Policy"). */
  eyebrow: string
  title: React.ReactNode
  intro: React.ReactNode
  /** Human-readable date the current version took effect. */
  effectiveDate: string
  /** Version label, e.g. "v0.1.0 — Open Beta". */
  version: string
  sections: PolicySection[]
  contactEmail?: string
}

/**
 * Long-form policy renderer. Used for both Privacy and Terms — each route
 * supplies its content via props so the chrome (open-beta banner,
 * effective-date bar, table of contents, numbered headings, prose
 * styling, contact card) stays consistent across pages.
 *
 * Layout intentionally overrides `main > section`'s global rules:
 *   - `!min-h-0`     — the doc is taller than viewport, no need for a
 *                      100vh floor.
 *   - `!justify-start` — start at top of the section, don't center.
 * Reading column is capped at ~68ch so dense legal text doesn't sprawl
 * across a wide monitor.
 */
export function PolicyDoc({
  eyebrow,
  title,
  intro,
  effectiveDate,
  version,
  sections,
  contactEmail,
}: PolicyDocProps) {
  return (
    <section aria-labelledby="policy-h" className="pt-0 !min-h-0 !justify-start">
      <div className="mx-auto w-full max-w-[820px] px-6 md:px-10">
        {/* Open-beta callout — pinned above everything so users see the
            "this may change" caveat before they start reading clauses. */}
        <aside
          role="note"
          className="mb-10 flex flex-col gap-2 rounded-lg border border-primary/30 bg-primary/[0.05] px-5 py-4 text-[14px] leading-relaxed text-ink [text-wrap:pretty] sm:flex-row sm:items-start sm:gap-3"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/[0.12] text-primary-soft">
            <FlaskConical className="h-[14px] w-[14px]" strokeWidth={2.2} />
          </span>
          <div>
            <strong className="font-semibold text-ink">Open beta.</strong>{' '}
            <span className="text-ink-muted">
              This document reflects how things work today. As we move out of beta and ship new
              features, parts of this policy will change. Material updates get a new effective date
              here and a note in the GitHub release.
            </span>
          </div>
        </aside>

        <Reveal as="div" className="mb-6 flex flex-col gap-2.5">
          <span className="label-section">{eyebrow}</span>
          <h2 id="policy-h" className="h-display text-[clamp(28px,3.6vw,44px)]">
            {title}
          </h2>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[12px] uppercase tracking-[0.18em] text-ink-deep">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" strokeWidth={2} />
              Effective {effectiveDate}
            </span>
            <span aria-hidden="true" className="block w-1 h-1 rounded-full bg-ink-deep" />
            <span>{version}</span>
          </div>
        </Reveal>

        <Reveal
          as="div"
          className="mb-10 max-w-[68ch] text-[16px] leading-[1.75] text-ink-muted [text-wrap:pretty] [&_p]:m-0 [&_p:not(:last-child)]:mb-3.5 [&_strong]:font-semibold [&_strong]:text-ink"
        >
          {intro}
        </Reveal>

        <nav
          aria-label={`${eyebrow} contents`}
          className="px-5 py-4 mb-12 border rounded-lg border-hairline bg-bg-surface"
        >
          <span className="label-section mb-2.5 block text-[11px]">Contents</span>
          <ol className="m-0 grid list-none gap-1.5 p-0 sm:grid-cols-2">
            {sections.map((s, i) => (
              <li key={s.id} className="m-0">
                <a
                  href={`#${s.id}`}
                  className="inline-flex items-baseline gap-2.5 text-[14px] text-ink-muted transition-colors hover:text-primary-soft"
                >
                  <span className="font-mono text-[11px] tracking-wider text-ink-deep">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col gap-10">
          {sections.map((s, i) => (
            <Reveal as="article" key={s.id} id={s.id} className="scroll-mt-[88px]">
              <h3 className="m-0 mb-3 flex items-baseline gap-3 font-display text-[22px] font-medium tracking-tight text-ink">
                <span className="font-mono text-[12px] font-normal tracking-[0.2em] text-primary-soft">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {s.heading}
              </h3>
              <div className="max-w-[68ch] text-[15.5px] leading-[1.75] text-ink-muted [text-wrap:pretty] [&_a]:border-b [&_a]:border-hairline-strong [&_a]:text-primary-soft [&_a]:transition-colors hover:[&_a]:border-primary-glow hover:[&_a]:text-primary-glow [&_code]:rounded [&_code]:bg-bg-elevated [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-ink [&_li]:m-0 [&_li]:mb-1.5 [&_p]:m-0 [&_p:not(:last-child)]:mb-3.5 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:m-0 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
                {s.body}
              </div>
            </Reveal>
          ))}
        </div>

        {contactEmail ? (
          <div className="mt-14 flex items-start gap-3 rounded-lg border border-hairline bg-bg-surface px-5 py-4 text-[14px] leading-relaxed text-ink-muted">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent-moss/40 bg-accent-moss/[0.12] text-accent-moss">
              <Mail className="h-[14px] w-[14px]" strokeWidth={2.2} />
            </span>
            <div>
              Questions, takedown requests, or anything else policy-shaped — write to{' '}
              <a
                href={`mailto:${contactEmail}`}
                className="transition-colors border-b border-hairline-strong text-primary-soft hover:border-primary-glow hover:text-primary-glow"
              >
                {contactEmail}
              </a>
              . We treat email and GitHub issues equally.
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
