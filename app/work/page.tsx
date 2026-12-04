import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { siteConfig } from '@/lib/site-config'
import { workProjects } from '@/lib/work-data'

export const metadata: Metadata = {
  title: 'Our work: systems and websites we have built',
  description: `Software built by ${siteConfig.name}: a church management system, a till and back office for bars and restaurants, a beauty booking website and a roadside assistance app.`,
}

export default function WorkPage() {
  return (
    <>
      <Header />
      <main>
        <header className="border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <h1 className="font-display text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">Our work</h1>
            <p className="mt-6 max-w-3xl text-xl text-muted-foreground">
              Real systems, with real screens. Open one to see the problem it solves and how it works.
            </p>
          </div>
        </header>

        <div className="mx-auto flex max-w-6xl flex-col gap-20 px-4 py-20 sm:px-6 lg:px-8">
          {workProjects.map((project, index) => (
            <article key={project.slug} className="grid items-center gap-8 lg:grid-cols-5 lg:gap-12">
              <Link href={`/work/${project.slug}`} className="lg:col-span-3" tabIndex={-1} aria-hidden>
                <Image
                  src={project.cover.src}
                  alt=""
                  width={1440}
                  height={900}
                  priority={index === 0}
                  className="w-full rounded-2xl border border-border/70 transition-colors hover:border-primary/60"
                />
              </Link>
              <div className="lg:col-span-2">
                <h2 className="font-display text-3xl font-bold">{project.name}</h2>
                <p className="mt-2 text-lg font-medium">{project.kind}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>
                <p className="mt-4 text-sm text-muted-foreground">{project.status}</p>
                <Link
                  href={`/work/${project.slug}`}
                  className="mt-6 inline-flex rounded-full border border-border px-6 py-3 text-sm font-semibold hover:border-primary/60"
                >
                  See how {project.name} works
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
