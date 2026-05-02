import type { MetadataRoute } from 'next'

import { blogPosts } from '@/lib/blog-data'
import { siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url

  const staticPages = [
    '',
    '/about',
    '/services',
    '/products',
    '/training',
    '/sap',
    '/blog',
    '/contact',
  ]

  const dated = new Date()

  const staticEntries = staticPages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: dated,
    changeFrequency:
      page === '/blog'
        ? ('weekly' as const)
        : page === ''
          ? ('monthly' as const)
          : ('monthly' as const),
    priority: page === '' ? 1 : 0.85,
  }))

  const blogEntries = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.id}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticEntries, ...blogEntries]
}
