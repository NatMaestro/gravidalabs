import type { Metadata } from 'next'
import Link from 'next/link'
import { Building2, Cpu, Link2, ShieldCheck, Workflow } from 'lucide-react'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { FadeInView } from '@/components/fade-in-view'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: `${siteConfig.name} SAP practice — consulting, integration & ERP modernization`,
  description: `${siteConfig.name} SAP consulting: process optimization, OData & BAPI integrations, S/4 readiness, BTP extensions, CO/FI/MM collaboration, change programs for African and global enterprises.`,
}

const capabilities = [
  {
    icon: Building2,
    title: 'Process translation & optimization',
    detail:
      'Finance, supply, HR, and logistics squads speak different dialects—we map value streams, quantify bottlenecks, and sequence releases that respect month-end freezes and union negotiations alike.',
  },
  {
    icon: Link2,
    title: 'Integration without mythology',
    detail:
      'Hybrid landscapes: SAP plus homegrown inventory, field force apps, data lakes. We blueprint event bridges, CDC where appropriate, and rollback paths operations trust.',
  },
  {
    icon: Cpu,
    title: 'Extension pragmatism · BTP-aware',
    detail:
      'Lean Fiori experiences when microservices theatre adds no net trust. When BTP accelerates compliance, we articulate cost envelopes candidly—no surprise runtime invoices six quarters later.',
  },
  {
    icon: ShieldCheck,
    title: 'Controls, audit, traceability',
    detail:
      'Segregation-of-duties diagrams product teams can parse. Logging that satisfies internal audit without burying operators in noise.',
  },
  {
    icon: Workflow,
    title: 'Modernization roadmaps & change',
    detail:
      'Brownfield honesty: what remains on ECC, what hops to S/4, what gets strangled. Narratives executives defend in boardrooms—not wishful six-month greenfield fantasies.',
  },
]

const engagementShapes = [
  {
    name: 'Executive alignment intensives',
    desc: 'Fortnightly workshops pairing CFO + CTO vocabulary so funding decisions respect both cash conversion cycles and engineering risk.',
  },
  {
    name: 'Integration rescue squads',
    desc: 'Stabilize failing interfaces, document failure domains, build automated regression harnesses before the next vendor handoff.',
  },
  {
    name: 'Centre of enablement co-build',
    desc: 'Upskill internal COE staff with pair-programmed change records and governance templates your PMO can evolve without us.',
  },
]

export default function SAPPage() {
  return (
    <>
      <Header />
      <main>
        <header className="border-b border-border/60 bg-muted/20 px-4 py-20 dark:bg-muted/10 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-5xl text-center md:text-left">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">SAP practice</p>
            <h1 className="font-display mt-6 text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">
              Consulting that respects organizational memory
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:mx-0 md:text-xl">
              {siteConfig.name} partners with enterprises in Ghana, across Africa, GCC expansion corridors, and diaspora HQs—modernizing SAP estates without vanity rip-and-replace campaigns.
              We broker trust between finance controllers, digital product leads, and auditors who all need different proof shapes.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-secondary px-9 py-3.5 text-sm font-bold text-secondary-foreground hover:opacity-95"
              >
                Book SAP diagnostic
              </Link>
              <Link href="/training" className="inline-flex rounded-full border border-border px-9 py-3.5 text-sm font-semibold hover:border-primary/35">
                Upskill product teams in SAP literacy
              </Link>
            </div>
          </div>
        </header>

        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <FadeInView>
                <h2 className="font-display text-3xl font-bold md:text-4xl">Where we amplify SAP investments</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  ERP modernization is political, fiscal, linguistic work—not merely technical. Expect facilitation craft, multilingual documentation rhythms, and phased budgets finance can defend under FX stress.
                </p>
              </FadeInView>
            </div>
            <div className="flex flex-col gap-6 lg:col-span-7">
              {capabilities.map((cap, idx) => {
                const Icon = cap.icon
                return (
                  <FadeInView key={cap.title} delay={idx * 0.05}>
                    <article className="flex gap-5 rounded-[1.75rem] border border-border/70 bg-card/70 p-6 shadow-sm backdrop-blur-md md:p-8">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                        <Icon className="size-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{cap.title}</h3>
                        <p className="mt-3 text-muted-foreground">{cap.detail}</p>
                      </div>
                    </article>
                  </FadeInView>
                )
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="shapes">
          <div className="mx-auto max-w-5xl">
            <FadeInView>
              <h2 id="shapes" className="font-display text-center text-3xl font-bold">
                Typical engagement geometries
              </h2>
            </FadeInView>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {engagementShapes.map((e, idx) => (
                <FadeInView key={e.name} delay={idx * 0.06}>
                  <article className="rounded-3xl border border-border/60 bg-muted/35 p-6 text-center dark:bg-muted/10">
                    <h3 className="font-display text-lg font-semibold">{e.name}</h3>
                    <p className="mt-4 text-sm text-muted-foreground">{e.desc}</p>
                  </article>
                </FadeInView>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 pb-24 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="rounded-[2rem] bg-gradient-to-br from-primary via-secondary to-accent p-[1px]">
              <div className="rounded-[calc(2rem-1px)] bg-background px-8 py-14 text-center dark:bg-background">
                <h2 className="font-display text-2xl font-bold md:text-3xl">Send anonymized architecture snapshots</h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground md:text-base">
                  NDAs gladly executed. Attach interface inventories, SLA complaints, backlog excerpts—we respond within four business days with a candid suitability assessment.
                  If we&apos;re mismatched culturally, we say so plainly and suggest alternatives—even competitors when integrity demands it.
                </p>
                <Link href="/contact?topic=sap" className="mt-10 inline-flex rounded-full bg-primary px-10 py-3.5 text-sm font-bold text-primary-foreground hover:opacity-95">
                  Contact SAP liaison
                </Link>
              </div>
            </div>
          </FadeInView>
        </section>
      </main>
      <Footer />
    </>
  )
}
