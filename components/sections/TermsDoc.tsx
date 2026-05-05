import Link from 'next/link'

import { Wordmark } from '@/components/animation/Wordmark'
import { PolicyDoc, type PolicySection } from '@/components/sections/PolicyDoc'

const SECTIONS: PolicySection[] = [
  {
    id: 'agreement',
    heading: 'Agreement to these terms',
    body: (
      <p>
        By installing or using <Wordmark />, you agree to these terms. If you don&apos;t agree,
        don&apos;t install the app — uninstalling removes it cleanly and these terms stop
        applying to anything you do after that.
      </p>
    ),
  },
  {
    id: 'product',
    heading: 'The product, briefly',
    body: (
      <p>
        <Wordmark /> turns your phone into a private DLNA media server on your local network.
        You pick a video file already on your device; the app exposes <strong>that single file</strong>,
        read-only, to DLNA clients (e.g. VLC) on the same Wi-Fi. The phone is the server. The TV
        is the client. No third party sees the bytes.
      </p>
    ),
  },
  {
    id: 'license',
    heading: 'License',
    body: (
      <p>
        <Wordmark /> is distributed under the license listed in the GitHub repository&apos;s{' '}
        <code>LICENSE</code> file. That license — not these terms — controls how you may copy,
        modify, and redistribute the source code or a compiled APK. These terms cover only your
        use of the app as a piece of software running on your device.
      </p>
    ),
  },
  {
    id: 'acceptable-use',
    heading: 'Acceptable use',
    body: (
      <>
        <p>You&apos;re responsible for what you stream. Specifically, do not use the app to:</p>
        <ul>
          <li>
            Share copyrighted content you don&apos;t have the right to distribute, even on your
            own LAN.
          </li>
          <li>Bypass digital-rights management on files you do not own.</li>
          <li>
            Make the share endpoint reachable on the public internet (e.g. by manually
            port-forwarding it). The app is designed for LAN use; exposing it externally breaks
            the security model and is your responsibility, not ours.
          </li>
          <li>Do anything illegal in your jurisdiction.</li>
        </ul>
        <p>
          We can&apos;t enforce any of this from our side — the app doesn&apos;t talk to us. The
          obligation rests on you.
        </p>
      </>
    ),
  },
  {
    id: 'your-content',
    heading: 'Your content, your responsibility',
    body: (
      <p>
        <Wordmark /> never uploads, processes, or stores the videos you share. It serves bytes
        from your phone over your LAN to a client you&apos;ve picked. We can&apos;t moderate
        them, and we have no record of them. You retain full ownership and full responsibility
        for the files you choose to share.
      </p>
    ),
  },
  {
    id: 'warranty',
    heading: 'Disclaimer of warranties',
    body: (
      <p>
        <Wordmark /> is provided <strong>as-is</strong>, without warranty of any kind, express
        or implied — including merchantability, fitness for a particular purpose, and
        non-infringement. We don&apos;t guarantee that the app is uninterrupted, error-free,
        secure, or compatible with every TV, codec, or router. We test against common
        configurations; your network may differ.
      </p>
    ),
  },
  {
    id: 'liability',
    heading: 'Limitation of liability',
    body: (
      <p>
        To the maximum extent permitted by law, the authors and contributors of <Wordmark /> are
        not liable for indirect, incidental, special, consequential, or punitive damages arising
        out of your use of the app — including data loss, network downtime, or compatibility
        issues. Where law doesn&apos;t allow this kind of waiver, our total aggregate liability
        is limited to the amount you paid for the app, which is zero.
      </p>
    ),
  },
  {
    id: 'third-party',
    heading: 'Open-source attribution',
    body: (
      <p>
        <Wordmark /> builds on the work of others. Notable upstream projects (DLNA libraries,
        VLC, Android system libraries, etc.) are listed with their licenses in the
        repository&apos;s third-party notices. Use of those components is governed by their
        respective licenses in addition to these terms.
      </p>
    ),
  },
  {
    id: 'changes',
    heading: 'Changes to the product and these terms',
    body: (
      <p>
        Open beta means things shift. We may change features, defaults, or these terms.
        Material changes get a version bump and a note on the GitHub release. Continuing to use
        a new version after such a change means you accept the new terms. If you don&apos;t,
        the older APK is still yours to keep using — releases are not revoked from your device.
      </p>
    ),
  },
  {
    id: 'termination',
    heading: 'Termination',
    body: (
      <p>
        You can stop using <Wordmark /> at any time by uninstalling it. We can also stop
        distributing the app — for example, if continuing to do so isn&apos;t safe or legal —
        but doing so doesn&apos;t disable copies already installed on your device.
      </p>
    ),
  },
  {
    id: 'governing-law',
    heading: 'Governing law',
    body: (
      <p>
        These terms are governed by the laws of the jurisdiction in which the <Wordmark />{' '}
        project is maintained, without regard to conflict-of-law principles. If any clause is
        found unenforceable, the rest remain in effect. Nothing here limits rights you have
        under mandatory consumer-protection law in your country.
      </p>
    ),
  },
  {
    id: 'contact',
    heading: 'Contact',
    body: (
      <p>
        Issues, bug reports, license questions, or anything else — open an issue at{' '}
        <Link href="https://github.com/fuck-eer/watch-witch-releases/issues">
          github.com/fuck-eer/watch-witch-releases/issues
        </Link>{' '}
        or write to <a href="mailto:hello@watch-witch.app">hello@watch-witch.app</a>.
      </p>
    ),
  },
]

/**
 * Terms of Service for the watch witch landing page. Renders inside the
 * `/terms` route, below the four at-a-glance terms tiles.
 */
export function TermsDoc() {
  return (
    <PolicyDoc
      eyebrow="Terms of Service"
      title={
        <>
          The whole agreement — <em className="text-primary-soft">no fine print</em>.
        </>
      }
      effectiveDate="May 4, 2026"
      version="v0.1.0 — Open Beta"
      intro={
        <>
          <p>
            These terms govern your use of <Wordmark /> — the Android app and any companion
            sites or releases — while it&apos;s in open beta. They&apos;re written in plain
            English on purpose. If you find a clause that&apos;s hard to follow, that&apos;s a
            bug; tell us and we&apos;ll fix the wording.
          </p>
          <p>
            <strong>Short version:</strong> use it, share videos on your own LAN, don&apos;t
            pirate, don&apos;t expose it to the public internet, don&apos;t expect warranties,
            and check back for updates as we leave beta.
          </p>
        </>
      }
      sections={SECTIONS}
      contactEmail="hello@watch-witch.app"
    />
  )
}
