import Image from 'next/image'
import Link from 'next/link'

import { LogoMark } from '@/components/logo-mark'
import { whatsappUrl } from '@/lib/site-config'

export function HomeHero() {
  return (
    <section className="overflow-hidden px-5 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
        <div>
          <h1 className="text-balance text-5xl font-bold leading-[1.04] sm:text-6xl xl:text-[4.25rem]">
            Software that makes your business easier to run
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted-foreground">
            GravidaLabs builds business systems, websites and apps from Accra, and creates training for institutions. You work directly with the
            person building it.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/contact?topic=business"
              className="inline-flex rounded-md bg-primary px-7 py-4 text-lg font-semibold text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              Tell us about your project
            </Link>
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold underline decoration-primary decoration-2 underline-offset-[6px] hover:text-primary"
              >
                Chat on WhatsApp
              </a>
            ) : null}
          </div>
        </div>

        {/* The logo, large, with real products in front of it */}
        <div className="relative mx-auto aspect-[10/9] w-full max-w-[620px]">
          <LogoMark assemble className="absolute left-[14%] top-0 h-[96%] w-auto" />
          <Link href="/work/hospitalityos" className="absolute bottom-0 left-0 block w-[70%] transition-transform duration-300 hover:-translate-y-1.5">
            <Image
              src="/work/hospitalityos-till.webp"
              alt="HospitalityOS, a till for bars and restaurants"
              width={1440}
              height={900}
              priority
              className="w-full rounded-md shadow-[0_18px_40px_rgb(0_0_0/0.35)] ring-1 ring-white/20"
            />
          </Link>
          <Link
            href="/work/flocktend"
            className="absolute bottom-[5%] right-0 block aspect-[9/16] w-[25%] overflow-hidden rounded-md bg-white shadow-[0_18px_40px_rgb(0_0_0/0.35)] transition-transform duration-300 hover:-translate-y-1.5"
          >
            <Image src="/work/flocktend-phone.webp" alt="Flocktend, a church management system, on a phone" width={640} height={1385} priority className="w-full" />
          </Link>
        </div>
      </div>
    </section>
  )
}
