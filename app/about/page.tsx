import type { Metadata } from 'next'
import Link from 'next/link'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { FadeInView } from '@/components/fade-in-view'
import { TeamLeadership } from '@/components/team-leadership'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'About — Ghanaian innovation lab rooted in Accra, built for global scale',
  description:
    `${siteConfig.name} is a Ghanaian engineering company based in Accra—product studios, SAP practice, academy programs, and long-term stewardship of real-world systems across Africa and globally.`,
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <header className="border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-4xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">About {siteConfig.name}</p>
            <h1 className="font-display mt-6 text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">
              Born in Ghana. Calibrated on production outages.
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              {siteConfig.name} is a{' '}
              <strong className="font-semibold text-foreground">Ghanaian company</strong> headquartered in{' '}
              <strong className="font-semibold text-foreground">Accra</strong>—not a generic outsourcing desk nor a slide-deck incubator.
              We obsess over runnable systems, humane documentation, and onboarding people into complex codebases fast enough to matter.
            </p>
          </div>
        </header>

        <section className="px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="mission">
          <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
            <FadeInView>
              <div>
                <h2 id="mission" className="font-display text-3xl font-bold">
                  Mission
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  Build durable digital products alongside Ghanaian, African, and international partners while upskilling the engineers who steward them—from web and mobile fronts through cloud backends,
                  SAP-aligned processes, AI prototypes, and the educational scaffolding teams need once vendors leave.
                </p>
              </div>
            </FadeInView>
            <FadeInView delay={0.08}>
              <div>
                <h2 className="font-display text-3xl font-bold">Vision</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  A continent where exemplary software—not imported slide decks—is the baseline expectation for civic, finance, logistics, healthcare, education, and culture.
                  Where young Ghanaian and African engineers cite home-grown labs on their résumés with the same signal weight as marquee Silicon Valley brands.
                </p>
              </div>
            </FadeInView>
          </div>
        </section>

        <section className="border-t border-border/60 bg-muted/30 px-4 py-24 sm:px-6 lg:px-8" aria-labelledby="philosophy">
          <div className="mx-auto max-w-4xl">
            <FadeInView>
              <h2 id="philosophy" className="font-display text-center text-3xl font-bold md:text-4xl">
                Engineering philosophy
              </h2>
            </FadeInView>
            <dl className="mt-14 space-y-10">
              {[
                {
                  dt: 'Clarity beats velocity theater',
                  dd: 'Weekly demos impress investors; disciplined trunk ownership impresses auditors. We pick the latter when tradeoffs collide.',
                },
                {
                  dt: 'Education is throughput',
                  dd: 'Every sustained client engagement allocates mentor hours so your juniors stop rubber-stamping our pull requests blindly.',
                },
                {
                  dt: 'Integrity of scope',
                  dd: `We refuse polite yeses when timelines are fiction. ${siteConfig.name} survives on reputation, not change-order farming.`,
                },
              ].map((row, idx) => (
                <FadeInView key={row.dt} delay={idx * 0.05}>
                  <div>
                    <dt className="text-lg font-semibold text-foreground">{row.dt}</dt>
                    <dd className="mt-3 text-muted-foreground">{row.dd}</dd>
                  </div>
                </FadeInView>
              ))}
            </dl>
          </div>
        </section>

        <TeamLeadership />

        <section className="px-4 py-24 sm:px-6 lg:px-8" aria-labelledby="journey">
          <div className="mx-auto max-w-5xl">
            <FadeInView>
              <h2 id="journey" className="font-display text-center text-3xl font-bold">
                Timeline (abbreviated honesty)
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
                The lab grew from late-night OSS contributions and rescue missions on brownfield portals—experience that still informs how politely we negotiate with legacy SAP modules.
              </p>
            </FadeInView>
            <div className="mt-14 space-y-10">
              {[
                {
                  era: '2015 — Prototype instincts',
                  text: 'Founders shipped contractor rescue work across Ghana’s education sector and NGOs, learning multilingual UX under bandwidth duress.',
                },
                {
                  era: '2018 — Product discipline',
                  text: 'Formalized studio rituals: RFC notes, QA budgets, mentorship pairing. Started hybrid SAP enablement with banks and enterprises in Ghana and the wider region.',
                },
                {
                  era: '2021 — Academy incorporation',
                  text: 'Cohort-based training with ruthless project reviews; alumni placed across fintech infra teams and partner consultancies abroad.',
                },
                {
                  era: 'Today — Hybrid lab',
                  text: `${siteConfig.name} operates from Accra with a Ghanaian core team and globally distributed reviewers—shipping consumer apps, regulated dashboards, realtime platforms, SAP integration layers, AI copilots with guardrails, and curricula that mirror what we invoice.`,
                },
              ].map((m, idx) => (
                <FadeInView key={m.era} delay={idx * 0.06}>
                  <article className="rounded-3xl border border-border/70 bg-card/70 p-7 shadow-sm backdrop-blur-sm">
                    <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-primary">{m.era}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{m.text}</p>
                  </article>
                </FadeInView>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-primary/35 bg-gradient-to-br from-primary/10 via-transparent to-accent/15 p-[1px]">
            <div className="rounded-[2rem] bg-background px-8 py-12 text-center dark:bg-background/95">
              <h2 className="font-display text-2xl font-bold md:text-3xl">Founder vantage & future bets</h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                We invest internal R&D time in realtime collaboration protocols, multilingual EdTech authoring, humane AI operator tooling,
                open instrumentation templates, and alliances with civic digital service teams—not because buzzwords demanded it but because mentors wanted playgrounds that feel honest.
              </p>
              <Link
                href="/contact"
                className="mt-10 inline-flex rounded-full bg-primary px-10 py-3.5 text-sm font-bold text-primary-foreground hover:opacity-95"
              >
                Request a calibrated intro call
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
