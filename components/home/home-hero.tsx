'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Cpu, Layers } from 'lucide-react'

import { cn } from '@/lib/utils'

const cohortBarHeights = ['h-[40%]', 'h-[65%]', 'h-[80%]', 'h-full'] as const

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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-muted/40 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground"
          >
            <span className="size-2 rounded-full bg-secondary shadow-[0_0_12px_oklch(0.55_0.12_195_/_0.8)] dark:shadow-[0_0_12px_oklch(0.65_0.11_185_/_0.6)]" />
            Ghana · Innovation lab · Global teams
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display mt-8 max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-[3.65rem]"
          >
            Engineering digital products{' '}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              built to last
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            GravidaLabs builds future-ready platforms and grows the engineers who operate them—from Accra to London and beyond
            finance teams—with discipline, humane interfaces, and systems that tolerate real-world networks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Book a discovery call
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-border/90 bg-[var(--glass)] px-7 py-3.5 text-sm font-semibold backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-muted/50"
            >
              Explore products
            </Link>
          </motion.div>

          <dl className="mt-14 grid gap-6 sm:grid-cols-2">
            <div className="flex gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                <Cpu className="size-5" aria-hidden />
              </div>
              <div>
                <dt className="sr-only">Core practice</dt>
                <dd className="font-display font-semibold text-foreground">Custom software · Cloud · AI</dd>
                <dd className="mt-1 text-sm text-muted-foreground">Composable services and honest delivery estimates.</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Layers className="size-5" aria-hidden />
              </div>
              <div>
                <dt className="sr-only">Academy</dt>
                <dd className="font-display font-semibold text-foreground">Training that mirrors production</dd>
                <dd className="mt-1 text-sm text-muted-foreground">Project repos, mentorship, rigorous code review culture.</dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Floating mock cluster */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:justify-self-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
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
              <span className="font-mono text-[11px] text-muted-foreground">deploy-pipeline.yml · production</span>
            </div>
            <pre className="mt-5 overflow-x-auto rounded-2xl bg-muted/35 p-4 font-mono text-[11px] leading-relaxed text-foreground/90 dark:bg-background/35">
              <code>
                {`regions: ["lag","lon","fra"]\nedge_cache: websocket_ready\ncanary: cohort_clinics_v3\n✓ tests  ·  ✓ migrations  ·  ✓ rollback`}
              </code>
            </pre>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border/60 bg-background/45 p-3 dark:bg-muted/25">
                <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Latency p95</div>
                <div className="mt-2 font-display text-2xl font-bold text-secondary">412ms</div>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/45 p-3 dark:bg-muted/25">
                <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Uptime rolling</div>
                <div className="mt-2 font-display text-2xl font-bold text-primary">99.96%</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            aria-hidden
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="animate-float-delayed absolute -left-10 top-44 z-20 hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-5 py-4 shadow-xl backdrop-blur-md lg:block xl:-left-20"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary/15 font-mono text-xs font-bold text-primary">
                UX
              </div>
              <div>
                <div className="text-xs font-medium text-muted-foreground">Human-centered handoff</div>
                <div className="text-sm font-semibold text-foreground">Design specs → typed APIs</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            aria-hidden
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            className="animate-float absolute -bottom-12 -right-4 z-20 hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-5 py-4 shadow-xl backdrop-blur-md md:block xl:-bottom-14"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Cohort sprint</div>
            <div className="mt-3 flex gap-1">
              {cohortBarHeights.map((heightClass, i) => (
                <div key={i} className="flex h-12 w-4 items-end rounded-sm bg-muted/70">
                  <div className={cn('w-full rounded-sm bg-accent', heightClass)} />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
