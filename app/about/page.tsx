import type { Metadata } from 'next'

import { ContactBand } from '@/components/contact-band'
import { Footer } from '@/components/footer'
import { Founder } from '@/components/founder'
import { Header } from '@/components/header'
import { PageTitle } from '@/components/page-title'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About: an independent software studio in Accra',
  description: `${siteConfig.name} is an independent software studio in Accra, Ghana, run by full stack engineer Nathaniel Conduah. You work directly with the person who designs and builds your project.`,
}

const promises = [
  {
    title: 'You talk to the person doing the work',
    copy: 'No account managers and no passing messages along. The person you explain your problem to is the person who solves it.',
  },
  {
    title: 'You see progress as it happens',
    copy: 'You get working versions to try along the way, so there are no surprises at the end.',
  },
  {
    title: 'You get an honest answer',
    copy: 'If something will not fit your time or budget, or you do not need it yet, we say so before you spend money.',
  },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageTitle title="Work directly with the person building your software">
          {siteConfig.name} is an independent software studio in Accra, Ghana, run by Nathaniel Conduah.
        </PageTitle>

        <Founder />

        <section className="px-5 py-20 sm:px-8 lg:py-24" aria-labelledby="promises">
          <div className="mx-auto max-w-6xl">
            <h2 id="promises" className="text-3xl font-bold sm:text-4xl">
              What you can expect
            </h2>
            <dl className="mt-10 border-b border-border">
              {promises.map((promise) => (
                <div key={promise.title} className="grid gap-2 border-t border-border py-7 md:grid-cols-2 md:gap-10">
                  <dt className="text-xl font-bold">{promise.title}</dt>
                  <dd className="text-lg leading-relaxed text-muted-foreground">{promise.copy}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <ContactBand />
      </main>
      <Footer />
    </>
  )
}
