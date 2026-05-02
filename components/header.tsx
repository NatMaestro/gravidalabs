'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

import { BrandWordmark } from '@/components/brand-wordmark'
import { ThemeToggle } from '@/components/theme-toggle'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/training', label: 'Training' },
  { href: '/sap', label: 'SAP' },
  { href: '/blog', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
] as const

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/55 backdrop-blur-xl supports-[backdrop-filter]:backdrop-blur-2xl dark:bg-background/40">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-3.5 lg:px-8 lg:py-4"
      >
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <BrandWordmark priority />
          <span className="flex flex-col gap-0.5">
            <span className="sr-only">{siteConfig.name}</span>
            <span className="hidden font-mono text-[10px] uppercase leading-tight tracking-[0.22em] text-muted-foreground sm:block">
              Lab · Products · Academy
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex lg:gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/contact"
            className="hidden rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground shadow-sm transition-opacity hover:opacity-90 md:inline-flex"
          >
            Start a project
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="rounded-lg p-2 text-foreground lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          'overflow-hidden border-t border-border/60 bg-card/95 backdrop-blur-xl transition-[max-height] duration-300 lg:hidden',
          mobileMenuOpen ? 'max-h-[70vh]' : 'max-h-0 border-t-0',
        )}
      >
        <div className="space-y-1 px-4 py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 block rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
            onClick={() => setMobileMenuOpen(false)}
          >
            Start a project
          </Link>
        </div>
      </div>
    </header>
  )
}
