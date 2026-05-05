import * as React from 'react'

import { cn } from '@/lib/utils'

interface TVFrameProps {
  width?: number
  height?: number
  /** Render a stand under the TV (off by default — hero TV floats sliver-style). */
  withStand?: boolean
  className?: string
  children: React.ReactNode
}

/**
 * Stylised TV bezel. The screen area fills with `children`. A stand is
 * optional — the hero composition omits it (TV is half off-screen anyway),
 * the how-it-works step keeps it for a grounded look.
 */
export function TVFrame({
  width = 920,
  height = 520,
  withStand = false,
  className,
  children,
}: TVFrameProps) {
  return (
    <div className={cn('relative inline-block', className)}>
      <div
        className="bg-gradient-to-b from-[#1B1411] to-[#0B0807] p-3 shadow-[0_1px_0_rgba(255,255,255,0.05)_inset,0_-1px_0_rgba(0,0,0,0.6)_inset,0_48px_90px_-22px_rgba(0,0,0,0.78),0_22px_48px_-12px_rgba(255,106,26,0.30)]"
        style={{ width, height, borderRadius: 18 }}
      >
        <div
          className="relative h-full w-full overflow-hidden bg-bg-tv"
          style={{ borderRadius: 8 }}
        >
          {children}
        </div>
      </div>
      {withStand ? (
        <>
          <div className="mx-auto -mt-0.5 h-[22px] w-[220px] rounded-b-xl bg-gradient-to-b from-[#181210] to-[#0A0706]" />
          <div className="mx-auto mt-1.5 h-1.5 w-[320px] rounded bg-black/55 blur-md" />
        </>
      ) : null}
    </div>
  )
}
