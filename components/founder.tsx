import Image from 'next/image'

import { siteConfig } from '@/lib/site-config'

/** Save a portrait in public/ (about 800×800) and set its path here, e.g. '/nathaniel-conduah.jpg'. */
const photo: string | null = null

export function Founder() {
  return (
    <section id="founder" className="scroll-mt-28 px-5 sm:px-8" aria-labelledby="founder-name">
      <div className={`mx-auto grid max-w-6xl gap-12 ${photo ? 'lg:grid-cols-[300px_minmax(0,1fr)_240px]' : 'lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-20'}`}>
        {photo ? <Image src={photo} alt="Nathaniel Conduah" width={800} height={800} className="w-full object-cover" /> : null}
        <div className="max-w-3xl">
          <h2 id="founder-name" className="text-3xl font-bold sm:text-4xl">
            Nathaniel Conduah
          </h2>
          <p className="mt-2 text-lg font-semibold">Founder and full stack software engineer</p>
          <div className="mt-6 space-y-5 text-lg leading-relaxed">
            <p>
              I have been building software for more than seven years. Full stack means I handle the whole job: the screens your customers and
              staff use, the system and database behind them, and getting it all online.
            </p>
            <p>
              My recent work includes a church management system, a till and stock system for bars and restaurants, a beauty booking
              website and a roadside assistance app. They look different, but each one had to be simple to use, work well on a phone, and fit how people in Ghana really pay
              and work.
            </p>
            <p>
              I also work in instructional design and educational content creation. That helps me build software that is easy to learn, and it
              means I can plan your training as well as your system.
            </p>
            <p>When you contact GravidaLabs, you are talking to me. I will be the one asking about your business, and the one building the answer.</p>
          </div>
        </div>
        <dl className="space-y-6 self-start border-l-4 border-primary pl-6">
          <div>
            <dt className="font-bold">Experience</dt>
            <dd className="mt-1 text-muted-foreground">More than seven years</dd>
          </div>
          <div>
            <dt className="font-bold">Based in</dt>
            <dd className="mt-1 text-muted-foreground">Accra, working remotely worldwide</dd>
          </div>
          <div>
            <dt className="font-bold">Builds with</dt>
            <dd className="mt-1 text-muted-foreground">React, Next.js, TypeScript, Django and PostgreSQL</dd>
          </div>
          <div>
            <dt className="font-bold">Also does</dt>
            <dd className="mt-1 text-muted-foreground">Instructional design and educational content</dd>
          </div>
          <div>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-primary decoration-2 underline-offset-[6px] hover:text-primary"
            >
              GravidaLabs on LinkedIn
            </a>
          </div>
        </dl>
      </div>
    </section>
  )
}
