/**
 * Stage 1 markup — files list with cursor descent + target row ignite + CTA rise.
 * Zero state. All animation is owned by `[data-active="true"] .cw-*` rules in
 * `styles/howitworks.css` — this component just renders the static structure.
 */
const FILES = [
  { name: 'sunset_01.mp4', meta: '1.2 GB', target: false },
  { name: 'paris_2025.mkv', meta: '3.8 GB', target: false },
  { name: 'beach_trip.mp4', meta: '2.1 GB', target: true },
  { name: 'friends_bday.mp4', meta: '980 MB', target: false },
  { name: 'lecture_03.mp4', meta: '1.5 GB', target: false },
] as const

export function HowPick() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="cw-phone cw-pick-phone">
        <div className="cw-phone-screen">
          <div className="cw-phone-island" />
          <div className="cw-phone-statusbar">
            <span className="cw-time">9:41</span>
            <span className="cw-icons">
              <svg width={16} height={10} viewBox="0 0 16 10" fill="currentColor" aria-hidden="true">
                <rect x={0} y={6} width={3} height={4} rx={0.5} />
                <rect x={4.5} y={4} width={3} height={6} rx={0.5} />
                <rect x={9} y={2} width={3} height={8} rx={0.5} />
                <rect x={13.5} y={0} width={3} height={10} rx={0.5} />
              </svg>
              <svg
                width={13}
                height={10}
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
              <svg width={22} height={10} viewBox="0 0 22 10" fill="none" aria-hidden="true">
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
          <div className="cw-app-head">
            <span className="cw-app-mark" aria-hidden="true" />
            <span className="cw-app-name">
              watch<span className="dot">·</span>witch
            </span>
          </div>
          <div className="cw-app-section">Pick a video</div>
          <div className="cw-files">
            {FILES.map((f) => (
              <div key={f.name} className={`cw-file${f.target ? ' target' : ''}`}>
                {f.name} <span className="cw-file-meta">{f.meta}</span>
              </div>
            ))}
          </div>
          <div className="cw-cta">
            <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
            Share with TV
          </div>
          <div className="cw-cursor" aria-hidden="true" />
          <div className="cw-phone-home" />
        </div>
      </div>
    </div>
  )
}
