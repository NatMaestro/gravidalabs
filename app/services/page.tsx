import type { Metadata } from 'next'
import Link from 'next/link'

import { FadeInView } from '@/components/fade-in-view'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { services } from '@/lib/services-data'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Services: business systems, websites, apps and training',
  description: `${siteConfig.name} builds business systems, websites, and web and mobile apps, and creates training and learning content for institutions in Ghana and beyond.`,
}

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <header className="border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <h1 className="font-display max-w-4xl text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">What we can build for you</h1>
            <p className="mt-6 max-w-3xl text-xl text-muted-foreground">
              Tell us the problem. You don&apos;t need to know the technology, and you don&apos;t need a finished plan.
            </p>
          </div>
        </header>

        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 sm:px-6 lg:px-8">
          {services.map((service) => (
            <FadeInView key={service.slug}>
              <article
                id={service.slug}
                className="grid scroll-mt-28 gap-10 rounded-[2rem] border border-border/70 bg-card/55 p-8 shadow-sm md:p-11 lg:grid-cols-2"
              >
                <div>
                  <h2 className="font-display text-3xl font-bold tracking-tight">{service.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{service.summary}</p>
                  <Link
                    href={service.slug === 'training' ? '/contact?topic=training' : '/contact?topic=business'}
                    className="mt-8 inline-flex rounded-full bg-primary px-7 py-3 text-sm font-bold text-primary-foreground hover:opacity-95"
                  >
                    {service.slug === 'training' ? 'Ask about training' : 'Tell us about your project'}
                  </Link>
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="font-semibold">Good for</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
                      {service.goodFor.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">What you get</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
                      {service.youGet.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
