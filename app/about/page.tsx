import type { Metadata } from 'next'
import Link from 'next/link'

import { Footer } from '@/components/footer'
import { Founder } from '@/components/founder'
import { Header } from '@/components/header'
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
        <header className="border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <h1 className="font-display max-w-4xl text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">
              Work directly with the person building your software
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted-foreground">
              {siteConfig.name} is an independent software studio in Accra, Ghana, run by Nathaniel Conduah. We build business systems, websites and
              apps, and create training and learning content for institutions.
            </p>
          </div>
        </header>

        <section className="px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="promises">
          <div className="mx-auto max-w-6xl">
            <h2 id="promises" className="font-display text-3xl font-bold md:text-4xl">
              What you can expect
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {promises.map((promise) => (
                <div key={promise.title}>
                  <h3 className="text-xl font-semibold">{promise.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{promise.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Founder />

        <section className="border-t border-border/60 bg-muted/25 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Tell me what you need</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Describe it in your own words. You will hear back within two business days.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact?topic=business"
                className="inline-flex rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground hover:opacity-95"
              >
                Tell us about your project
              </Link>
              <Link href="/work" className="inline-flex rounded-full border border-border px-8 py-3.5 text-sm font-semibold hover:bg-muted/60">
                See our work
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
