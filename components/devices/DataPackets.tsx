/**
 * Continuous packet stream from off-screen left to off-screen right.
 *
 * Implementation note: this is a server component driven entirely by
 * CSS keyframes (`packet-path-*` in `app/globals.css`). The earlier
 * motion/react version had keyframe-array length mismatches with the
 * global `times` schedule and silently rendered no animation. CSS
 * keyframes mirror design2/landing.html verbatim and ship zero JS.
 *
 * Each packet's flight is parameterised via CSS custom properties
 * (`--y`, `--delay`, `--dur`) so the spec list below is the single
 * source of truth for the packet field's pacing and shape.
 *
 * `className` is appended to the `.scene-packets` wrapper — pass
 * `opacity-50` (or similar) to dim the whole stream when reusing the
 * effect as a background ambience layer (e.g. in the FinalCTA).
 */
type FlightPath = 'straight' | 'arc-up' | 'arc-down' | 'wave' | 'dip'
type Size = 'tiny' | 'small' | 'normal'

interface PacketSpec {
  y: number // % within stream
  delay: number // s; negative = pre-rolled into the loop
  dur: number // s; one full traversal
  size: Size
  path: FlightPath
}

const PACKETS: PacketSpec[] = [
  { y: 14, delay: 0.0, dur: 6.4, size: 'normal', path: 'wave' },
  { y: 22, delay: -2.3, dur: 5.1, size: 'small', path: 'arc-down' },
  { y: 28, delay: -1.1, dur: 7.2, size: 'tiny', path: 'arc-up' },
  { y: 33, delay: -3.8, dur: 4.6, size: 'normal', path: 'dip' },
  { y: 38, delay: -0.6, dur: 5.8, size: 'small', path: 'wave' },
  { y: 42, delay: -4.2, dur: 3.4, size: 'normal', path: 'arc-up' },
  { y: 46, delay: -1.7, dur: 6.1, size: 'tiny', path: 'arc-down' },
  { y: 50, delay: -2.9, dur: 4.2, size: 'small', path: 'straight' },
  { y: 54, delay: -0.3, dur: 5.5, size: 'normal', path: 'arc-down' },
  { y: 58, delay: -3.4, dur: 7.5, size: 'tiny', path: 'wave' },
  { y: 62, delay: -1.9, dur: 4.8, size: 'small', path: 'dip' },
  { y: 66, delay: -4.7, dur: 6.0, size: 'normal', path: 'arc-up' },
  { y: 70, delay: -0.9, dur: 5.3, size: 'tiny', path: 'wave' },
  { y: 74, delay: -2.6, dur: 6.7, size: 'small', path: 'dip' },
  { y: 78, delay: -3.1, dur: 4.4, size: 'normal', path: 'arc-down' },
  { y: 82, delay: -1.4, dur: 5.6, size: 'small', path: 'arc-up' },
  { y: 87, delay: -4.0, dur: 7.0, size: 'tiny', path: 'wave' },
  { y: 92, delay: -2.2, dur: 5.9, size: 'normal', path: 'dip' },
]

function packetClass(p: PacketSpec): string {
  const sizeClass = p.size === 'normal' ? '' : p.size
  const pathClass = p.path === 'straight' ? '' : `path-${p.path}`
  return ['packet', sizeClass, pathClass].filter(Boolean).join(' ')
}

interface DataPacketsProps {
  /** Extra classes appended to the `.scene-packets` wrapper. */
  className?: string
}

export function DataPackets({ className }: DataPacketsProps = {}) {
  return (
    <div
      className={`scene-packets${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <div className="packet-line" />
      {PACKETS.map((p, i) => (
        <span
          key={i}
          className={packetClass(p)}
          style={
            {
              ['--y']: `${p.y}%`,
              ['--delay']: `${p.delay}s`,
              ['--dur']: `${p.dur}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
