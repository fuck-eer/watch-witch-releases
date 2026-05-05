import type { Metadata, Viewport } from 'next'

import { ScrollRestoration } from '@/components/animation/ScrollRestoration'
import { fraunces, inter, jetbrains } from '@/lib/fonts'

import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://watch-witch.app'),
  title: 'watch witch — Stream phone videos to your TV. A private mini-Netflix.',
  description:
    'Turn your phone into a private DLNA media server — like a mini-Netflix in your pocket. Pick a video, the TV plays it. No cables. No accounts. No cloud. Phone stays usable.',
  openGraph: {
    title: 'watch witch — A private film vault, on your TV.',
    description:
      'Stream videos from your phone to any DLNA-capable TV — like a private mini-Netflix that lives in your pocket. No cables, no accounts, no cloud. The phone is the server.',
    type: 'website',
    images: [
      {
        url: '/logo_512.png',
        width: 512,
        height: 512,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/logo_192.png',
    apple: '/logo_192.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0706',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${jetbrains.variable}`}
    >
      <body>
        <ScrollRestoration />
        {children}
      </body>
    </html>
  )
}
