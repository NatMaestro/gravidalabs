import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, MessageCircle } from 'lucide-react'

import { FadeInView } from '@/components/fade-in-view'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { HomeHero } from '@/components/home/home-hero'
import { WorkCard } from '@/components/work-card'
import { services } from '@/lib/services-data'
import { siteConfig, whatsappUrl } from '@/lib/site-config'
import { workProjects } from '@/lib/work-data'

export const metadata: Metadata = {
  title: `${siteConfig.name}: software and websites for businesses in Ghana and beyond`,
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
}

const process = [
  { title: 'Tell us the problem', detail: 'We ask about your business and what is slowing you down.' },
  { title: 'Agree on the plan', detail: 'You get a clear scope, price and timeline before work starts.' },
  { title: 'Watch it take shape', detail: 'You try working versions as we build and tell us what to change.' },
  { title: 'Launch and learn it', detail: 'We put it live and show you and your staff how to use it.' },
]

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HomeHero />

        <section className="border-t border-border/60 bg-muted/20 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="work-heading">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="work-heading" className="font-display text-3xl font-bold md:text-4xl">
                Recent work
              </h2>
              <Link href="/work" className="text-sm font-semibold text-primary hover:underline">
                See all work
              </Link>
            </div>
            <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-x-8">
              {workProjects.map((project) => (
                <WorkCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="services-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="services-heading" className="font-display text-3xl font-bold md:text-4xl">
              What we can build for you
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {services.map((service) => (
                <FadeInView key={service.slug}>
                  <Link
                    href={service.slug === 'training' ? '/training' : `/services#${service.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-border/70 bg-card/70 p-8 transition-colors hover:border-primary/40"
                  >
                    <h3 className="font-display text-2xl font-semibold">{service.title}</h3>
                    <p className="mt-3 grow leading-relaxed text-muted-foreground">{service.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      See what you get
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </Link>
                </FadeInView>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="process-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="process-heading" className="font-display text-3xl font-bold md:text-4xl">
              How a project works
            </h2>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step, index) => (
                <li key={step.title}>
                  <span className="font-display text-2xl font-bold text-primary">{index + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-border/60 bg-muted/25 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Have something you need built?</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Describe it in your own words. We reply within two business days and tell you honestly whether we can help.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact?topic=business"
                className="rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground hover:opacity-95"
              >
                Tell us about your project
              </Link>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-sm font-semibold hover:bg-muted/60"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Chat on WhatsApp
                </a>
              ) : null}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
