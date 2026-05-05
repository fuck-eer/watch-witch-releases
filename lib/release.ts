import { formatBytes } from '@/lib/format'

/**
 * Latest-release metadata used by the landing-page download CTAs.
 *
 * Source of truth: the GitHub Releases API for `OWNER/REPO`. Fetched at render
 * time inside React Server Components and cached via Next.js ISR
 * (`revalidate: REVALIDATE_SECONDS`) so the page stays statically rendered but
 * automatically picks up new releases without a redeploy.
 */
export type LatestRelease = {
  /** Raw tag, e.g. `v0.0.1`. */
  version: string
  /** Display label (same as version today; kept separate for future formatting). */
  versionLabel: string
  /** Direct asset URL the browser hits to download the APK. */
  downloadUrl: string
  /** Asset size in bytes. */
  sizeBytes: number
  /** Human-readable size label, e.g. `79 MB`. */
  sizeLabel: string
  /** True when the GitHub API call failed and we're returning a safe fallback. */
  fallback: boolean
}

const OWNER = 'fuck-eer'
const REPO = 'watch-witch-releases'
const RELEASES_API = `https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`
/** Browser-friendly fallback page if the API or asset isn't available. */
const RELEASES_PAGE_URL = `https://github.com/${OWNER}/${REPO}/releases/latest`
/** ISR window — page rebuilds at most once per hour to pick up new releases. */
const REVALIDATE_SECONDS = 60 * 60

type GithubAsset = {
  name: string
  size: number
  content_type: string
  browser_download_url: string
}

type GithubRelease = {
  tag_name: string
  assets: GithubAsset[]
}

const APK_CONTENT_TYPE = 'application/vnd.android.package-archive'

/** Pick the APK asset from a release. Prefers content_type, falls back to .apk extension. */
function pickApkAsset(assets: GithubAsset[] | undefined): GithubAsset | undefined {
  if (!assets || assets.length === 0) return undefined
  return (
    assets.find((a) => a.content_type === APK_CONTENT_TYPE) ??
    assets.find((a) => a.name.toLowerCase().endsWith('.apk'))
  )
}

function fallbackRelease(): LatestRelease {
  return {
    version: '',
    versionLabel: '',
    downloadUrl: RELEASES_PAGE_URL,
    sizeBytes: 0,
    sizeLabel: '',
    fallback: true,
  }
}

/**
 * Fetch the latest release metadata from GitHub. Returns a fallback object
 * (linking to the public releases page) if anything goes wrong, so the UI
 * never breaks — the worst case is we show "Download APK" without a version
 * or size and route users to the releases listing.
 */
export async function getLatestRelease(): Promise<LatestRelease> {
  try {
    const res = await fetch(RELEASES_API, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      next: { revalidate: REVALIDATE_SECONDS },
    })

    if (!res.ok) return fallbackRelease()

    const data = (await res.json()) as GithubRelease
    const asset = pickApkAsset(data.assets)
    if (!asset || !data.tag_name) return fallbackRelease()

    return {
      version: data.tag_name,
      versionLabel: data.tag_name,
      downloadUrl: asset.browser_download_url,
      sizeBytes: asset.size,
      sizeLabel: formatBytes(asset.size),
      fallback: false,
    }
  } catch {
    return fallbackRelease()
  }
}
