import type {Metadata} from 'next'
import {getSiteUrl} from '@/lib/site'

export const SITE_NAME = 'Superhot Fabrication'

export const DEFAULT_TITLE = 'Superhot Fabrication — We Construct Your Concepts'

/** Default site-wide meta description for SF local fabrication SEO. */
export const DEFAULT_DESCRIPTION =
  'San Francisco custom metal fabrication shop specializing in architectural metalwork, welding, railings, window bars, privacy screens, custom steel furniture, 3D scanning, and in-house design-build. We construct your concepts.'

type PageSeoInput = {
  title: string
  description: string
  path: string
  /** Use absolute title (no "| Superhot Fabrication" template). */
  absoluteTitle?: boolean
}

/**
 * Shared page metadata with Open Graph + Twitter large-image cards.
 * Relies on app/opengraph-image.tsx (and twitter-image.tsx) for the image asset.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageSeoInput): Metadata {
  const url = `${getSiteUrl()}${path === '/' ? '' : path}`
  const ogTitle = absoluteTitle
    ? title
    : title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`

  return {
    title: absoluteTitle ? {absolute: title} : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url,
      siteName: SITE_NAME,
      title: ogTitle,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
    },
  }
}
