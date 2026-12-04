import type { MetadataRoute } from 'next'

import { siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url

  const staticPages = [
    '',
    '/about',
    '/services',
    '/products',
    '/training',
    '/contact',
  ]

  const dated = new Date()

  const staticEntries = staticPages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: dated,
    changeFrequency: 'monthly' as const,
    priority: page === '' ? 1 : 0.85,
  }))

  return staticEntries
}
