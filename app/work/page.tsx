import type { Metadata } from 'next'

import { ContactBand } from '@/components/contact-band'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { PageTitle } from '@/components/page-title'
import { WorkPanel } from '@/components/work-panel'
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
        <PageTitle title="Our work">Open a project to see the problem it solves and how it works.</PageTitle>
        <div className="px-5 pb-24 sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-20">
            {workProjects.map((project, index) => (
              <WorkPanel key={project.slug} project={project} wide priority={index === 0} />
            ))}
          </div>
        </div>
        <ContactBand />
      </main>
      <Footer />
    </>
  )
}
