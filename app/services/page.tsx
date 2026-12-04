import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactBand } from '@/components/contact-band'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { PageTitle } from '@/components/page-title'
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
        <PageTitle title="What we can build for you">
          Tell us the problem. You don&apos;t need to know the technology, and you don&apos;t need a finished plan.
        </PageTitle>

        <div className="px-5 pb-24 sm:px-8">
          <div className="mx-auto max-w-6xl">
            {services.map((service) => (
              <section key={service.slug} id={service.slug} className="grid scroll-mt-20 gap-8 border-b border-border py-14 first:pt-0 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-12">
                <div>
                  <h2 className="text-3xl font-bold">{service.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{service.summary}</p>
                  {service.example ? (
                    <Link
                      href={`/work/${service.example.slug}`}
                      className="mt-5 inline-block font-semibold underline decoration-primary decoration-2 underline-offset-[6px] hover:text-primary"
                    >
                      Example: {service.example.name}
                    </Link>
                  ) : null}
                </div>
                {[
                  { heading: 'Good for', items: service.goodFor },
                  { heading: 'What you get', items: service.youGet },
                ].map((group) => (
                  <div key={group.heading}>
                    <h3 className="text-lg font-bold">{group.heading}</h3>
                    <ul className="mt-3 space-y-2.5 leading-relaxed">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            ))}
          </div>
        </div>

        <ContactBand />
      </main>
      <Footer />
    </>
  )
}
