import { siteConfig } from '@/lib/site-config'

const organizationId = `${siteConfig.url}/#organization`

/** Tells search engines the business name, logo and contact details. Visitors never see it. */
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: siteConfig.name,
      alternateName: 'Gravida Labs',
      url: `${siteConfig.url}/`,
      publisher: { '@id': organizationId },
    },
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
      logo: `${siteConfig.url}/icon.png`,
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: siteConfig.phones[0].tel,
      address: { '@type': 'PostalAddress', addressLocality: 'Accra', addressCountry: 'GH' },
      founder: { '@type': 'Person', name: 'Nathaniel Conduah' },
      sameAs: [siteConfig.social.linkedin],
    },
  ],
}

export function BusinessSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
