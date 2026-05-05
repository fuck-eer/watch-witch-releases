'use client'

import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'

import { Reveal } from '@/components/animation/Reveal'
import { Wordmark } from '@/components/animation/Wordmark'
import { cn } from '@/lib/utils'

type Category = 'all' | 'streaming' | 'compatibility' | 'roadmap'

interface FAQItem {
  id: string
  category: Exclude<Category, 'all'>
  /** Custom icon as JSX (rendered inside a 44px tile). */
  icon: React.ReactNode
  question: string
  /** Body paragraphs. Strings render as <p>; JSX renders as-is. */
  body: React.ReactNode
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'tv-download',
    category: 'streaming',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x={2.5} y={4} width={19} height={13} rx={2} />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
    question: 'Does the TV download the whole video?',
    body: (
      <>
        <p>
          No. The TV streams via HTTP byte-range reads — VLC keeps a small ring buffer in RAM
          (typically 10–100&nbsp;MB) and discards old bytes as new ones arrive. A 20&nbsp;GB film
          stays a 20&nbsp;GB file on your phone; the TV&apos;s storage is untouched.
        </p>
        <p>When you stop the share, the TCP connection closes and the buffer is freed. Zero residue.</p>
      </>
    ),
  },
  {
    id: 'no-internet',
    category: 'streaming',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12.55a11 11 0 0 1 14 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <circle cx={12} cy={20} r={0.9} fill="currentColor" stroke="none" />
      </svg>
    ),
    question: 'Does it work without internet?',
    body: (
      <>
        <p>
          Yes — that&apos;s the point. <Wordmark /> only needs the phone and TV on the same Wi-Fi
          (or the same LAN, including offline access points).
        </p>
        <p>
          It will keep working at a remote cabin, on a hotel travel router, or anywhere with a
          local network and zero WAN.
        </p>
      </>
    ),
  },
  {
    id: 'phone-usable',
    category: 'streaming',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x={6.5} y={2.5} width={11} height={19} rx={2.5} />
        <path d="M11 18.5h2" />
      </svg>
    ),
    question: 'Is my phone usable while streaming?',
    body: (
      <>
        <p>
          Fully. The DLNA server runs as a quiet foreground service in the background. You can
          lock the phone, scroll, take a call. The stream keeps flowing as long as Wi-Fi stays up.
        </p>
        <p>If Wi-Fi drops and reconnects, the server re-announces automatically.</p>
      </>
    ),
  },
  {
    id: 'codecs',
    category: 'compatibility',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x={2.5} y={3.5} width={19} height={17} rx={2} />
        <path d="M2.5 8h19" />
        <path d="M2.5 16h19" />
        <path d="M7 3.5v17" />
        <path d="M17 3.5v17" />
      </svg>
    ),
    question: 'Which video formats and codecs are supported?',
    body: (
      <>
        <p>
          Whatever VLC on your TV supports — which is almost everything: MP4, MKV, AVI, MOV;
          H.264, H.265 (HEVC), VP9, AV1; AAC, AC-3, DTS audio. We don&apos;t transcode — the file
          is streamed as-is over HTTP.
        </p>
        <p>
          If a codec is hardware-decoded by your TV, playback is essentially zero CPU on both
          sides.
        </p>
      </>
    ),
  },
  {
    id: 'why-vlc',
    category: 'compatibility',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 17a4 4 0 0 1 4 4" />
        <path d="M3 13a8 8 0 0 1 8 8" />
        <path d="M3 9a12 12 0 0 1 12 12" />
        <rect x={14} y={3} width={7} height={13} rx={1.5} />
      </svg>
    ),
    question: 'Why VLC? Will my smart TV\u2019s built-in player work?',
    body: (
      <>
        <p>
          Any DLNA / UPnP-compliant client should work — most modern smart TVs auto-discover. We
          test with VLC because it&apos;s the most permissive about codecs and ships on every
          platform.
        </p>
        <p>
          If your TV speaks DLNA, you&apos;ll see <Wordmark /> show up under
          &ldquo;Network&rdquo; or &ldquo;Home Network&rdquo; sources.
        </p>
      </>
    ),
  },
  {
    id: 'subtitles',
    category: 'roadmap',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x={2.5} y={4.5} width={19} height={15} rx={2} />
        <path d="M6 11h6" />
        <path d="M6 15h4" />
        <path d="M14 11h4" />
        <path d="M12 15h6" />
      </svg>
    ),
    question: 'What about subtitles and TV shows?',
    body: (
      <p>
        Coming soon. Today the share is one file at a time — perfect for a single movie, less
        perfect for a 20-episode binge or external <code>.srt</code> tracks. Folder-sharing with
        bundled subtitles is next.
      </p>
    ),
  },
  {
    id: 'play-store',
    category: 'roadmap',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m21 16-9 5-9-5V8l9-5 9 5z" />
        <path d="M3.3 7.4 12 12l8.7-4.6" />
        <path d="M12 12v9" />
      </svg>
    ),
    question: 'Why isn\u2019t this on the Play Store yet?',
    body: (
      <p>
        It will be. For now, the APK below is the fastest path while we go through Play console
        review. The app is open to install from APK on any Android 10+ device.
      </p>
    ),
  },
]

const TABS: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'streaming', label: 'Streaming' },
  { id: 'compatibility', label: 'Compatibility' },
  { id: 'roadmap', label: 'Roadmap' },
]

/**
 * FAQ — pill-tab category filter + Radix-backed accordion (multi-open).
 *
 * Why client component:
 *   - selected category is local UI state
 *   - Radix Accordion already runs on the client (it uses portals/animations)
 *
 * Filtering keeps all 7 items mounted but hides those whose category doesn't
 * match. We don't unmount because the design's expectation is instant filter
 * (no remount cost) and SEO crawlers see every Q in the markup either way.
 */
export function FAQ() {
  const [category, setCategory] = React.useState<Category>('all')
  const visibleIds = React.useMemo(
    () =>
      FAQ_ITEMS.filter((item) => category === 'all' || item.category === category).map((i) => i.id),
    [category],
  )

  return (
    <section
      id="faq"
      aria-labelledby="faq-h"
      className=""
    >
      <div className="mx-auto w-full max-w-container px-6 md:px-10">
        <Reveal as="div" className="mx-auto mb-14 flex max-w-[760px] flex-col items-center gap-2.5 text-center">
          <span className="label-section">FAQ</span>
          <h2 id="faq-h" className="h-display text-[clamp(32px,4.6vw,52px)]">
            Questions <em className="text-primary-soft">worth asking.</em>
          </h2>
          <p className="m-0 max-w-[60ch] text-[17px] leading-relaxed text-ink-muted [text-wrap:pretty]">
            Everything about how <Wordmark /> streams, what it supports, and what&apos;s next.
            Can&apos;t find what you need?{' '}
            <a
              href="mailto:hello@watch-witch.app"
              className="border-b border-hairline-strong text-primary-soft transition-colors hover:border-primary-glow hover:text-primary-glow"
            >
              Drop us a line.
            </a>
          </p>
        </Reveal>

        <Reveal
          as="div"
          role="tablist"
          aria-label="FAQ categories"
          className="mx-auto mb-10 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-hairline bg-bg-surface p-[5px] sm:mb-7"
        >
          {TABS.map((tab) => {
            const selected = category === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setCategory(tab.id)}
                className={cn(
                  'rounded-full border-0 bg-transparent px-[18px] py-[9px] text-sm font-medium tracking-wide text-ink-muted transition-[color,background,box-shadow] duration-150',
                  'hover:text-ink',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft',
                  selected &&
                    'bg-bg-elevated text-ink shadow-[inset_0_0_0_1px_rgba(255,106,26,0.22)]',
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </Reveal>

        <Reveal as="div">
          <AccordionPrimitive.Root
            type="multiple"
            className="mx-auto flex max-w-[800px] flex-col"
          >
            {FAQ_ITEMS.map((item) => {
              const visible = visibleIds.includes(item.id)
              return (
                <AccordionPrimitive.Item
                  key={item.id}
                  value={item.id}
                  data-hidden={!visible || undefined}
                  className="block border-t border-hairline last:border-b last:border-hairline data-[hidden=true]:hidden"
                >
                  <AccordionPrimitive.Header className="flex">
                    <AccordionPrimitive.Trigger
                      className={cn(
                        'group grid w-full cursor-pointer select-none grid-cols-[48px_1fr_28px] items-center gap-[18px] border-0 bg-transparent px-1 py-[22px] text-left',
                        'sm:grid-cols-[40px_1fr_22px] sm:gap-3.5 sm:py-[18px]',
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-hairline-strong bg-bg-surface text-ink transition-[color,background,border-color,box-shadow] duration-200',
                          'group-data-[state=open]:border-primary/45 group-data-[state=open]:bg-primary/[0.06] group-data-[state=open]:text-primary-soft group-data-[state=open]:shadow-[0_0_0_4px_rgba(255,106,26,0.05)]',
                          'sm:h-[38px] sm:w-[38px] sm:rounded-[9px]',
                          '[&>svg]:h-[22px] [&>svg]:w-[22px] [&>svg]:fill-none [&>svg]:stroke-current [&>svg]:[stroke-linecap:round] [&>svg]:[stroke-linejoin:round] [&>svg]:[stroke-width:1.6]',
                          'sm:[&>svg]:h-[19px] sm:[&>svg]:w-[19px]',
                        )}
                      >
                        {item.icon}
                      </span>
                      <span className="text-balance text-[16.5px] font-medium leading-[1.4] tracking-[-0.005em] text-ink transition-colors duration-200 group-hover:text-primary-glow group-data-[state=open]:text-ink sm:text-[15px]">
                        {item.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className="h-[18px] w-[18px] justify-self-end text-ink-muted transition-[color,transform] duration-300 group-hover:text-ink group-data-[state=open]:rotate-180 group-data-[state=open]:text-primary-soft motion-reduce:transition-none motion-reduce:group-data-[state=open]:rotate-0"
                        strokeWidth={1.8}
                      />
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionPrimitive.Content className="overflow-hidden text-ink-muted data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <div className="max-w-[64ch] space-y-3 pb-[26px] pl-[66px] pr-0 pt-0 text-[15px] leading-[1.65] sm:pb-[22px] sm:pl-[54px] sm:text-[14.5px] [&_code]:rounded [&_code]:bg-bg-elevated [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-ink [&_p]:m-0 [&_p:not(:last-child)]:mb-3 [&_p]:[text-wrap:pretty]">
                      {item.body}
                    </div>
                  </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
              )
            })}
          </AccordionPrimitive.Root>
        </Reveal>
      </div>
    </section>
  )
}
