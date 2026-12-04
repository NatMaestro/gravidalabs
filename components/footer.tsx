'use client'

import Link from 'next/link'
import { Linkedin, Mail, MapPin, MessageCircle, Twitter } from 'lucide-react'

import { BrandWordmark } from '@/components/brand-wordmark'
import { services } from '@/lib/services-data'
import { siteConfig, whatsappUrl } from '@/lib/site-config'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/80 bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl w-fit">
              <BrandWordmark size="footer" />
              <span className="sr-only">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{siteConfig.tagline}</p>
            <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              {siteConfig.location}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Services</h3>
              <ul className="mt-4 space-y-3">
                {services.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/services#${item.slug}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Company</h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link href="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Products
                  </Link>
                </li>
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Email us
                  </a>
                </li>
                {siteConfig.phones.map((phone) => (
                  <li key={phone.tel}>
                    <a href={`tel:${phone.tel}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {phone.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1 lg:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Connect</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email"
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-border/80 bg-background/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Mail className="size-4" />
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-border/80 bg-background/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Linkedin className="size-4" />
                </a>
                <a
                  href={siteConfig.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-border/80 bg-background/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Twitter className="size-4" />
                </a>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="inline-flex size-10 items-center justify-center rounded-xl border border-border/80 bg-background/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <MessageCircle className="size-4" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
          <p className="text-center text-xs text-muted-foreground sm:text-left">
            © {year} {siteConfig.name}.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/80">
            Built in Accra, Ghana
          </p>
        </div>
      </div>
    </footer>
  )
}
