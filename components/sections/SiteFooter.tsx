import Link from 'next/link'

import { Wordmark } from '@/components/animation/Wordmark'

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline py-10 pb-14 text-[13px] text-ink-deep">
      <div className="mx-auto flex w-full max-w-container flex-wrap items-center justify-between gap-[18px] px-6 md:px-10">
        <Wordmark className="text-[17px]" />
        <nav aria-label="footer" className="flex flex-wrap gap-[22px]">
          <Link
            href="https://github.com/fuck-eer/watch-witch-releases"
            className="text-ink-muted transition-colors hover:text-primary-soft"
          >
            GitHub
          </Link>
          <Link href="/privacy" className="text-ink-muted transition-colors hover:text-primary-soft">
            Privacy
          </Link>
          <Link href="/terms" className="text-ink-muted transition-colors hover:text-primary-soft">
            Terms
          </Link>
          <Link href="/faq" className="text-ink-muted transition-colors hover:text-primary-soft">
            FAQ
          </Link>
          <Link
            href="https://github.com/fuck-eer/watch-witch-releases/issues"
            className="text-ink-muted transition-colors hover:text-primary-soft"
          >
            Contact
          </Link>
        </nav>
        <div className="mt-2 w-full font-mono text-[12px] tracking-wider text-ink-deep">
          © 2026 <Wordmark /> . Open source. LAN-only. Made for couches everywhere.
        </div>
      </div>
    </footer>
  )
}
