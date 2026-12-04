import Link from 'next/link'

import { LogoMark } from '@/components/logo-mark'
import { siteConfig, whatsappUrl } from '@/lib/site-config'

/** Closing block used at the end of most pages. Purple from the logo, the same in both themes. */
export function ContactBand({
  title = 'Have something you need built?',
  text = 'Call or message Nathaniel and describe it in your own words. You will get an honest answer about whether we can help.',
  topic = 'business',
}: {
  title?: string
  text?: string
  topic?: 'business' | 'training'
}) {
  return (
    <section className="relative overflow-hidden bg-[#3a0a5e] px-5 py-20 text-white sm:px-8 lg:py-28">
      <LogoMark className="absolute -right-32 top-1/2 hidden h-[130%] w-auto -translate-y-1/2 xl:block" />
      <div className="relative mx-auto max-w-6xl">
        <div className="xl:max-w-[64%]">
          <h2 className="text-balance text-4xl font-bold leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{text}</p>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-4">
            {siteConfig.phones.map((phone) => (
              <a
                key={phone.tel}
                href={`tel:${phone.tel}`}
                className="text-3xl font-bold tabular-nums text-[#fdb827] hover:text-white"
              >
                {phone.label}
              </a>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-4">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-white px-6 py-3.5 font-semibold text-[#3a0a5e] transition-colors hover:bg-[#fdb827]"
              >
                Message on WhatsApp
              </a>
            ) : null}
            <Link
              href={`/contact?topic=${topic}`}
              className="rounded-md border-2 border-white/70 px-6 py-3 font-semibold transition-colors hover:border-white hover:bg-white hover:text-[#3a0a5e]"
            >
              Send a message here
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
