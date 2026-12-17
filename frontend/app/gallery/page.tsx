import {sanityFetch} from '@/sanity/lib/live'
import {CanvasMosaic} from '@/app/components/CanvasMosaic'
import {pageMetadata} from '@/lib/seo'

const GALLERIES_QUERY = `*[_type == "gallery" && slug.current == "fabrication-portfolio"][0] {
  _id,
  title,
  slug,
  description,
  publishedAt,
  media[] {
    _key,
    name,
    mediaType,
    project->{ _id, name, slug },
    image {
      asset->{ _id, _ref, url, metadata{ dimensions } },
      alt,
      hotspot,
      crop
    },
    video { asset-> },
    videoThumbnail {
      asset->{ _id, _ref, metadata{ dimensions } },
      hotspot,
      crop
    },
    description
  }
}`

export const metadata = pageMetadata({
  title: 'Gallery',
  description:
    'Browse the Superhot Fabrication gallery — custom metal railings, window bars, privacy screens, steel furniture, and architectural metalwork fabricated in San Francisco.',
  path: '/gallery',
})

export default async function GalleryListPage() {
  const {data: gallery} = await sanityFetch({query: GALLERIES_QUERY})

  if (!gallery || !(gallery as any).media?.length) {
    return (
      <div className="px-6 py-24">
        <h1 className="text-4xl font-bold mb-4">Gallery</h1>
        <p className="text-zinc-400">No galleries yet.</p>
      </div>
    )
  }

  const g = gallery as any

  return (
    <div className="bg-black h-screen overflow-hidden">
      {/* pt-16 offsets the fixed nav (~64px) so canvas sits below it */}
      <div className="pt-16 h-full">
        <CanvasMosaic
          items={g.media}
          title={g.title}
          description={g.description}
          columns={3}
          colWidth={400}
          gap={10}
        />
      </div>
    </div>
  )
}
