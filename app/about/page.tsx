import type { Metadata } from 'next'
import Link from 'next/link'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { TeamLeadership } from '@/components/team-leadership'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About: an independent software studio in Accra',
  description: `${siteConfig.name} is an independent, founder-run software studio in Accra, Ghana. You work directly with the person who designs and builds your project.`,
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
              {siteConfig.name} is an independent software studio in Accra, Ghana, run by its founder. We build business systems, websites and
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

        <TeamLeadership />

        <section className="border-t border-border/60 bg-muted/25 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="both">
          <div className="mx-auto max-w-6xl">
            <h2 id="both" className="font-display text-3xl font-bold md:text-4xl">
              Software and teaching, together
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Our background covers both software development and instructional design. That helps us make screens that are easy to understand,
              write clear guides, and show your staff how to use what we build.
            </p>
            <Link
              href="/contact?topic=business"
              className="mt-10 inline-flex rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground hover:opacity-95"
            >
              Tell us about your project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
