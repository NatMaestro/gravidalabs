import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ContactBand } from '@/components/contact-band'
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
        <header className="px-5 pb-12 pt-10 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <Link href="/work" className="font-semibold text-primary underline underline-offset-4">
              All work
            </Link>
            <h1 className="mt-8 text-5xl font-bold leading-[1.05] sm:text-7xl">{project.name}</h1>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
              <p className="text-2xl leading-snug">{project.summary}</p>
              <dl className="space-y-3">
                <div>
                  <dt className="font-semibold">Type</dt>
                  <dd className="text-muted-foreground">{project.kind}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Status</dt>
                  <dd className="text-muted-foreground">{project.status}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Built with</dt>
                  <dd className="text-muted-foreground">{project.tech.join(', ')}</dd>
                </div>
                {project.url ? (
                  <div>
                    <dt className="sr-only">Website</dt>
                    <dd>
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">
                        Visit {project.name}
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>
        </header>

        <div className="px-5 pt-10 sm:px-12 sm:pt-16 lg:pt-20" style={{ backgroundColor: project.colour }}>
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={1440}
            height={900}
            priority
            className="mx-auto w-full max-w-5xl"
          />
        </div>

        <section className="px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="text-3xl font-bold">The problem</h2>
              <p className="mt-4 text-lg leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">What we built</h2>
              <p className="mt-4 text-lg leading-relaxed">{project.solution}</p>
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-8 lg:pb-24" aria-labelledby="features">
          <div className={`mx-auto grid max-w-6xl gap-14 ${project.phone ? 'md:grid-cols-[minmax(0,1fr)_340px] md:gap-20' : ''}`}>
            <div>
              <h2 id="features" className="text-3xl font-bold">
                What it does
              </h2>
              <dl className="mt-8 border-b border-border">
                {project.features.map((feature) => (
                  <div key={feature.title} className="border-t border-border py-6">
                    <dt className="text-xl font-bold">{feature.title}</dt>
                    <dd className="mt-1 text-lg leading-relaxed text-muted-foreground">{feature.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {project.phone ? (
              <div className="self-start px-12 pt-12" style={{ backgroundColor: project.colour }}>
                <Image src={project.phone.src} alt={project.phone.alt} width={640} height={1385} className="w-full" />
              </div>
            ) : null}
          </div>
        </section>

        {project.moreImages ? (
          <section className="px-5 pb-24 sm:px-8" aria-label={`More screens from ${project.name}`}>
            <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-8">
              {project.moreImages.map((image) => (
                <figure key={image.src}>
                  <Image src={image.src} alt={image.alt} width={1440} height={900} className="w-full border border-border" />
                  <figcaption className="mt-3 text-muted-foreground">{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <ContactBand title="Need something like this?" text={project.ask} />
      </main>
      <Footer />
    </>
  )
}
