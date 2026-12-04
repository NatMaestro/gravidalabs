import type { MetadataRoute } from 'next'

import { siteConfig } from '@/lib/site-config'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'GravidaLabs',
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [{ src: '/icon.png', type: 'image/png', sizes: '192x192' }],
    categories: ['business', 'education', 'developer tools'],
    lang: 'en',
    orientation: 'portrait-primary',
  }
}
