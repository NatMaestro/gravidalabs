import Image from 'next/image'
import Link from 'next/link'
import { Linkedin } from 'lucide-react'

import { FadeInView } from '@/components/fade-in-view'
import { Badge } from '@/components/ui/badge'
import { leadershipTeam } from '@/lib/team-data'

export function TeamLeadership() {
  const founders = leadershipTeam.filter((m) => m.founder)
  const principals = leadershipTeam.filter((m) => !m.founder)

  return (
    <section id="team" aria-labelledby="team-heading" className="scroll-mt-28 border-t border-border/60 bg-muted/25 px-4 py-24 dark:bg-muted/10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <FadeInView>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-muted-foreground">People</p>
            <h2 id="team-heading" className="font-display mt-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">
              Leadership · founding partners · principals
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Accra-anchored decision makers who still review diffs, teach in cohorts, and sit in retros. Faces below use branded initials until you swap in JPEG or WebP files under{' '}
              <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm text-foreground">public/team/</code> listed in{' '}
              <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm text-foreground">lib/team-data.ts</code>.
            </p>
          </div>
        </FadeInView>

        <div className="mt-16 space-y-6">
          <h3 className="sr-only">Founders</h3>
          <div className="grid gap-8 lg:grid-cols-2">
            {founders.map((member, idx) => (
              <FadeInView key={member.id} delay={idx * 0.08}>
                <article className="overflow-hidden rounded-4xl border border-border/70 bg-card shadow-sm">
                  <div className="grid gap-0 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)]">
                    <div className="relative aspect-square max-h-[340px] w-full md:max-h-none md:min-h-[320px]">
                      <Image
                        src={member.portraitSrc}
                        alt={`${member.name}, ${member.role}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 45vw"
                        priority={idx === 0}
                      />
                    </div>
                    <div className="flex flex-col justify-center p-8 md:p-10">
                      <Badge className="w-fit rounded-md font-mono text-[10px] uppercase tracking-[0.12em]">Founding partner</Badge>
                      <h4 className="font-display mt-4 text-2xl font-bold tracking-tight md:text-[1.75rem]">{member.name}</h4>
                      <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-primary">{member.role}</p>
                      <p className="mt-5 text-muted-foreground leading-relaxed">{member.longBio ?? member.bio}</p>
                      {member.linkedIn ? (
                        <Link
                          href={member.linkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                        >
                          <Linkedin className="size-4" aria-hidden />
                          LinkedIn
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </article>
              </FadeInView>
            ))}
          </div>
        </div>

        <FadeInView>
          <h3 className="mt-20 text-center font-display text-2xl font-bold md:text-3xl">Principals</h3>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground md:text-base">
            Cross-functional anchors who shepherd delivery squads—Academy head, SAP, product partnerships, frontend discipline.
          </p>
        </FadeInView>

        <ul className="mx-auto mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {principals.map((member, idx) => (
            <FadeInView key={member.id} delay={idx * 0.05}>
              <li>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-sm transition-colors hover:border-primary/35">
                  <div className="relative aspect-4/5 w-full overflow-hidden bg-muted">
                    <Image
                      src={member.portraitSrc}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 22vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h4 className="font-display text-lg font-bold leading-snug">{member.name}</h4>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">{member.role}</p>
                    <p className="mt-3 grow text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                    {member.linkedIn ? (
                      <Link
                        href={member.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex w-fit items-center gap-2 text-xs font-semibold text-foreground underline-offset-4 hover:underline"
                      >
                        <Linkedin className="size-3.5 text-primary" aria-hidden />
                        Profile
                      </Link>
                    ) : null}
                  </div>
                </article>
              </li>
            </FadeInView>
          ))}
        </ul>

        <FadeInView>
          <p className="mx-auto mt-14 max-w-2xl text-center text-xs text-muted-foreground">
            Update names, roles, and bios in{' '}
            <code className="rounded-md bg-muted px-1 py-0.5">lib/team-data.ts</code> as your Ghana leadership bench evolves—we grow deliberately, not anonymously.
          </p>
        </FadeInView>
      </div>
    </section>
  )
}
