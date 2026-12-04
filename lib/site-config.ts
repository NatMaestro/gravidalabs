/** Site-wide copy and URLs for consistency across pages. */

export const siteConfig = {
  name: 'GravidaLabs',
  tagline: 'Business systems, websites, apps and training, built in Accra.',
  description:
    'GravidaLabs is a software studio in Accra, Ghana. We build business systems, websites, and web and mobile apps, and create training and learning content for institutions.',
  url: process.env.NEXT_PUBLIC_URL || 'https://gravidalabs.com',
  email: 'gravidalabsgh@gmail.com',
  phones: [
    { label: '+233 54 084 0579', tel: '+233540840579' },
    { label: '+233 20 260 7006', tel: '+233202607006' },
  ],
  /** Digits only with country code, e.g. '233201234567'. Leave empty to hide WhatsApp buttons. */
  whatsapp: '233202607006',
  location: 'Accra, Ghana · Remote worldwide',
  social: {
    linkedin: 'https://linkedin.com/company/gravidalabs',
    twitter: 'https://twitter.com/gravidalabs',
  },
  keywords: [
    'software company in Ghana',
    'software developer in Accra',
    'website design Ghana',
    'business management software Ghana',
    'mobile app development Ghana',
    'booking system Ghana',
    'instructional design Ghana',
    'educational content creation',
    'institutional training Ghana',
  ],
} as const

const whatsappNumber: string = siteConfig.whatsapp

export const whatsappUrl = whatsappNumber
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi GravidaLabs, I'd like to talk about a project.")}`
  : null
