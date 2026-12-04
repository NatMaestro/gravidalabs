'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'

import { whatsappUrl } from '@/lib/site-config'

export function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pb-36">
      {/* ambient */}
      <div className="pointer-events-none absolute -left-[20%] top-10 h-[480px] w-[480px] rounded-full bg-primary/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-[10%] bottom-0 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[110px]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:64px_64px] opacity-25 dark:opacity-[0.12]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.05fr_minmax(0,0.95fr)] lg:items-center lg:gap-12">
        <div>
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-muted/40 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground"
          >
            <span className="size-2 rounded-full bg-secondary shadow-[0_0_12px_oklch(0.55_0.12_195_/_0.8)] dark:shadow-[0_0_12px_oklch(0.65_0.11_185_/_0.6)]" />
            Accra, Ghana · Working worldwide
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display mt-8 max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-[3.65rem]"
          >
            Software that makes your business{' '}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              easier to run
            </span>
          </motion.h1>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            We build business systems, websites and apps, and create training for institutions. You work directly with the person
            building it.
          </motion.p>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact?topic=business"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Tell us about your project
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border/90 bg-[var(--glass)] px-7 py-3.5 text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-muted/50"
              >
                <MessageCircle className="size-4" aria-hidden />
                Chat on WhatsApp
              </a>
            ) : null}
          </motion.div>
        </div>

        <Link href="/work/flocktend" className="group block">
          <Image
            src="/work/flocktend-home.webp"
            alt="Flocktend, a church management system we built, showing members and giving for an example church"
            width={1440}
            height={900}
            priority
            className="w-full rounded-2xl border border-border/70 shadow-2xl"
          />
          <span className="mt-4 block text-sm text-muted-foreground group-hover:text-foreground">
            Flocktend, a church management system we built. See how it works
          </span>
        </Link>
      </div>
    </section>
  )
}
