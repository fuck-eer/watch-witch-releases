/**
 * Stage 2 markup — central phone, three concentric ring emissions, four corner
 * device chips that light up sequentially. All choreography lives in
 * `styles/howitworks.css` keyed off `[data-active="true"]`.
 */
import { Laptop, Monitor, Tablet, Tv } from 'lucide-react'

interface DeviceChipProps {
  position: 'mac' | 'tv' | 'roku' | 'ipad'
  Icon: typeof Laptop
  label: string
}

function DeviceChip({ position, Icon, label }: DeviceChipProps) {
  return (
    <div className={`cw-device ${position}`}>
      <Icon className="icon" aria-hidden="true" strokeWidth={1.6} />
      {label}
      <span className="dot" />
    </div>
  )
}

export function HowBroadcast() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="cw-broadcast">
        <span className="cw-ring r1" aria-hidden="true" />
        <span className="cw-ring r2" aria-hidden="true" />
        <span className="cw-ring r3" aria-hidden="true" />

        <DeviceChip position="mac" Icon={Laptop} label="Office Mac" />
        <DeviceChip position="tv" Icon={Tv} label="Living Room TV" />
        <DeviceChip position="roku" Icon={Monitor} label="Roku · Den" />
        <DeviceChip position="ipad" Icon={Tablet} label="Bedroom iPad" />

        <div className="cw-phone cw-broadcast-phone">
          <div className="cw-phone-screen">
            <div className="cw-phone-island" />
            <div className="cw-phone-statusbar">
              <span className="cw-time">9:43</span>
              <span className="cw-icons">
                <svg
                  width={14}
                  height={9}
                  viewBox="0 0 16 10"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x={0} y={6} width={3} height={4} rx={0.5} />
                  <rect x={4.5} y={4} width={3} height={6} rx={0.5} />
                  <rect x={9} y={2} width={3} height={8} rx={0.5} />
                  <rect x={13.5} y={0} width={3} height={10} rx={0.5} />
                </svg>
                <svg
                  width={11}
                  height={8}
                  viewBox="0 0 13 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.2}
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M1 4 a8 8 0 0 1 11 0" />
                  <path d="M3 6 a5 5 0 0 1 7 0" />
                  <path d="M5 8 a2 2 0 0 1 3 0" />
                </svg>
                <svg width={20} height={9} viewBox="0 0 22 10" fill="none" aria-hidden="true">
                  <rect
                    x={0.5}
                    y={0.5}
                    width={18}
                    height={9}
                    rx={2}
                    stroke="currentColor"
                  />
                  <rect x={2} y={2} width={14} height={6} rx={1} fill="currentColor" />
                  <rect x={19.5} y={3.5} width={1.5} height={3} rx={0.5} fill="currentColor" />
                </svg>
              </span>
            </div>
            <div className="cw-live-head">
              <span className="cw-live-pulse" aria-hidden="true" />
              <span className="cw-live-label">Sharing live</span>
            </div>
            <div className="cw-card">
              <div className="label">Now sharing</div>
              <div className="filename">beach_trip.mp4</div>
            </div>
            <div className="cw-server">
              <div className="row">
                <span>LAN</span>
                <span className="v">192.168.1.42</span>
              </div>
              <div className="row">
                <span>Port</span>
                <span className="v">2211</span>
              </div>
            </div>
            <div className="cw-phone-home" />
          </div>
        </div>

        <div className="cw-ssdp">
          <span className="dim">SSDP ·</span> watch·witch advertised on MyHomeWiFi
        </div>
      </div>
    </div>
  )
}
