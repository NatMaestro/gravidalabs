import Link from 'next/link'

import { BrandWordmark } from '@/components/brand-wordmark'
import { siteConfig, whatsappUrl } from '@/lib/site-config'

const pages = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/training', label: 'Training' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Footer() {
  const elsewhere = [
    { href: `mailto:${siteConfig.email}`, label: siteConfig.email },
    ...siteConfig.phones.map((phone) => ({ href: `tel:${phone.tel}`, label: phone.label })),
    ...(whatsappUrl ? [{ href: whatsappUrl, label: 'WhatsApp' }] : []),
    { href: siteConfig.social.linkedin, label: 'LinkedIn' },
  ]

  return (
    <footer className="px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.4fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <BrandWordmark />
          <p className="mt-4 max-w-xs text-muted-foreground">{siteConfig.tagline}</p>
          <p className="mt-4 text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
        <ul className="space-y-2.5">
          {pages.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-primary">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2.5">
          {elsewhere.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="hover:text-primary"
                {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
