import type { MetadataRoute } from 'next'

import { siteConfig } from '@/lib/site-config'
import { workProjects } from '@/lib/work-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url

  const staticPages = [
    '',
    '/about',
    '/services',
    '/work',
    ...workProjects.map((project) => `/work/${project.slug}`),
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
