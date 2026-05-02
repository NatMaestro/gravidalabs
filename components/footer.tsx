'use client'

import Link from 'next/link'
import { Github, Linkedin, Mail, MapPin, Twitter } from 'lucide-react'

import { BrandWordmark } from '@/components/brand-wordmark'
import { siteConfig } from '@/lib/site-config'

const ecosystems = [
  { href: '/products', label: 'Product portfolio' },
  { href: '/training', label: 'Engineering academy' },
  { href: '/sap', label: 'SAP practice' },
  { href: '/blog', label: 'Insights & research' },
]

const services = [
  { href: '/services', label: 'Custom software & platforms' },
  { href: '/services#enterprise', label: 'Enterprise integrations' },
  { href: '/services#cloud', label: 'Cloud & APIs' },
  { href: '/services#ai', label: 'AI-enabled systems' },
]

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

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Ecosystem</h3>
              <ul className="mt-4 space-y-3">
                {ecosystems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Engineering</h3>
              <ul className="mt-4 space-y-3">
                {services.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {item.label}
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
                    Our story
                  </Link>
                </li>
                <li>
                  <Link href="/about#team" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Leadership & team
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    Contact & partnerships
                  </Link>
                </li>
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {siteConfig.email}
                  </a>
                </li>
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
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-border/80 bg-background/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Github className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
          <p className="text-center text-xs text-muted-foreground sm:text-left">
            © {year} {siteConfig.name}. Engineering discipline, humane products, enduring systems.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/80">
            Ghanaian-built · Globally deployed
          </p>
        </div>
      </div>
    </footer>
  )
}
