import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Boxes,
  Cloud,
  Cpu,
  Database,
  GitBranch,
  Layout,
  Layers,
  LineChart,
  MonitorSmartphone,
  Server,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { FadeInView } from '@/components/fade-in-view'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Services — custom software, enterprise systems & cloud backends',
  description: `${siteConfig.name} delivers custom software development, enterprise integration, SAP consulting, scalable cloud backends, AI solutions, DevOps enablement, and UI engineering for startups and multinational teams.`,
}

type ServiceBlock = {
  slug?: string
  icon: typeof LineChart
  title: string
  problems: string[]
  technologies: string[]
  benefits: string[]
  workflow: string
}

const blocks: ServiceBlock[] = [
  {
    slug: 'delivery',
    icon: LineChart,
    title: 'Custom software development',
    problems: [
      'Ambiguous stakeholder maps that collapse mid-build',
      'Inherited debt masquerading as “temporary scaffolding”',
      'Compliance regimes without observable proof bundles',
    ],
    technologies: ['TypeScript-heavy stacks', 'Modular bounded contexts', 'Contract testing grids', 'Strangler phased rollouts'],
    benefits: ['Releases tied to runnable acceptance arcs', 'Living ADRs—not oral tradition'],
    workflow:
      'Immersion interviews → annotated domain seams → razor-thin vertical slice → expansion waves with pinned risk matrices.',
  },
  {
    slug: 'enterprise',
    icon: Layers,
    title: 'Enterprise & business engineering',
    problems: ['Spreadsheet “systems” blocking reconciliations', 'Duplicated masters slowing finance close'],
    technologies: ['Event-driven choreography', 'Idempotent ingestion fleets', 'Policy-as-code release gates'],
    benefits: ['Finance-logistics-customer interplay without draining the ERP swamp overnight'],
    workflow:
      'Narrativized current state → seams map → coexistence KPIs reviewed weekly—not buried in RAID logs nobody opens.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Web & progressive web applications',
    problems: ['Latency-blind SPA sprawl', 'CDN assumptions that crumble on flaky last-mile hops'],
    technologies: ['Next.js & resilient React topologies', 'Edge caching tuned per region', 'WebSockets layered with pragmatic HTTP fallbacks'],
    benefits: ['Smaller payloads, clearer failure semantics when networks jitter'],
    workflow:
      'Telemetry baselines on real ISP variance → budgets enforced via CI thresholds → phased rollouts with synthetic monitors—not hero deploy Fridays.',
  },
  {
    icon: Smartphone,
    title: 'Mobile application engineering',
    problems: ['Field rituals that crumble offline', 'Optimistic checkout flows lacking reconciliation truth'],
    technologies: ['Flutter & selective native dives', 'Background sync choreography', 'Device vaulting patterns educators can inspect'],
    benefits: ['Field teams continue serving—not tapping refresh hoping state converges magically'],
    workflow:
      'Journey labs on hardware you actually distribute → degraded-mode rehearsals → rotations where client juniors drive QA sign-off.',
  },
  {
    icon: Server,
    title: 'Backend engineering & APIs',
    problems: ['Mysterious spike 500 storms', '"Green CI" regressions harming production cohorts'],
    technologies: ['Node / pragmatic Go wedges', 'OpenAPI-collaborative review', 'Postgres realism over resume-driven novelty'],
    benefits: ['Backpressure-aware adapters', 'Deprecation windows partners can negotiate'],
    workflow:
      'Ingest-path threat sketches → deterministic replay suites → phased traffic ladders with humane rollback choreography.',
  },
  {
    slug: 'cloud',
    icon: Cloud,
    title: 'Cloud architecture & scalability',
    problems: ['Infra receipts hiding architectural leaks', 'Multitenant stampede hotspots'],
    technologies: ['Hybrid Kubernetes postures', 'Terraform discipline', 'Autoscalers informed by percentile traffic envelopes'],
    benefits: ['Cost envelopes negotiated beside UX KPIs—not as postmortem surprises'],
    workflow:
      'Reference landscapes aligned with regulators → environment parity scanners → dashboards co-maintained alongside client SRE bench.',
  },
  {
    slug: 'ai',
    icon: Sparkles,
    title: 'AI-driven solutions (bounded copilots)',
    problems: ['Assistants hallucinating regulated procedures', 'PII drifting through prompt plumbing'],
    technologies: ['Deterministic grounding layers', 'Operator override rails', 'Evaluation corpora audited by domain staff'],
    benefits: ['Features that escalate gracefully—confidence surfaced, not euphemised'],
    workflow:
      'Joint kill-switch criteria → minimal tool skins → iterative eval notebooks with multilingual spot checks.',
  },
  {
    icon: Workflow,
    title: 'DevOps, deployment & resilience',
    problems: ['Ritual-heavy releases paralysing product momentum', 'Runbooks orphaned after first incident'],
    technologies: ['Opinionated GitHub Actions matrices', 'Progressive exposure patterns', 'Blame-aware retros facilitation'],
    benefits: ['Releases planners can schedule trainings around—not fear'],
    workflow:
      'Environmental parity scanners → hardened smoke nets → scripted DR rehearsals with narrative reports executives parse.',
  },
  {
    icon: Layout,
    title: 'UI · UX engineering & design systems',
    problems: ['Inconsistent typography eroding trust', 'Accessibility treated as backlog lint'],
    technologies: ['Composable primitives', 'Localized layout stress tests'],
    benefits: ['Multilingual cohesion under budget', 'Evidence designers & engineers quarrel less'],
    workflow:
      'Annotated service blueprints → hybrid design/dev pairing → usability probes prioritising underestimated cohorts.',
  },
  {
    icon: Boxes,
    title: 'Digital transformation advisory',
    problems: ['Tooling theater absent behaviour shifts', 'Siloed modernization teams starving liaison oxygen'],
    technologies: ['Value-stream hybrids', 'Dual-track cadences product + infra respect'],
    benefits: ['Leaders articulate cycle-time deltas—not slideware deltas'],
    workflow:
      'Bravery-on-current-state workshops → bottleneck math → empathic rollback-aware sequencing—not buzzword charters.',
  },
  {
    icon: Cpu,
    title: 'Real-time systems engineering',
    problems: ['WebSocket stampedes starving brokers', 'Client-server clock skew breaking adjudication'],
    technologies: ['Instrumented pressure valves', 'Selective CRDT-informed collaboration motifs'],
    benefits: ['Playable realtime products tolerating jitter the continent hands you daily'],
    workflow:
      'Lifecycle diagramming marathon → simulated storm hours → phased ramp guarded by humane kill metrics.',
  },
  {
    icon: GitBranch,
    title: 'Product strategy scaffolding',
    problems: ['Backlogs collapsing under cognitive overload', 'Epics devoid of falsifiable hypotheses'],
    technologies: ['Opportunity scaffolding', 'Confidence-weight experiment logs executives can skim'],
    benefits: ['Engineering throughput maps to articulated bets—not hidden thrash'],
    workflow:
      'Strategy intake salons → ruthless pruning duels → annotation-friendly roadmaps juniors can critique safely.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <header className="border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-4xl md:text-left">
            <p className="text-center font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-muted-foreground md:text-left">
              Services
            </p>
            <h1 className="font-display mt-6 text-balance text-center text-5xl font-extrabold tracking-tight sm:text-6xl md:text-left">
              Serious engineering—from web surfaces to ERP seams
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-center text-xl text-muted-foreground md:mx-0 md:text-left">
              Depth over menus: problems we refuse to euphemise, stacks we wield with receipts, rituals we insist on documenting, and downstream benefits measured in operator calm—not procurement checkbox velocity alone.
            </p>
          </div>
        </header>

        <section className="border-b border-border/60 px-4 py-12 text-center sm:px-6 lg:px-8" aria-label="Quick navigation">
          <p className="text-sm font-medium text-muted-foreground">Jump to anchor practices</p>
          <nav className="mt-4 flex flex-wrap justify-center gap-3 text-[11px] font-bold uppercase tracking-wide" aria-label="Service anchors">
            <a href="#delivery" className="rounded-full border border-border px-4 py-2 transition-colors hover:border-primary hover:text-primary">
              Delivery spine
            </a>
            <a href="#enterprise" className="rounded-full border border-border px-4 py-2 transition-colors hover:border-primary hover:text-primary">
              Enterprise integrations
            </a>
            <a href="#cloud" className="rounded-full border border-border px-4 py-2 transition-colors hover:border-primary hover:text-primary">
              Cloud backends
            </a>
            <a href="#ai" className="rounded-full border border-border px-4 py-2 transition-colors hover:border-primary hover:text-primary">
              AI guardrails
            </a>
          </nav>
        </section>

        <div className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-24">
            {blocks.map((b) => {
              const Icon = b.icon
              return (
                <FadeInView key={b.title}>
                  <article
                    id={b.slug}
                    className={`grid gap-10 rounded-[2rem] border border-border/70 bg-card/55 p-8 shadow-sm backdrop-blur-md md:p-11 lg:grid-cols-[0.4fr_minmax(0,1fr)] ${b.slug ? 'scroll-mt-28' : ''}`}
                  >
                    <div className="flex flex-col gap-6">
                      <div className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                        <Icon className="size-6" aria-hidden />
                      </div>
                      <h2 className="font-display text-3xl font-bold tracking-tight">{b.title}</h2>
                      <dl>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Workflow cadence</dt>
                        <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.workflow}</dd>
                      </dl>
                    </div>
                    <div className="grid gap-8 md:grid-cols-3">
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">Problems solved</h3>
                        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                          {b.problems.map((p) => (
                            <li key={p} className="flex gap-2">
                              <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Technologies touched</h3>
                        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                          {b.technologies.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">Benefits surfaced</h3>
                        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                          {b.benefits.map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </FadeInView>
              )
            })}
          </div>
        </div>

        <section className="mx-auto max-w-4xl px-4 pb-24 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="rounded-[2rem] border border-border/80 bg-muted/35 p-10 text-center dark:bg-muted/10">
              <h2 className="font-display text-2xl font-bold">Orchestrate several practices?</h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Federate engagements under one narrative—architecture guild, academy pod, realtime squad—with executive metrics that reconcile engineering realities and commercial promises.
              </p>
              <Link
                href="/contact"
                className="mt-10 inline-flex rounded-full bg-secondary px-9 py-3.5 text-sm font-bold text-secondary-foreground transition-opacity hover:opacity-95"
              >
                Write {siteConfig.email}
              </Link>
            </div>
          </FadeInView>
        </section>
      </main>
      <Footer />
    </>
  )
}
