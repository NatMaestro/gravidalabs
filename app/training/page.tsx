import type { Metadata } from 'next'
import Link from 'next/link'

import { FadeInView } from '@/components/fade-in-view'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Training and learning content for institutions',
  description: `${siteConfig.name} designs courses, learning materials and training programs for schools, companies and organizations, using instructional design.`,
}

const offers = [
  {
    title: 'Course and curriculum design',
    copy: 'We turn what you need people to learn into clear goals, a course outline, and lessons in a sensible order.',
  },
  {
    title: 'Educational content creation',
    copy: 'Lesson notes, slides, activities, guides and assessments, written for the people who will use them.',
  },
  {
    title: 'Institutional training programs',
    copy: 'A program planned around your staff or students, their level, and the time you have.',
  },
  {
    title: 'Learning websites and tools',
    copy: 'Because we also build software, we can put your course online and build the tools around it.',
  },
]

const steps = [
  { title: 'Understand your learners', copy: 'Who they are, what they know now, and what they need to be able to do.' },
  { title: 'Plan the learning', copy: 'You approve the goals and outline before any content is made.' },
  { title: 'Create the materials', copy: 'You review the first lesson early, so changes are easy to make.' },
  { title: 'Deliver and improve', copy: 'We check what learners understood and fix the parts that did not work.' },
]

export default function TrainingPage() {
  return (
    <>
      <Header />
      <main>
        <header className="border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <h1 className="font-display max-w-4xl text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">
              Training people can put to use
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              We design courses, learning materials and training programs for schools, companies and organizations, backed by experience in
              instructional design and educational content creation.
            </p>
            <Link
              href="/contact?topic=training"
              className="mt-10 inline-flex rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground hover:opacity-95"
            >
              Ask about training
            </Link>
          </div>
        </header>

        <section className="px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="offers">
          <div className="mx-auto max-w-6xl">
            <h2 id="offers" className="font-display text-3xl font-bold md:text-4xl">
              What we can do for you
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {offers.map((offer) => (
                <FadeInView key={offer.title}>
                  <article className="h-full rounded-3xl border border-border/70 bg-card/70 p-8">
                    <h3 className="font-display text-xl font-semibold">{offer.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{offer.copy}</p>
                  </article>
                </FadeInView>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 bg-muted/25 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="steps">
          <div className="mx-auto max-w-6xl">
            <h2 id="steps" className="font-display text-3xl font-bold md:text-4xl">
              How it works
            </h2>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="font-display text-2xl font-bold text-primary">{index + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground">{step.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
