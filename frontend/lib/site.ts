const DEFAULT_SITE_URL = 'https://superhotfab.com'

/**
 * Absolute site origin used for sitemap, robots, metadataBase, and canonicals.
 * Prefers NEXT_PUBLIC_BASE_URL; always returns a scheme-qualified origin.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_BASE_URL?.trim() || DEFAULT_SITE_URL

  try {
    const withScheme =
      raw.startsWith('http://') || raw.startsWith('https://')
        ? raw
        : `https://${raw.replace(/^\/\//, '')}`
    const url = new URL(withScheme)
    const isLocal =
      url.hostname === 'localhost' ||
      url.hostname === '127.0.0.1' ||
      url.hostname.endsWith('.local')

    if (!isLocal && url.protocol === 'http:') {
      url.protocol = 'https:'
    }

    return url.origin
  } catch {
    return DEFAULT_SITE_URL
  }
}
