/** Site-wide copy and URLs for consistency across pages. */

export const siteConfig = {
  name: 'GravidaLabs',
  tagline: 'Software laboratory · Product studio · Training ecosystem',
  description:
    'GravidaLabs is a Ghana-based software innovation lab—in Accra—with teams delivering custom enterprise systems, AI-enabled products, SAP consulting, cloud backends, and engineering education across Africa and worldwide.',
  url: process.env.NEXT_PUBLIC_URL || 'https://gravidalabs.com',
  email: 'gravidalabsgh@gmail.com',
  phone: '+233 (0) 30 XXX XXX',
  location: 'Accra, Ghana · Remote · Global delivery',
  social: {
    linkedin: 'https://linkedin.com/company/gravidalabs',
    twitter: 'https://twitter.com/gravidalabs',
    github: 'https://github.com/gravidalabs',
  },
  keywords: [
    'Ghana software company',
    'software development company Ghana',
    'Accra software engineering',
    'African software engineering',
    'custom software development',
    'enterprise software solutions',
    'SAP consulting services',
    'software engineering training',
    'cloud application development',
    'digital transformation',
    'educational technology',
    'scalable backend systems',
  ],
} as const
