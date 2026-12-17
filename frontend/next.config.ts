import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  env: {
    // Matches the behavior of `sanity dev` which sets styled-components to use the fastest way of inserting CSS rules in both dev and production. It's default behavior is to disable it in dev mode.
    SC_DISABLE_SPEEDY: 'false',
  },
  // Serve images as-is so Vercel Image Optimization transformations are not
  // consumed. Sanity CDN images are resized/formatted via urlForImage params;
  // static assets in public/ are pre-optimized (WebP).
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{type: 'host', value: 'www.superhotfab.com'}],
        destination: 'https://superhotfab.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
