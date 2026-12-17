import './globals.css'

import {GoogleAnalytics} from '@next/third-parties/google'
import {SpeedInsights} from '@vercel/speed-insights/next'
import type {Metadata} from 'next'
import {draftMode} from 'next/headers'
import {toPlainText} from 'next-sanity'
import {VisualEditing} from 'next-sanity/visual-editing'
import {Toaster} from 'sonner'

import DraftModeToast from '@/app/components/DraftModeToast'
import MusicPlayer from '@/app/components/MusicPlayer'
import Navbar from '@/app/components/Navbar'
import MobileNavbar from '@/app/components/MobileNavbar'
import {CartProvider} from '@/app/context/CartContext'
import * as demo from '@/sanity/lib/demo'
import {sanityFetch, SanityLive} from '@/sanity/lib/live'
import {settingsQuery, musicPlaylistQuery} from '@/sanity/lib/queries'
import {resolveOpenGraphImage} from '@/sanity/lib/utils'
import {handleError} from '@/app/client-utils'
import {getSiteUrl} from '@/lib/site'
import {DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME} from '@/lib/seo'

/**
 * Generate metadata for the page.
 * Learn more: https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function
 */
export async function generateMetadata(): Promise<Metadata> {
  const {data: settings} = await sanityFetch({
    query: settingsQuery,
    // Metadata should never contain stega
    stega: false,
  })
  const title = settings?.title || demo.title || SITE_NAME
  const descriptionBlocks = settings?.description || demo.description
  const description = toPlainText(descriptionBlocks) || DEFAULT_DESCRIPTION

  const sanityOgImage = resolveOpenGraphImage(settings?.ogImage)
  // Prefer the configured public site URL so absolute canonicals/OG URLs always
  // include a scheme. Fall back to Sanity ogImage.metadataBase when present.
  let metadataBase = new URL(getSiteUrl())
  try {
    if (settings?.ogImage?.metadataBase) {
      metadataBase = new URL(settings.ogImage.metadataBase)
      if (metadataBase.protocol === 'http:' && metadataBase.hostname !== 'localhost') {
        metadataBase.protocol = 'https:'
      }
    }
  } catch {
    // keep getSiteUrl() default
  }

  const siteUrl = getSiteUrl()

  return {
    metadataBase,
    title: {
      template: `%s | ${title}`,
      default: DEFAULT_TITLE,
    },
    description,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteUrl,
      siteName: SITE_NAME,
      title: DEFAULT_TITLE,
      description,
      ...(sanityOgImage ? {images: [sanityOgImage]} : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: DEFAULT_TITLE,
      description,
      ...(sanityOgImage ? {images: [sanityOgImage.url]} : {}),
    },
  }
}

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const {isEnabled: isDraftMode} = await draftMode()
  const {data: playlist} = await sanityFetch({query: musicPlaylistQuery, stega: false})
  const gaId = process.env.NEXT_PUBLIC_GA_ID || 'G-1EL8JV0XZG'

  const musicTracks: import('@/app/components/MusicPlayer').MusicTrack[] =
    (playlist?.tracks ?? []).flatMap((t) =>
      t?.url ? [{_key: t._key, title: t.title ?? null, url: t.url}] : [],
    )

  return (
    <html lang="en">
      <body className="antialiased">
        {/* Sits behind every page; only peeks out where a page doesn't cover the body. */}
        <p
          aria-hidden
          className="pointer-events-none fixed inset-x-0 bottom-3 -z-10 select-none text-center text-[9px] uppercase tracking-[0.3em] text-white/25"
        >
          you found the back of the shop. safety glasses on.
        </p>
        {/* The <Toaster> component is responsible for rendering toast notifications used in /app/client-utils.ts and /app/components/DraftModeToast.tsx */}
        <Toaster />
        {isDraftMode && (
          <>
            <DraftModeToast />
            <VisualEditing />
          </>
        )}
        {/* The <SanityLive> component is responsible for making all sanityFetch calls in your application live, so should always be rendered. */}
        <SanityLive onError={handleError} />
        <CartProvider>
          {/* Responsive Navbar */}
          <div className="hidden md:block">
            <Navbar />
          </div>
          <div className="block md:hidden">
            <MobileNavbar />
          </div>
          {children}
        </CartProvider>
        <MusicPlayer tracks={musicTracks} />
        <SpeedInsights />
        {process.env.NODE_ENV === 'production' && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  )
}
