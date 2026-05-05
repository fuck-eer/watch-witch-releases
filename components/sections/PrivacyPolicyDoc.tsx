import Link from 'next/link'

import { Wordmark } from '@/components/animation/Wordmark'
import { PolicyDoc, type PolicySection } from '@/components/sections/PolicyDoc'

const SECTIONS: PolicySection[] = [
  {
    id: 'no-collect',
    heading: "Information we don't collect",
    body: (
      <>
        <p>
          We don&apos;t collect any of these because we don&apos;t run the servers that would
          receive them. There is no <Wordmark /> backend.
        </p>
        <ul>
          <li>Personal information (name, email address, phone number).</li>
          <li>Account credentials — there are no accounts.</li>
          <li>
            Usage analytics or telemetry — no SDKs, no event pipeline, no &ldquo;phone-home&rdquo;
            on launch or use.
          </li>
          <li>Crash reports routed to a third party.</li>
          <li>Advertising identifiers, device fingerprints, or behavioural data.</li>
          <li>
            The content of the videos you stream — they travel directly from your phone to your
            TV over your local network.
          </li>
        </ul>
        <p>
          The only network destinations the app talks to are on your own LAN. It does not contact
          a remote server we control during normal operation.
        </p>
      </>
    ),
  },
  {
    id: 'on-device',
    heading: 'Information that stays on your device',
    body: (
      <>
        <p>Some data is stored on the phone itself and never leaves it:</p>
        <ul>
          <li>The list of files you&apos;ve recently shared, so the UI can re-offer them.</li>
          <li>
            Your DLNA-friendly device name, defaulted from the phone&apos;s hostname so clients
            on the LAN can recognise it.
          </li>
          <li>App preferences (which subtitle track you last picked, layout state, etc.).</li>
        </ul>
        <p>
          This data lives in the app&apos;s private Android storage. Uninstalling the app removes
          it. Clearing the app&apos;s data from system settings removes it. We have no way of
          accessing it.
        </p>
      </>
    ),
  },
  {
    id: 'on-network',
    heading: 'Information that touches the network',
    body: (
      <>
        <p>While a share is active:</p>
        <ul>
          <li>
            The phone broadcasts an SSDP advertisement to the link-local multicast group{' '}
            <code>239.255.255.250</code> so DLNA clients on the same Wi-Fi can discover it.
          </li>
          <li>
            DLNA clients on the same LAN can request the share&apos;s metadata as DIDL-Lite XML
            over HTTP.
          </li>
          <li>
            The TV (or other client you select) reads the file&apos;s bytes via HTTP byte-range
            requests over the LAN.
          </li>
        </ul>
        <p>
          None of this leaves your local network. SSDP is link-local and does not traverse a
          router. The HTTP server only listens on the phone&apos;s Wi-Fi interface. There is no
          NAT-traversal, STUN, TURN, relay server, or remote bridge.
        </p>
      </>
    ),
  },
  {
    id: 'permissions',
    heading: 'Permissions we request, and why',
    body: (
      <>
        <p>
          Android requires explicit grants for the system surfaces we touch. Each one is
          requested for a single, narrow reason:
        </p>
        <ul>
          <li>
            <strong>READ_MEDIA_VIDEO</strong> (or its predecessor on older Android) — so you can
            pick the file you want to share. We read only the file you select; we don&apos;t
            enumerate your library in the background.
          </li>
          <li>
            <strong>INTERNET</strong> + <strong>ACCESS_WIFI_STATE</strong> — so the in-app HTTP
            server can bind to your Wi-Fi interface and SSDP can multicast.
          </li>
          <li>
            <strong>FOREGROUND_SERVICE_MEDIA_PLAYBACK</strong> — so the share keeps running when
            you lock the phone or switch apps.
          </li>
          <li>
            <strong>POST_NOTIFICATIONS</strong> (Android 13+) — to show the persistent
            &ldquo;sharing now&rdquo; notification, which doubles as the kill-switch.
          </li>
        </ul>
        <p>
          We do not request location, contacts, microphone, camera, calendars, or any background
          sync permissions.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    heading: "Children's privacy",
    body: (
      <p>
        <Wordmark /> isn&apos;t directed at children under 13, and we don&apos;t knowingly
        collect data about them — because we don&apos;t collect data about anyone. The app
        behaves identically regardless of who is holding the phone.
      </p>
    ),
  },
  {
    id: 'open-source',
    heading: 'Open source and third parties',
    body: (
      <>
        <p>
          <Wordmark /> is open source. The full source is on{' '}
          <Link href="https://github.com/fuck-eer/watch-witch-releases">GitHub</Link>, so you can audit
          exactly which network calls the app makes and which permissions it touches.
        </p>
        <p>
          We don&apos;t bundle third-party analytics, crash-reporting, or advertising SDKs. The
          app links against system Android libraries and a small set of upstream open-source
          components, all listed alongside their licenses in the repository.
        </p>
      </>
    ),
  },
  {
    id: 'updates',
    heading: 'Updates to this policy',
    body: (
      <p>
        Because we&apos;re in open beta, this document will evolve. When something material
        changes — a new permission, a new network endpoint, a behavioural shift — we bump the
        effective date at the top, call out what changed in the GitHub release notes, and keep
        the full revision history of this page in the repository alongside the code.
      </p>
    ),
  },
  {
    id: 'contact',
    heading: 'Contact',
    body: (
      <p>
        If something here is unclear, or if you spot a discrepancy between what this document
        says and what the app actually does, file an issue at{' '}
        <Link href="https://github.com/fuck-eer/watch-witch-releases/issues">
          github.com/fuck-eer/watch-witch-releases/issues
        </Link>{' '}
        or write to <a href="mailto:hello@watch-witch.app">hello@watch-witch.app</a>. The app
        not matching its policy is, to us, a bug.
      </p>
    ),
  },
]

/**
 * Privacy policy for the watch witch landing page. Renders inside the
 * `/privacy` route, below the four at-a-glance privacy tiles.
 *
 * Content is held in this file (rather than markdown) so we can use the
 * `<Wordmark />` component, internal `<Link>`s, and inline `<code>`
 * spans without a markdown processor in the chain.
 */
export function PrivacyPolicyDoc() {
  return (
    <PolicyDoc
      eyebrow="Privacy Policy"
      title={
        <>
          The full version, in <em className="text-primary-soft">plain English</em>.
        </>
      }
      effectiveDate="May 4, 2026"
      version="v0.1.0 — Open Beta"
      intro={
        <>
          <p>
            <Wordmark /> is a phone-to-TV streaming app that runs entirely on your local
            network. There is no cloud, no account system, and no third party in the middle of
            the bytes. This document describes — in concrete terms — what that means for your
            data.
          </p>
          <p>
            Where the four tiles above give you the headline, this is the long form: which bits
            stay on your phone, which bits cross the LAN, and which bits never exist at all.
          </p>
        </>
      }
      sections={SECTIONS}
      contactEmail="hello@watch-witch.app"
    />
  )
}
