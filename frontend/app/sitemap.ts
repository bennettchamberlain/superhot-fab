import {MetadataRoute} from 'next'
import {sanityFetch} from '@/sanity/lib/live'
import {sitemapData} from '@/sanity/lib/queries'
import {getSiteUrl} from '@/lib/site'

/**
 * This file creates a sitemap (sitemap.xml) for the application. Learn more about sitemaps in Next.js here: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 * Be sure to update the `changeFrequency` and `priority` values to match your application's content.
 */

const STATIC_ROUTES: MetadataRoute.Sitemap = [
  {url: '/', priority: 1, changeFrequency: 'monthly'},
  {url: '/contact', priority: 0.8, changeFrequency: 'monthly'},
  {url: '/gallery', priority: 0.8, changeFrequency: 'monthly'},
  {url: '/process', priority: 0.7, changeFrequency: 'monthly'},
  {url: '/shop', priority: 0.8, changeFrequency: 'weekly'},
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const allPostsAndPages = await sanityFetch({
    query: sitemapData,
  })
  const baseUrl = getSiteUrl()
  const sitemap: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    ...route,
    url: `${baseUrl}${route.url === '/' ? '' : route.url}`,
    // Omit lastModified for static routes — Google treats lastmod as a
    // meaningful content-change signal, not deploy/request time.
  }))

  if (allPostsAndPages != null && allPostsAndPages.data.length != 0) {
    let priority: number
    let changeFrequency:
      | 'monthly'
      | 'always'
      | 'hourly'
      | 'daily'
      | 'weekly'
      | 'yearly'
      | 'never'
      | undefined
    let url: string

    for (const p of allPostsAndPages.data) {
      switch (p._type) {
        case 'post':
          priority = 0.5
          changeFrequency = 'never'
          url = `${baseUrl}/posts/${p.slug}`
          break
        case 'product':
          priority = 0.8
          changeFrequency = 'weekly'
          url = `${baseUrl}/shop/${p.slug}`
          break
        case 'gallery':
          priority = 0.7
          changeFrequency = 'monthly'
          url = `${baseUrl}/gallery/${p.slug}`
          break
        default:
          continue
      }
      sitemap.push({
        lastModified: p._updatedAt || undefined,
        priority,
        changeFrequency,
        url,
      })
    }
  }

  return sitemap
}
