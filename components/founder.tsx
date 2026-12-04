import Image from 'next/image'

/** Save a portrait in public/ (about 800×800) and set its path here, e.g. '/nathaniel-conduah.jpg'. */
const photo: string | null = null

export function Founder() {
  return (
    <section id="founder" className="scroll-mt-28 border-t border-border/60 px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="founder-name">
      <div className={`mx-auto grid max-w-6xl gap-12 ${photo ? 'md:grid-cols-[320px_minmax(0,1fr)]' : ''}`}>
        {photo ? <Image src={photo} alt="Nathaniel Conduah" width={800} height={800} className="w-full rounded-3xl object-cover" /> : null}
        <div className="max-w-3xl">
          <h2 id="founder-name" className="font-display text-3xl font-bold md:text-4xl">
            Nathaniel Conduah
          </h2>
          <p className="mt-2 text-lg font-medium text-primary">Founder and full stack software engineer</p>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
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
      </div>
    </section>
  )
}
