import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, BookOpenCheck, ClipboardList, LineChart } from 'lucide-react'

import { FadeInView } from '@/components/fade-in-view'
import { AnimatedMetrics } from '@/components/home/animated-metrics'
import { HomeHero } from '@/components/home/home-hero'
import { ProductPreviewCarousel } from '@/components/home/product-preview-carousel'
import { TechMarquee } from '@/components/home/tech-marquee'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { blogPosts } from '@/lib/blog-data'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: `${siteConfig.name} — Ghanaian software innovation lab`,
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  openGraph: {
    title: `${siteConfig.name} — Ghana · Future-ready platforms & academy`,
    description: siteConfig.description,
    url: siteConfig.url,
  },
}

const servicesPreview = [
  {
    title: 'Software product studios',
    copy: 'From discovery to guarded releases—discovery research, UX engineering, hardened APIs, measurable SLOs.',
    href: '/services#delivery',
    icon: LineChart,
  },
  {
    title: 'Enterprise & SAP modernization',
    copy: 'Event-driven bridges around ERP truths. Less rip-and-replace, more interoperability your teams can defend.',
    href: '/sap',
    icon: ClipboardList,
  },
  {
    title: 'Technical education programs',
    copy: 'Hands-on curricula for backends, frontend architecture, observability literacy, and responsible AI prototyping.',
    href: '/training',
    icon: BookOpenCheck,
  },
]

const industries = [
  { name: 'Fintech / payments rails', hint: 'Resilient reconciliation & audit trails.' },
  { name: 'Health systems & diagnostics', hint: 'Regulated flows with operator clarity.' },
  { name: 'Logistics & field ops', hint: 'Offline-ready mobile companions.' },
  { name: 'Education & NGOs', hint: 'Accessible multilingual experiences.' },
  { name: 'Retail & franchises', hint: 'Inventory truth across storefronts.' },
  { name: 'Public-sector partners', hint: 'Transparent modernization roadmaps.' },
]

const process = [
  { step: '01', title: 'Frame the problem system', detail: 'We map actors, incentives, constraints, failure domains—before choosing the stack.' },
  { step: '02', title: 'Shape the architecture', detail: 'API contracts, tenancy, events, rollout strategy. Documented decisions, not folklore.' },
  { step: '03', title: 'Build with reviewers in the loop', detail: 'Trunk hygiene, previews, QA automation, humane release notes stakeholders can parse.' },
  { step: '04', title: 'Operate & teach', detail: 'Runbooks, metrics, rotations with your squad—plus academy paths for newcomers.' },
]

const testimonials = [
  {
    quote:
      'GravidaLabs did what few vendors dare: questioned our scope until it matched what our nurses actually do. Delivery felt like partnering with peers.',
    who: 'CTO · Regional diagnostics network',
  },
  {
    quote:
      'Their SAP workshops gave our ERP team vocabulary to talk APIs with digital product crews. Weeks of politics collapsed into workable interfaces.',
    who: 'Head of Transformation · FMCG conglomerate',
  },
  {
    quote:
      'Our engineers went from tutorial-mode to shipping internal tools in nine weeks—the academy backlog is intentionally brutal in the kindest sense.',
    who: 'Engineering Lead · African neobank',
  },
]

export default function Home() {
  const insights = [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3)

  return (
    <>
      <Header />
      <main id="main-content">
        <HomeHero />
        <TechMarquee />

        <section className="border-t border-border/60 bg-muted/25 px-4 py-24 sm:px-6 lg:px-8" aria-labelledby="mission-heading">
          <FadeInView>
            <div className="mx-auto max-w-4xl text-center">
              <h2 id="mission-heading" className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
                We ship dependable platforms—and grow the architects who operate them.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
                GravidaLabs is an Accra-rooted Ghanaian laboratory shipping web, mobile, and enterprise systems—with equal rigor in mentorship and delivery.
                If you partner with us, expect sharp questions, humane documentation, and codebases your future hires can navigate.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Read how we organize the lab
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </FadeInView>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="metrics-heading">
          <div className="mx-auto max-w-6xl">
            <FadeInView>
              <h2 id="metrics-heading" className="font-display text-center text-2xl font-bold md:text-3xl">
                Outcomes engineers can cite
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
                Not vanity billboards—these anchors reflect audited releases, integration waves, and live classroom hours alongside clients.
              </p>
            </FadeInView>
            <div className="mt-12">
              <AnimatedMetrics />
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="services-heading">
          <div className="mx-auto max-w-6xl">
            <FadeInView>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 id="services-heading" className="font-display text-3xl font-bold md:text-4xl">
                    Services we stand behind
                  </h2>
                  <p className="mt-3 max-w-xl text-muted-foreground">
                    Custom software engineering, enterprise integration, SAP consulting, scalable cloud backends, AI-assisted tooling, DevOps—all with clear ownership boundaries.
                  </p>
                </div>
                <Link href="/services" className="text-sm font-semibold text-primary hover:underline">
                  Full services detail →
                </Link>
              </div>
            </FadeInView>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {servicesPreview.map(({ title, copy, href, icon: Icon }, i) => (
                <FadeInView key={title} delay={i * 0.08}>
                  <Link href={href} className="group block h-full">
                    <div className="flex h-full flex-col rounded-3xl border border-border/70 bg-card/70 p-7 shadow-sm transition-colors group-hover:border-primary/35 group-hover:bg-card">
                      <div className="flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                        <Icon className="size-5" />
                      </div>
                      <h3 className="font-display mt-6 text-xl font-semibold">{title}</h3>
                      <p className="mt-3 flex-grow text-sm leading-relaxed text-muted-foreground">{copy}</p>
                      <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-90 group-hover:opacity-100">
                        Learn more <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </FadeInView>
              ))}
            </div>
          </div>
        </section>

        <section
          id="products"
          className="border-t border-border/60 bg-gradient-to-b from-background via-muted/20 to-background px-4 py-24 sm:px-6 lg:px-8"
          aria-labelledby="products-heading"
        >
          <div className="mx-auto max-w-6xl">
            <FadeInView>
              <div className="mx-auto max-w-2xl text-center">
                <h2 id="products-heading" className="font-display text-3xl font-bold md:text-4xl">
                  Product ecosystem engineered in-house
                </h2>
                <p className="mt-4 text-muted-foreground md:text-lg">
                  Each lane is nurtured like its own miniature studio—shared platform primitives underneath, differentiated experiences above.
                  Scroll the carousel or jump to dedicated product dossiers when we publish standalone pages.
                </p>
              </div>
            </FadeInView>
            <div className="relative mt-16">
              <ProductPreviewCarousel />
            </div>
            <FadeInView>
              <p className="mt-14 text-center text-sm text-muted-foreground">
                <Link href="/products" className="font-semibold text-foreground underline-offset-4 hover:underline">
                  View ecosystem map & categories →
                </Link>
              </p>
            </FadeInView>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="industries-heading">
          <div className="mx-auto max-w-6xl">
            <FadeInView>
              <h2 id="industries-heading" className="font-display text-3xl font-bold md:text-4xl">
                Where our systems land
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Ghanaian and West African operators first—global interoperability always. We relish contexts where flaky networks and multilingual users are assumptions, not afterthoughts.
              </p>
            </FadeInView>
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((ind, idx) => (
                <FadeInView key={ind.name} delay={idx * 0.06}>
                  <li className="rounded-3xl border border-border/70 bg-muted/40 p-6 transition-colors hover:border-secondary/35 dark:bg-muted/15">
                    <h3 className="font-semibold text-foreground">{ind.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{ind.hint}</p>
                  </li>
                </FadeInView>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border/60 px-4 py-24 sm:px-6 lg:px-8" aria-labelledby="process-heading">
          <div className="mx-auto max-w-5xl">
            <FadeInView>
              <h2 id="process-heading" className="font-display text-center text-3xl font-bold md:text-4xl">
                How we protect engineering quality
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
                A lightweight operating model—not a gant chart religion. Transparency without theater.
              </p>
            </FadeInView>
            <ol className="mt-16 space-y-10">
              {process.map((p, idx) => (
                <FadeInView key={p.step} delay={idx * 0.06}>
                  <li className="flex flex-col gap-4 border-b border-border/60 pb-10 last:border-b-0 sm:flex-row sm:gap-10">
                    <div className="font-display text-sm font-black text-primary">{p.step}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{p.title}</h3>
                      <p className="mt-2 text-muted-foreground">{p.detail}</p>
                    </div>
                  </li>
                </FadeInView>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-secondary/15 px-4 py-20 dark:bg-secondary/10 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 rounded-[2rem] border border-border/70 bg-[var(--glass)] p-8 shadow-xl backdrop-blur-xl md:flex-row md:items-center md:justify-between md:p-12 lg:gap-16">
            <FadeInView>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-secondary-foreground">
                  Gravida Academy
                </p>
                <h2 className="font-display mt-4 text-3xl font-bold md:text-4xl">Train engineers where theory meets outages</h2>
                <p className="mt-4 max-w-xl text-muted-foreground">
                  Frontend, backends, observability cloud systems, SAP enablement workshops, pragmatic AI—we teach with the same toolchain we ship to clients,
                  pacing cohorts thoughtfully for students, career switchers, and institutions.
                </p>
              </div>
            </FadeInView>
            <FadeInView delay={0.1}>
              <Link
                href="/training"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-secondary px-8 py-4 text-center text-sm font-bold text-secondary-foreground shadow-lg transition-opacity hover:opacity-95"
              >
                Browse learning tracks <ArrowUpRight className="size-4" />
              </Link>
            </FadeInView>
          </div>
        </section>

        <section className="px-4 py-24 sm:px-6 lg:px-8" aria-labelledby="testimonials-heading">
          <div className="mx-auto max-w-6xl">
            <FadeInView>
              <h2 id="testimonials-heading" className="font-display text-center text-3xl font-bold md:text-4xl">
                Proof from practitioners
              </h2>
            </FadeInView>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <FadeInView key={t.who} delay={i * 0.08}>
                  <figure className="flex h-full flex-col rounded-3xl border border-border/70 bg-card/80 p-7 shadow-sm">
                    <blockquote className="flex-grow text-sm leading-relaxed text-foreground/90 md:text-base">&ldquo;{t.quote}&rdquo;</blockquote>
                    <figcaption className="mt-6 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.who}</figcaption>
                  </figure>
                </FadeInView>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 px-4 py-24 sm:px-6 lg:px-8" aria-labelledby="insights-heading">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="insights-heading" className="font-display text-3xl font-bold md:text-4xl">
                  Latest insights
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Architecture notebooks, academy notes, SAP integration thoughts—authored by our practitioners.
                </p>
              </div>
              <Link href="/blog" className="text-sm font-semibold text-primary hover:underline">
                Open Insights →
              </Link>
            </div>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {insights.map((post) => (
                <li key={post.id}>
                  <FadeInView>
                    <Link href={`/blog/${post.id}`} className="group flex h-full flex-col rounded-3xl border border-border/70 bg-muted/35 p-6 transition-colors hover:border-accent/35 dark:bg-muted/10">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">{post.category}</span>
                      <h3 className="font-display mt-3 flex-grow text-lg font-semibold group-hover:text-primary">{post.title}</h3>
                      <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{post.excerpt}</p>
                      <span className="mt-6 text-xs text-muted-foreground">
                        {new Date(post.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                    </Link>
                  </FadeInView>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-secondary to-accent p-[1px]">
              <div className="rounded-[2rem] bg-background px-8 py-14 text-center dark:bg-background/95 md:px-16">
                <h2 className="font-display text-3xl font-bold md:text-4xl">Brief us without the fifteen-slide preamble</h2>
                <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                  Share context, timelines, integrations, anxieties. We respond within two business days with an honest suitability read—not a templated procurement deck.
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/contact"
                    className="rounded-full bg-primary px-10 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-opacity hover:opacity-95"
                  >
                    Start a scoped conversation
                  </Link>
                  <Link href="/services" className="rounded-full border border-border px-10 py-3.5 text-sm font-semibold transition-colors hover:bg-muted/60">
                    Download services synopsis (soon)
                  </Link>
                </div>
              </div>
            </div>
          </FadeInView>
        </section>
      </main>
      <Footer />
    </>
  )
}
