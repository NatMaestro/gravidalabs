import type { Metadata } from 'next'

import { ContactBand } from '@/components/contact-band'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { PageTitle } from '@/components/page-title'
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
        <PageTitle title="Training people can put to use">
          We design courses, learning materials and training programs for schools, companies and organizations, backed by experience in
          instructional design and educational content creation.
        </PageTitle>

        <section className="px-5 pb-20 sm:px-8" aria-label="What we can do for you">
          <dl className="mx-auto max-w-6xl border-b border-border">
            {offers.map((offer) => (
              <div key={offer.title} className="grid gap-2 border-t border-border py-8 first:border-t-0 first:pt-0 md:grid-cols-2 md:gap-10">
                <dt className="text-2xl font-bold">{offer.title}</dt>
                <dd className="text-lg leading-relaxed text-muted-foreground">{offer.copy}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="px-5 pb-24 sm:px-8" aria-labelledby="steps">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-10">
            <h2 id="steps" className="text-3xl font-bold sm:text-4xl">
              How it works
            </h2>
            <ol className="list-decimal space-y-5 pl-6 text-lg leading-relaxed">
              {steps.map((step) => (
                <li key={step.title} className="pl-2">
                  <strong className="font-semibold">{step.title}.</strong> <span className="text-muted-foreground">{step.copy}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ContactBand
          title="Planning a course or training?"
          text="Call or message Nathaniel. Say who needs to learn, and what they should be able to do afterwards."
          topic="training"
        />
      </main>
      <Footer />
    </>
  )
}
