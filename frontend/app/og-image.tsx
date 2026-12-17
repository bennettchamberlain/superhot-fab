import {ImageResponse} from 'next/og'
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'

export const alt =
  'Superhot Fabrication — Custom Metal Fabrication Shop · San Francisco — We Construct Your Concepts'
export const size = {width: 1200, height: 630}
export const contentType = 'image/png'

/**
 * Shared branded OG/Twitter image (black / yellow / orange industrial look).
 */
export async function generateOgImage() {
  const fontData = await readFile(
    join(process.cwd(), 'public/assets/fonts/Helvetica LT Bold.ttf'),
  )

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(145deg, #0a0a0a 0%, #1a0a08 45%, #0a0a0a 100%)',
          color: '#ffffff',
          fontFamily: 'HelveticaLT',
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              width: 72,
              height: 8,
              background: 'linear-gradient(90deg, #FFB81C 0%, #FA4616 100%)',
            }}
          />
          <div
            style={{
              display: 'flex',
              fontSize: 22,
              letterSpacing: 6,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.45)',
            }}
          >
            San Francisco
          </div>
        </div>

        {/* Brand + tagline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#FFB81C',
            }}
          >
            <span>Superhot</span>
            <span>Fabrication</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 28,
              letterSpacing: 1,
              color: 'rgba(255,255,255,0.78)',
            }}
          >
            Custom Metal Fabrication Shop · San Francisco
          </div>
        </div>

        {/* Bottom tagline */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: 28,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.55)',
            }}
          >
            We Construct Your Concepts
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 22,
              color: '#FFD000',
              letterSpacing: 1,
            }}
          >
            superhotfab.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'HelveticaLT',
          data: fontData,
          style: 'normal',
          weight: 700,
        },
      ],
    },
  )
}
