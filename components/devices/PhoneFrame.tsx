import * as React from 'react'

import { cn } from '@/lib/utils'

interface PhoneFrameProps {
  /** Pixel width; height auto-derives at the iPhone aspect ratio (~14.5:30). */
  width?: number
  /** Wall-clock label rendered top-left in the status bar. */
  time?: string
  className?: string
  children: React.ReactNode
  /** Drop the home indicator (used inside compact step mockups). */
  noHomeIndicator?: boolean
}

/**
 * Stylised iPhone shell — Dynamic Island, status bar, screen, home indicator.
 * Children fill the screen area. The chrome itself is brand-tinted (warm
 * gradient + subtle ember halo) so it reads as part of the design rather
 * than a stock device frame.
 */
export function PhoneFrame({
  width = 280,
  time = '9:41',
  className,
  children,
  noHomeIndicator,
}: PhoneFrameProps) {
  const height = Math.round((width / 280) * 580)
  const screenRadius = Math.round((width / 280) * 33)
  const frameRadius = Math.round((width / 280) * 42)

  return (
    <div
      className={cn(
        'relative isolate inline-block bg-gradient-to-br from-[#2A211C] via-[#0E0908] to-[#1A130F]',
        'shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7),0_12px_28px_-10px_rgba(255,106,26,0.30)]',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit]',
        'before:[background:linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.0)_30%,rgba(0,0,0,0.6)_100%)]',
        'before:[mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] before:[mask-composite:exclude] before:[-webkit-mask-composite:xor] before:p-px',
        className,
      )}
      style={{
        width,
        height,
        borderRadius: frameRadius,
        padding: Math.round((width / 280) * 9),
      }}
    >
      <div
        className="relative flex h-full w-full flex-col overflow-hidden bg-bg-base"
        style={{ borderRadius: screenRadius }}
      >
        {/* Dynamic Island */}
        <div
          className="absolute left-1/2 top-2.5 z-[5] -translate-x-1/2 rounded-2xl bg-black"
          style={{ width: Math.round((width / 280) * 96), height: Math.round((width / 280) * 26) }}
          aria-hidden="true"
        />
        {/* Status bar */}
        <div
          className="relative z-[4] flex items-center justify-between px-6 text-xs font-semibold text-ink"
          style={{ height: Math.round((width / 280) * 44) }}
        >
          <span>{time}</span>
          <span className="flex items-center gap-1.5">
            <svg viewBox="0 0 18 11" width={15} height={12} fill="currentColor" aria-hidden="true">
              <rect x={0} y={6} width={3} height={5} rx={0.5} />
              <rect x={5} y={3.5} width={3} height={7.5} rx={0.5} />
              <rect x={10} y={1} width={3} height={10} rx={0.5} />
            </svg>
            <svg viewBox="0 0 14 11" width={15} height={12} fill="currentColor" aria-hidden="true">
              <path d="M7 3a8 8 0 0 1 5.66 2.34L11.24 6.76A6 6 0 0 0 7 5a6 6 0 0 0-4.24 1.76L1.34 5.34A8 8 0 0 1 7 3zm0 4a4 4 0 0 1 2.83 1.17L8.41 9.59A2 2 0 0 0 7 9a2 2 0 0 0-1.41.59L4.17 8.17A4 4 0 0 1 7 7z" />
            </svg>
            <svg viewBox="0 0 22 11" width={22} height={11} fill="none" stroke="currentColor" strokeWidth={1} aria-hidden="true">
              <rect x={0.5} y={0.5} width={18} height={10} rx={2} />
              <rect x={2} y={2} width={14} height={7} rx={1} fill="currentColor" />
              <rect x={19.5} y={3.5} width={1.5} height={4} rx={0.5} fill="currentColor" />
            </svg>
          </span>
        </div>

        {/* Screen content */}
        <div className="relative z-[3] flex flex-1 flex-col overflow-hidden">{children}</div>

        {/* Home indicator */}
        {!noHomeIndicator ? (
          <div className="mx-auto mb-2 h-1 w-[110px] rounded-full bg-ink/55" aria-hidden="true" />
        ) : null}
      </div>
    </div>
  )
}
