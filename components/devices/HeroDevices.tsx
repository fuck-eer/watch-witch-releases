import * as React from 'react'

import { Wordmark } from '@/components/animation/Wordmark'
import { PhoneFrame } from '@/components/devices/PhoneFrame'
import { TVFrame } from '@/components/devices/TVFrame'

/**
 * Hero phone — "sharing now" status card showing one file in flight.
 * Static markup; the pulsing dot and gradient pulse are CSS keyframes.
 */
export function HeroPhone() {
  return (
    <PhoneFrame>
      <div className="flex flex-1 flex-col gap-4 overflow-hidden px-5 pb-5 pt-3.5">
        <div className="flex items-center gap-2.5 pt-1">
          <span
            aria-hidden="true"
            className="block h-8 w-8 rounded-md bg-[radial-gradient(circle_at_30%_25%,rgba(255,182,130,0.85),rgba(255,106,26,0.95)_45%,rgba(122,40,12,1)_100%)] shadow-[0_4px_8px_rgba(255,106,26,0.3)]"
          />
          <Wordmark className="text-[19px]" />
        </div>

        <div className="relative overflow-hidden rounded-[16px] border border-primary/30 bg-gradient-to-b from-primary/[0.13] to-primary/[0.04] px-4 py-3.5">
          <div className="absolute inset-0 animate-phone-card-pulse [background:radial-gradient(ellipse_60%_80%_at_50%_110%,rgba(255,106,26,0.30),transparent_60%)]" />
          <div className="relative z-[1]">
            <div className="flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.10em] text-primary-soft">
              <span className="block h-[7px] w-[7px] animate-phone-dot-pulse rounded-full bg-accent-moss shadow-[0_0_8px_rgba(95,165,100,0.65)]" />
              <span>Sharing now</span>
            </div>
            <h3 className="mt-2 mb-0.5 font-display text-base italic font-medium leading-tight tracking-tight text-ink">
              Beach trip 2026
            </h3>
            <div className="font-mono text-[11px] text-ink-muted">
              beach_trip_2026.mp4 · 1.2&nbsp;GB
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-1 border-t border-hairline pt-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-deep">
            Server name
          </span>
          <span className="font-mono text-[11.5px] text-ink">watch witch · iPhone</span>
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-deep">
            LAN address
          </span>
          <span className="font-mono text-[11.5px] text-ink">192.168.1.42:8080</span>
        </div>
      </div>
    </PhoneFrame>
  )
}

/**
 * Hero TV — animated "now playing" composition. Background pans, scan grain,
 * pulsing live status, simulated progress bar that loops 22%→68%.
 */
export function HeroTV() {
  return (
    <TVFrame>
      <div className="relative h-full w-full overflow-hidden bg-[#050302]">
        {/* Animated cinematic backdrop */}
        <div
          aria-hidden="true"
          className="absolute -inset-[8%] animate-video-pan will-change-transform [filter:saturate(0.92)_contrast(1.04)] [background:radial-gradient(ellipse_55%_35%_at_36%_48%,rgba(255,196,130,0.42),transparent_65%),radial-gradient(ellipse_80%_60%_at_72%_78%,rgba(255,106,26,0.22),transparent_70%),radial-gradient(ellipse_40%_26%_at_18%_82%,rgba(110,70,40,0.30),transparent_70%),linear-gradient(160deg,#4A2614_0%,#2B140A_38%,#160A06_68%,#050302_100%)]"
        />
        {/* Grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.65] mix-blend-overlay [background:repeating-linear-gradient(0deg,rgba(255,255,255,0.018)_0,rgba(255,255,255,0.018)_1px,transparent_1px,transparent_2px),repeating-linear-gradient(90deg,rgba(255,255,255,0.014)_0,rgba(255,255,255,0.014)_1px,transparent_1px,transparent_2px)]"
        />
        {/* Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_110%_80%_at_50%_50%,transparent_48%,rgba(0,0,0,0.55)_100%),linear-gradient(180deg,rgba(0,0,0,0.55)_0%,transparent_22%,transparent_58%,rgba(0,0,0,0.72)_100%)]"
        />

        {/* Top: VLC mark + status pill */}
        <div className="absolute left-[22px] right-[22px] top-[18px] z-[2] flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-ink [text-shadow:0_1px_4px_rgba(0,0,0,0.65)]">
            <svg className="h-[22px] w-[22px] text-primary-soft drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2 L8 18 H16 Z" />
              <ellipse cx={12} cy={18} rx={6} ry={2} opacity={0.9} />
              <ellipse cx={12} cy={22} rx={7} ry={1.5} opacity={0.4} />
            </svg>
            <span className="font-sans text-[13px] font-semibold tracking-wide">
              VLC <span className="font-medium text-ink-muted">· DLNA</span>
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-accent-moss/30 bg-bg-base/55 px-3 py-1.5 backdrop-blur">
            <span className="block h-1.5 w-1.5 animate-status-blink rounded-full bg-accent-moss shadow-[0_0_8px_rgba(95,165,100,0.75)]" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink">
              Streaming · watch witch
            </span>
          </div>
        </div>

        {/* Bottom: title + progress + meta */}
        <div className="absolute bottom-[22px] left-[26px] right-[26px] z-[2] flex flex-col gap-3">
          <div className="font-display text-[28px] font-medium italic leading-tight tracking-tight text-ink [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]">
            Beach trip · 2026
          </div>
          <div className="relative h-1 overflow-hidden rounded bg-ink/[0.18]">
            <div className="h-full w-[32%] animate-video-prog rounded bg-gradient-to-r from-primary to-primary-soft shadow-[0_0_10px_rgba(255,138,61,0.5)]" />
          </div>
          <div className="flex justify-between font-mono text-[11px] tracking-wider text-ink/[0.82] [text-shadow:0_1px_4px_rgba(0,0,0,0.55)]">
            <span>00:32 / 14:08</span>
            <span>1080p · H.264</span>
          </div>
        </div>
      </div>
    </TVFrame>
  )
}
