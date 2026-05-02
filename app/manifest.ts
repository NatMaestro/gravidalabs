import type { MetadataRoute } from 'next'

import { siteConfig } from '@/lib/site-config'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'GravidaLabs',
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#fafaf8',
    theme_color: '#12101c',
    icons: [{ src: '/icon.svg', type: 'image/svg+xml', purpose: 'any' }],
    categories: ['business', 'education', 'developer tools'],
    lang: 'en',
    orientation: 'portrait-primary',
  }
}
