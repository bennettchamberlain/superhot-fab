import type {Metadata} from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <main className="min-h-screen w-full bg-black flex items-center justify-center px-6 pt-24">
      <div className="text-center max-w-lg">
        <h1 className="text-6xl font-black text-[#FFB81C] mb-4">404</h1>
        <h2 className="text-2xl font-bold text-white mb-4">Page Not Found</h2>
        <p className="text-white/60 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block bg-[#FFD000] hover:bg-[#FFE033] text-black font-black uppercase tracking-widest text-sm px-6 py-3 transition"
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}
