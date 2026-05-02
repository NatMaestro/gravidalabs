import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Boxes,
  Cloud,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  School,
  Users,
  Workflow,
} from 'lucide-react'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { FadeInView } from '@/components/fade-in-view'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: `${siteConfig.name} Academy — software engineering training & SAP enablement`,
  description: `${siteConfig.name} trains developers, engineers, and institutions across full-stack fundamentals, backends, frontend architecture, SAP, cloud platforms, observability literacy, pragmatic AI.`,
}

const tracks = [
  {
    title: 'Foundations → production fluency',
    icon: GraduationCap,
    audience: 'Students switching into tech · career explorers',
    length: '8 weeks staged',
    focus: ['Git fluency worthy of auditors', 'Testing mental models—not checkbox coverage', 'Deployment hygiene with humane rollback rehearsals'],
    stack: ['TypeScript', 'PostgreSQL primitives', 'CI introspection dashboards'],
    outcome: 'Graduates articulate tradeoffs—not parrot frameworks.',
  },
  {
    title: 'Applied backend guild',
    icon: Database,
    audience: 'Working developers levelling infra instincts',
    length: '10 weeks immersive',
    focus: ['Queue discipline & idempotent workers', 'API versioning empathy', 'Metrics that debug midnight pages'],
    stack: ['Node / Go hybrids when justified', 'Kafka or Redis cognition labs', 'OpenTelemetry literacy'],
    outcome: 'Backlogs prioritize reliability stories finance teams stop discounting.',
  },
  {
    title: 'Frontend systems at scale',
    icon: Cpu,
    audience: 'UI engineers bridging design & platform teams',
    length: '7 weeks staged',
    focus: ['Stateful edge rendering tradeoffs', 'Accessible motion budgets', 'Locale-aware typography stress tests'],
    stack: ['Next.js ergonomics', 'Design tokens & MDX playgrounds'],
    outcome: 'PR reviews cite perceptual regressions—not only pixel diffs.',
  },
  {
    title: 'Cloud & observability rotations',
    icon: Cloud,
    audience: 'Platform engineers grooming SRE muscle',
    length: '6 weeks sprint rotations',
    focus: ['IaC readability reviews', 'SLO math non-mathematicians parse', 'Post-incident facilitation craft'],
    stack: ['Terraform review theater', 'Prometheus storytelling', 'Chaos-lite simulations'],
    outcome: 'On-call rotations feel coached—not improvised heroics.',
  },
  {
    title: 'SAP immersion for digital squads',
    icon: Layers,
    audience: 'Product teams needing ERP lingua franca confidence',
    length: '4 intensive modules',
    focus: ['CO / MM / HR narrative empathy', 'BAPI vs OData tradeoffs pragmatically framed', 'Change management empathy sessions'],
    stack: ['SAP BTP glimpses where relevant', 'Process mining storytelling'],
    outcome: 'Product managers translate backlog items finance recognizes.',
  },
  {
    title: 'Pragmatic AI engineering studio',
    icon: Workflow,
    audience: 'Builders experimenting with copilots responsibly',
    length: '5 weeks lab',
    focus: ['Grounding patterns & eval harnesses', 'Red-team prompt exercises', 'Human override UX flows'],
    stack: ['Python notebooks', 'Vector hygiene drills', 'Cost envelopes'],
    outcome: 'Demos impress legal & clinical reviewers simultaneously.',
  },
]

const audiences = [
  { icon: Users, label: 'Individual engineers', copy: 'Nights-and-weekends friendly scheduling; async reviews with brutal kindness.' },
  { icon: School, label: 'Universities & nonprofits', copy: 'Cohort licensing with instructor enablement kits & assessment rubrics we co-sign.' },
  { icon: Boxes, label: 'Enterprise L&D partners', copy: 'Private modules mapped to your architecture—not generic bootcamp syllabi.' },
]

export default function TrainingPage() {
  return (
    <>
      <Header />
      <main>
        <header className="border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-5xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              {siteConfig.name} Academy
            </p>
            <h1 className="font-display mt-6 max-w-4xl text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">
              Training that mirrors the war rooms we bill for
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              We reject tutorial tourism. Every track pairs curriculum repositories with mentor reviews, incident storytelling, and documentation habits your future employers can trace.
              Accra-based operations, pan-African cohorts, global facilitators—discipline stays constant.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95"
              >
                Request academy catalogue
              </Link>
              <Link href="/blog" className="inline-flex rounded-full border border-border px-8 py-3.5 text-sm font-semibold hover:border-primary/40">
                Read pedagogy notes
              </Link>
            </div>
          </div>
        </header>

        <section className="border-b border-border/60 bg-muted/25 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="pedagogy">
          <h2 id="pedagogy" className="mx-auto mb-12 max-w-4xl font-display text-center text-3xl font-bold md:text-4xl">
            Pedagogy you can inspect
          </h2>
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-3">
            <FadeInView>
              <article className="h-full rounded-[2rem] border border-border/70 bg-card/70 p-8 shadow-sm backdrop-blur-sm">
                <Code2 className="size-8 text-primary" aria-hidden />
                <h3 className="font-display mt-6 text-2xl font-bold">Project realism</h3>
                <p className="mt-3 text-muted-foreground">
                  Starter repos degrade on purpose—incomplete specs, flaky third-party mocks, timezone bugs seeded for triage rehearsals.
                  You learn pacing under ambiguity like staff engineers pacing delivery rooms.
                </p>
              </article>
            </FadeInView>
            <FadeInView delay={0.06}>
              <article className="h-full rounded-[2rem] border border-border/70 bg-card/70 p-8 shadow-sm backdrop-blur-sm">
                <Users className="size-8 text-secondary" aria-hidden />
                <h3 className="font-display mt-6 text-2xl font-bold">Mentorship ratios</h3>
                <p className="mt-3 text-muted-foreground">
                  Trainers rotate from active client engagements. Office hours escalate to pairing sessions when blockers transcend StackOverflow archaeology.
                  No ghost mentors curating evergreen videos devoid of critique.
                </p>
              </article>
            </FadeInView>
            <FadeInView delay={0.12}>
              <article className="h-full rounded-[2rem] border border-border/70 bg-card/70 p-8 shadow-sm backdrop-blur-sm">
                <Boxes className="size-8 text-accent" aria-hidden />
                <h3 className="font-display mt-6 text-2xl font-bold">Institution fit</h3>
                <p className="mt-3 text-muted-foreground">
                  Align modules with departmental accreditation ladders. Bring your LMS—we adapt assessment exports you can ingest without CSV surgery.
                </p>
              </article>
            </FadeInView>
          </div>
        </section>

        <section className="px-4 py-24 sm:px-6 lg:px-8" aria-labelledby="tracks">
          <div className="mx-auto max-w-6xl">
            <FadeInView>
              <h2 id="tracks" className="font-display text-center text-3xl font-bold md:text-4xl">
                Learning tracks (sampler)
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
                Timelines compress or stretch per cohort—we publish explicit prerequisites so nobody drowns week two pretending everything is fine.
              </p>
            </FadeInView>
            <div className="mt-14 grid gap-8">
              {tracks.map((t, idx) => {
                const Icon = t.icon
                return (
                  <FadeInView key={t.title} delay={idx * 0.05}>
                    <article className="grid gap-8 rounded-[2rem] border border-border/70 bg-card/65 p-8 shadow-md backdrop-blur-md md:grid-cols-[0.42fr_minmax(0,1fr)] md:p-10">
                      <div>
                        <div className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                          <Icon className="size-5" />
                        </div>
                        <h3 className="font-display mt-6 text-2xl font-bold">{t.title}</h3>
                        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Audience · {t.audience}</p>
                        <p className="mt-2 text-sm font-medium text-secondary">{t.length}</p>
                      </div>
                      <div className="grid gap-8 md:grid-cols-3">
                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground">Core moves</h4>
                          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                            {t.focus.map((f) => (
                              <li key={f} className="flex gap-2">
                                <span className="mt-1 size-1 shrink-0 rounded-full bg-accent" />
                                {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground">Stack emphasis</h4>
                          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                            {t.stack.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-2xl border border-border/60 bg-muted/40 p-4 text-sm text-muted-foreground dark:bg-muted/15">
                          <strong className="font-semibold text-foreground">Graduation signal:</strong>
                          <p className="mt-2">{t.outcome}</p>
                        </div>
                      </div>
                    </article>
                  </FadeInView>
                )
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="audiences">
          <div className="mx-auto max-w-5xl">
            <FadeInView>
              <h2 id="audiences" className="font-display text-center text-3xl font-bold">
                Who we design cohorts around
              </h2>
            </FadeInView>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {audiences.map((a, i) => {
                const Icon = a.icon
                return (
                  <FadeInView key={a.label} delay={i * 0.06}>
                    <article className="h-full rounded-3xl border border-border/70 bg-muted/35 p-6 text-center dark:bg-muted/10">
                      <Icon className="mx-auto size-8 text-primary" />
                      <h3 className="font-display mt-5 text-xl font-semibold">{a.label}</h3>
                      <p className="mt-3 text-sm text-muted-foreground">{a.copy}</p>
                    </article>
                  </FadeInView>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
