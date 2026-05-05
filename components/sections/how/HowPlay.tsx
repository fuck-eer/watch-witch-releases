/**
 * Stage 3 markup — TV with VLC sidebar. Cursor descends to "watch witch" entry,
 * row lights up, idle text fades, cinematic film frame fades in (with VLC chrome,
 * progress bar, meta). All animation lives in `styles/howitworks.css`.
 */
function VlcCone() {
  return (
    <svg className="cw-vlc-cone" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3 L7 18 L17 18 Z"
        fill="#FF6A1A"
        stroke="#7C2010"
        strokeWidth={0.5}
      />
      <ellipse cx={12} cy={18} rx={5} ry={1.4} fill="#1A1411" />
      <path d="M9 9 L15 9 L14 13 L10 13 Z" fill="#F5EDE6" opacity={0.95} />
    </svg>
  )
}

export function HowPlay() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="cw-tv-wrap">
        <div className="cw-tv">
          <div className="cw-tv-screen">
            <aside className="cw-vlc">
              <div className="cw-vlc-brand">
                <VlcCone />
                <span className="cw-vlc-name">VLC</span>
              </div>
              <div className="cw-vlc-section">Local Network</div>
              <div className="cw-vlc-item">UPnP devices</div>
              <div className="cw-vlc-item target">watch·witch</div>
              <div className="cw-vlc-item">Bonjour</div>
            </aside>
            <div className="cw-tv-content">
              <span className="cw-tv-idle">No media</span>
              <div className="cw-tv-film">
                <div className="cw-film-bg" />
                <div className="cw-film-grain" aria-hidden="true" />
                <div className="cw-film-vignette" aria-hidden="true" />
                <div className="cw-film-top">
                  <span className="cw-film-vlc">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 3 L7 18 L17 18 Z"
                        fill="#FF6A1A"
                        stroke="#7C2010"
                        strokeWidth={0.5}
                      />
                      <ellipse cx={12} cy={18} rx={5} ry={1.2} fill="#1A1411" />
                    </svg>
                    VLC
                  </span>
                  <span className="cw-film-live">Live · LAN</span>
                </div>
                <div className="cw-film-controls">
                  <div className="cw-film-title">Beach trip 2026</div>
                  <div className="cw-film-progress" />
                  <div className="cw-film-meta">
                    <span>00:14:32</span>
                    <span>1080p · H.264</span>
                    <span>22:48</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="cw-vlc-cursor" aria-hidden="true" />
          </div>
        </div>
        <div className="cw-tv-stand" aria-hidden="true" />
      </div>
    </div>
  )
}
