/**
 * Format a byte count as a human-readable label using binary units (MiB-style
 * math) but SI labels ("MB") for marketing readability. Matches what most app
 * stores show.
 *
 * Example: formatBytes(83063584) -> "79 MB"
 */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—'

  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)))
  const value = bytes / Math.pow(1024, i)

  // < 10 of unit -> one decimal (e.g. "1.2 GB"), else round to integer ("79 MB")
  const formatted = value < 10 && i > 0 ? value.toFixed(1) : Math.round(value).toString()

  return `${formatted} ${units[i]}`
}
