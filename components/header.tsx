'use client'

import Link from 'next/link'
import { useState } from 'react'

import { BrandWordmark } from '@/components/brand-wordmark'
import { ThemeToggle } from '@/components/theme-toggle'

const navItems = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/training', label: 'Training' },
  { href: '/about', label: 'About' },
] as const

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8 xl:px-0">
        <Link href="/">
          <BrandWordmark />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="font-medium hover:text-primary">
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
          <Link href="/contact" className="-ml-4 rounded-md bg-foreground px-5 py-2.5 font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-1 md:hidden">
        <ThemeToggle />
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 px-2 py-2 font-semibold"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? 'Close' : 'Menu'}
        </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-border px-5 pb-6 md:hidden">
          {[...navItems, { href: '/contact', label: 'Contact' }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block border-b border-border py-4 text-xl font-semibold"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  )
}
