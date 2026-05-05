/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Vercel-hosted: full Next.js runtime (RSC, edge, ISR available later).
  // Fully static today, but we leave the door open for server features.
  experimental: {
    optimizePackageImports: ['motion', 'lucide-react'],
    // Next 15.5.15 dev-tools "segment explorer" intermittently breaks the
    // React Client Manifest after HMR. Disable until upstream fix lands.
    devtoolSegmentExplorer: false,
  },
}

export default nextConfig
