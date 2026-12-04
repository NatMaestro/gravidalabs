import type { Metadata } from 'next'
import Link from 'next/link'

import { BusinessSchema } from '@/components/business-schema'
import { ContactBand } from '@/components/contact-band'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { HomeHero } from '@/components/home-hero'
import { WorkPanel } from '@/components/work-panel'
import { services } from '@/lib/services-data'
import { siteConfig } from '@/lib/site-config'
import { workProjects } from '@/lib/work-data'

export const metadata: Metadata = {
  title: `${siteConfig.name}: software and websites for businesses in Ghana and beyond`,
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  alternates: { canonical: '/' },
}

const process = [
  { colour: '#fdb827', title: 'Tell us the problem', detail: 'We ask about your business and what is slowing you down.' },
  { colour: '#ef3e3a', title: 'Agree on the plan', detail: 'You get a clear scope, price and timeline before work starts.' },
  { colour: '#9b1fc4', title: 'Watch it take shape', detail: 'You try working versions as we build and tell us what to change.' },
  { colour: '#06afc6', title: 'Launch it', detail: 'We put it live and show you and your staff how to use it.' },
]

export default function Home() {
  const [first, second, third, fourth] = workProjects

  return (
    <>
      <BusinessSchema />
      <Header />
      <main id="main-content">
        <HomeHero />

        <section className="border-t border-border px-5 py-20 sm:px-8 lg:py-24" aria-labelledby="work-heading">
          <div className="mx-auto mb-12 flex max-w-6xl flex-wrap items-end justify-between gap-4">
            <h2 id="work-heading" className="text-4xl font-bold sm:text-5xl">
              Things we have built
            </h2>
            <Link href="/work" className="text-lg font-semibold underline decoration-primary decoration-2 underline-offset-[6px] hover:text-primary">
              All work
            </Link>
          </div>
          <div className="mx-auto grid max-w-6xl gap-x-8 gap-y-16 md:grid-cols-2">
            <div className="md:col-span-2">
              <WorkPanel project={first} wide priority />
            </div>
            <WorkPanel project={second} />
            <WorkPanel project={third} />
            <div className="md:col-span-2">
              <WorkPanel project={fourth} wide />
            </div>
          </div>
        </section>

        <section className="bg-muted px-5 py-20 sm:px-8 lg:py-24" aria-labelledby="services-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="services-heading" className="text-4xl font-bold sm:text-5xl">
              What we can build for you
            </h2>
            <ul className="mt-10 border-b border-border">
              {services.map((service) => (
                <li key={service.slug} className="border-t border-border">
                  <Link
                    href={service.slug === 'training' ? '/training' : `/services#${service.slug}`}
                    className="group -mx-5 grid gap-2 px-5 py-8 transition-colors hover:bg-primary hover:text-primary-foreground md:grid-cols-[1fr_1.4fr] md:gap-10"
                  >
                    <h3 className="text-2xl font-bold sm:text-3xl">{service.title}</h3>
                    <p className="text-lg leading-relaxed text-muted-foreground group-hover:text-primary-foreground">{service.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 lg:py-24" aria-labelledby="process-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="process-heading" className="text-4xl font-bold sm:text-5xl">
              How a project works
            </h2>
            <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step) => (
                <li key={step.title}>
                  <div className="h-3" style={{ backgroundColor: step.colour }} aria-hidden />
                  <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ContactBand />
      </main>
      <Footer />
    </>
  )
}
