/**
 * LocalBusiness JSON-LD using only facts present in site content
 * (contact page + ContactSection).
 */
export default function LocalBusinessJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Superhot Fabrication',
    url: 'https://superhotfab.com',
    email: 'help@superhotfab.com',
    telephone: '(415) 635-7014',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '907 Minna St.',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94103',
    },
    sameAs: ['https://instagram.com/superhotfab'],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
    />
  )
}
