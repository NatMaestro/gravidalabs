import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ExternalLink } from 'lucide-react'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { siteConfig } from '@/lib/site-config'
import { workProjects } from '@/lib/work-data'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return workProjects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = workProjects.find((item) => item.slug === slug)
  if (!project) return { title: 'Project not found' }
  const title = `${project.name}: ${project.kind.toLowerCase()}`
  const images = [{ url: project.shareImage, width: 1200, height: 630, alt: project.cover.alt }]
  return {
    title,
    description: project.summary,
    openGraph: { title, description: project.summary, url: `/work/${project.slug}`, siteName: siteConfig.name, images },
    twitter: { card: 'summary_large_image', title, description: project.summary, images },
  }
}

export default async function WorkProjectPage({ params }: Props) {
  const { slug } = await params
  const project = workProjects.find((item) => item.slug === slug)
  if (!project) notFound()

  return (
    <>
      <Header />
      <main>
        <header className="px-4 pb-12 pt-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              <ArrowLeft className="size-4" aria-hidden />
              All work
            </Link>
            <h1 className="font-display mt-8 text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">{project.name}</h1>
            <p className="mt-4 text-xl font-medium">{project.kind}</p>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <span className="text-muted-foreground">{project.status}</span>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                >
                  Visit {project.name}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              ) : null}
            </div>
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={1440}
              height={900}
              priority
              className="mt-10 w-full rounded-2xl border border-border/70"
            />
          </div>
        </header>

        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold">The problem</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.problem}</p>
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold">What we built</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.solution}</p>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className={`mx-auto grid max-w-6xl items-center gap-12 ${project.phone ? 'md:grid-cols-[minmax(0,1fr)_280px]' : ''}`}>
            <div>
              <h2 className="font-display text-3xl font-bold">What it does</h2>
              <dl className="mt-8 grid gap-8 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div key={feature.title}>
                    <dt className="text-lg font-semibold">{feature.title}</dt>
                    <dd className="mt-2 leading-relaxed text-muted-foreground">{feature.detail}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-10 text-sm text-muted-foreground">Built with {project.tech.join(', ')}.</p>
            </div>
            {project.phone ? (
              <Image
                src={project.phone.src}
                alt={project.phone.alt}
                width={640}
                height={1385}
                className="mx-auto w-full max-w-[280px] rounded-3xl border border-border/70"
              />
            ) : null}
          </div>
        </section>

        {project.moreImages ? (
          <section className="px-4 py-12 sm:px-6 lg:px-8" aria-label={`More screens from ${project.name}`}>
            <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
              {project.moreImages.map((image) => (
                <figure key={image.src}>
                  <Image src={image.src} alt={image.alt} width={1440} height={900} className="w-full rounded-2xl border border-border/70" />
                  <figcaption className="mt-3 text-sm text-muted-foreground">{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-8 border-t border-border/60 bg-muted/25 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Need something like this?</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{project.ask}</p>
            <Link
              href="/contact?topic=business"
              className="mt-8 inline-flex rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground hover:opacity-95"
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
