import Image from 'next/image'

import { siteConfig } from '@/lib/site-config'

export function Founder() {
  return (
    <section id="founder" className="scroll-mt-28 px-5 sm:px-8" aria-labelledby="founder-name">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[360px_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <Image
          src="/nathaniel-conduah.webp"
          alt="Nathaniel Conduah"
          width={720}
          height={900}
          className="w-full max-w-[360px] lg:row-span-2"
        />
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
        <dl className="grid gap-x-10 gap-y-6 self-start border-l-4 border-primary pl-6 sm:grid-cols-2">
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
