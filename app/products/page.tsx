import type { Metadata } from 'next'
import Link from 'next/link'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { FadeInView } from '@/components/fade-in-view'
import { ProductsEcosystemCarousel } from '@/components/products/products-ecosystem-carousel'
import { Badge } from '@/components/ui/badge'
import { ecosystemProducts, futureProductPlaceholder } from '@/lib/products-data'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Products — software ecosystem engineered by GravidaLabs',
  description: `${siteConfig.name} product portfolio: Draught, Bitedrop, FaithFlow360, Beauty Nail Tech booking, Nova Hymnal, AutriFix—each treated as its own disciplined studio.`,
}

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main>
        <header className="relative overflow-hidden border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="pointer-events-none absolute -right-[20%] top-10 h-[420px] w-[420px] rounded-full bg-secondary/25 blur-[120px]" />
          <div className="relative mx-auto max-w-5xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">{siteConfig.name} ecosystem</p>
            <h1 className="font-display mt-6 max-w-4xl text-balance text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-[3.65rem]">
              Products nurtured like disciplined mini-studios—not weekend experiments.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Shared platform primitives underpin divergent UX needs: realtime sessions, multilingual interfaces, resilient payments, hymnody tooling, salon logistics, automotive maintenance workflows.
              Each roadmap answers to humane metrics—latency budgets, churn drivers, facilitator delight—not vanity downloads alone.
            </p>
          </div>
        </header>

        <section className="border-b border-border/60 px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="carousel-label">
          <FadeInView>
            <h2 id="carousel-label" className="sr-only">
              Carousel of ecosystem products
            </h2>
            <ProductsEcosystemCarousel />
          </FadeInView>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8" aria-labelledby="grid-label">
          <FadeInView>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 id="grid-label" className="font-display text-3xl font-bold md:text-4xl">
                Navigate by category lanes
              </h2>
              <p className="mt-4 text-muted-foreground">
                Hover cards on desktop emphasize craft detail; carousel above provides narrative sequencing for exec flythroughs or classroom tours.
              </p>
              <div className="mt-10 rounded-[1.75rem] border border-primary/35 bg-muted/35 p-6 text-sm dark:bg-muted/15">
                <p className="font-semibold text-foreground">{futureProductPlaceholder.title}</p>
                <p className="mt-2 text-muted-foreground">{futureProductPlaceholder.description}</p>
              </div>
              <Link
                href="/contact"
                className="mt-8 inline-flex rounded-full border border-border px-6 py-3 text-sm font-semibold hover:border-primary/40"
              >
                Co-build the next lane →
              </Link>
            </div>
          </FadeInView>
          <div className="grid gap-6">
            {ecosystemProducts.map((product, idx) => (
              <FadeInView key={product.slug} delay={idx * 0.06}>
                <article
                  className={`group relative overflow-hidden rounded-[2rem] border border-border/70 bg-gradient-to-br ${product.accent} p-[1px] shadow-lg transition-transform duration-300 hover:-translate-y-1`}
                >
                  <div className="flex h-full flex-col rounded-[1.9rem] bg-card/95 p-7 backdrop-blur-md dark:bg-card/90">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="rounded-md font-mono text-[10px] uppercase tracking-wide">{product.category}</Badge>
                      <Badge variant="outline" className="rounded-md text-[10px]">
                        {product.status}
                      </Badge>
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-bold tracking-tight">{product.name}</h3>
                    <p className="mt-2 text-sm font-medium text-primary/90">{product.tagline}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                    <ul className="mt-6 space-y-2 text-sm text-foreground/85">
                      {product.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-secondary" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-8 text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
                      Built by {siteConfig.name}
                    </p>
                  </div>
                </article>
              </FadeInView>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
