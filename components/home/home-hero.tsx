'use client'

import { motion } from 'framer-motion'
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

        {/* Floating mock cluster */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:justify-self-end">
          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="animate-float relative z-10 overflow-hidden rounded-3xl border border-[var(--glass-border)] bg-[var(--glass)] p-6 shadow-2xl backdrop-blur-xl dark:bg-card/65"
          >
            <div className="flex items-center gap-3 border-b border-border/70 pb-4">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span className="size-2.5 rounded-full bg-muted-foreground/25" />
                <span className="size-2.5 rounded-full bg-muted-foreground/35" />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">release-checklist.yml</span>
            </div>
            <pre className="mt-5 overflow-x-auto rounded-2xl bg-muted/35 p-4 font-mono text-[11px] leading-relaxed text-foreground/90 dark:bg-background/35">
              <code>
                {`✓ tests passing\n✓ data backed up\n✓ works on slow networks\n✓ rollback ready`}
              </code>
            </pre>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border/60 bg-background/45 p-3 dark:bg-muted/25">
                <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Before launch</div>
                <div className="mt-2 font-display text-2xl font-bold text-secondary">Tested</div>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/45 p-3 dark:bg-muted/25">
                <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">After launch</div>
                <div className="mt-2 font-display text-2xl font-bold text-primary">Supported</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
