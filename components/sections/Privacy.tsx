import { Activity, Home, Lock, ShieldQuestion } from 'lucide-react'

import { Reveal } from '@/components/animation/Reveal'

const ITEMS = [
  {
    icon: Activity,
    title: 'Streamed, not uploaded',
    body: 'The TV reads HTTP byte-ranges over your Wi-Fi. Nothing is copied to disk on the TV — when you stop, the buffer is gone.',
  },
  {
    icon: Home,
    title: 'LAN-only by design',
    body: "SSDP discovery is link-local multicast. The phone won't be reachable outside your Wi-Fi — even if your router is compromised remotely.",
  },
  {
    icon: ShieldQuestion,
    title: 'No accounts, no telemetry',
    body: "Nothing to sign up for. Nothing logged. Nothing phoned home. The app doesn't ask for the network — Wi-Fi is the only one it needs.",
  },
  {
    icon: Lock,
    title: 'One file. Read-only. Revoked on stop.',
    body: 'Each share exposes exactly the file you pick. Read-only. The Android system grant is released the moment you tap stop.',
  },
] as const

export function Privacy() {
  return (
    <section id="privacy" aria-labelledby="privacy-h" className="min-h-fit">
      <div className="mx-auto w-full max-w-[820px] px-6 md:px-10">
        <Reveal as="div" className="mb-14 flex max-w-[760px] flex-col gap-2.5">
          <span className="label-section">Privacy by architecture</span>
          <h2 id="privacy-h" className="h-display text-[clamp(32px,4.6vw,52px)]">
            Bytes <em className="text-primary-soft">never leave your LAN.</em>
          </h2>
          <p className="m-0 max-w-[60ch] text-[17px] leading-relaxed text-ink-muted [text-wrap:pretty]">
            Privacy here isn&apos;t a policy you have to trust. It&apos;s how the protocol is wired.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-[18px] md:grid-cols-2">
          {ITEMS.map((item, i) => {
            const Icon = item.icon
            return (
              <Reveal
                as="article"
                index={i}
                key={item.title}
                className="flex items-start gap-4 rounded-lg border border-hairline bg-bg-surface px-[22px] py-6"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-accent-moss/30 bg-accent-moss/[0.12] text-accent-moss">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
                </div>
                <div>
                  <h4 className="mb-1.5 font-display text-[18px] font-medium tracking-tight text-ink">
                    {item.title}
                  </h4>
                  <p className="m-0 text-[14px] leading-relaxed text-ink-muted [text-wrap:pretty]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
