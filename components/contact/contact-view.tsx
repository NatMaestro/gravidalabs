'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { PageTitle } from '@/components/page-title'
import { siteConfig, whatsappUrl } from '@/lib/site-config'

const topics = [
  { value: 'business', label: 'A new project' },
  { value: 'training', label: 'Training or learning content' },
  { value: 'partnership', label: 'Working together' },
  { value: 'general', label: 'Something else' },
] as const

type Topic = (typeof topics)[number]['value']

function toTopic(value: string | null): Topic {
  return topics.find((topic) => topic.value === value)?.value ?? 'business'
}

const questions = [
  { q: 'Do you work outside Ghana?', a: 'Yes. We are based in Accra and work remotely with clients anywhere.' },
  {
    q: 'Is my project too small?',
    a: 'Small projects are welcome. Tell us what you need and your rough budget, and we will say honestly whether we are a good fit.',
  },
  { q: 'How soon will you reply?', a: 'Within two business days.' },
]

const inputClass = 'mt-2 block w-full rounded-md border border-input bg-background px-4 py-3 text-base'

function Field({
  label,
  name,
  ...props
}: { label: string; name: string } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name'>) {
  return (
    <label className="block font-semibold">
      {label}
      <input name={name} className={`${inputClass} font-normal`} {...props} />
    </label>
  )
}

export function ContactView() {
  const searchParams = useSearchParams()
  const [topic, setTopic] = useState<Topic>(() => toTopic(searchParams.get('topic')))
  const [status, setStatus] = useState<'idle' | 'sending' | 'error' | 'sent'>('idle')
  const [mailto, setMailto] = useState('')
  const sentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTopic(toTopic(searchParams.get('topic')))
  }, [searchParams])

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus()
  }, [status])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const data = new FormData(e.currentTarget)
    const text = ['message', 'name', 'org', 'phone'].map((key) => String(data.get(key) ?? '')).filter(Boolean)
    setMailto(
      `mailto:${siteConfig.email}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(text.join('\n\n'))}`,
    )
    setStatus('sending')
    try {
      // Netlify Forms receives this. Fields must also be listed in public/__forms.html.
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams([...data].map(([key, value]) => [key, String(value)])).toString(),
      })
      if (!res.ok) throw new Error(`Form submission failed: ${res.status}`)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Header />
      <main>
        <PageTitle title="Tell us what you need built">
          Call, send a WhatsApp message, or fill in the form. We reply within two business days.
        </PageTitle>

        <div className="px-5 pb-24 sm:px-8">
          <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
            {status === 'sent' ? (
              <div ref={sentRef} tabIndex={-1} role="status" className="self-start border-l-4 border-primary pl-6 outline-none">
                <p className="text-2xl font-bold">Thank you. Your message has been sent.</p>
                <p className="mt-3 text-lg text-muted-foreground">
                  We reply within two business days. If you don&apos;t hear from us, email {siteConfig.email}.
                </p>
                <button type="button" onClick={() => setStatus('idle')} className="mt-6 font-semibold text-primary underline underline-offset-4">
                  Send another message
                </button>
              </div>
            ) : (
              <form name="contact" onSubmit={handleSubmit} className="space-y-6">
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="subject" value={`New website enquiry: ${topic}`} />
                <div className="hidden" aria-hidden>
                  <input name="bot-field" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
                </div>

                <label className="block font-semibold">
                  What is it about?
                  <select
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(toTopic(e.target.value))}
                    className={`${inputClass} font-normal`}
                  >
                    {topics.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Your name" name="name" autoComplete="name" required />
                  <Field label="Email" name="email" type="email" autoComplete="email" required />
                  <Field label="Phone or WhatsApp (optional)" name="phone" type="tel" autoComplete="tel" />
                  <Field label="Organization (optional)" name="org" autoComplete="organization" />
                </div>
                <label className="block font-semibold">
                  What do you need?
                  <textarea name="message" required rows={6} className={`${inputClass} font-normal`} />
                </label>
                {topic === 'business' || topic === 'training' ? (
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field label="Budget, a rough guess is fine (optional)" name="budget" />
                    <Field label="When do you need it? (optional)" name="timeline" />
                  </div>
                ) : null}

                {status === 'error' ? (
                  <p role="alert" className="border-l-4 border-destructive pl-4">
                    Your message was not sent. Please try again, or{' '}
                    <a href={mailto} className="font-semibold underline underline-offset-4">
                      send it by email
                    </a>
                    .
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="rounded-md bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground hover:bg-foreground disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}

            <aside className="space-y-12">
              <div>
                <h2 className="text-2xl font-bold">Talk to Nathaniel</h2>
                <ul className="mt-4 space-y-3 text-lg">
                  {siteConfig.phones.map((phone) => (
                    <li key={phone.tel}>
                      <a href={`tel:${phone.tel}`} className="tabular-nums hover:text-primary">
                        {phone.label}
                      </a>
                    </li>
                  ))}
                  {whatsappUrl ? (
                    <li>
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">
                        Message on WhatsApp
                      </a>
                    </li>
                  ) : null}
                  <li>
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                      {siteConfig.email}
                    </a>
                  </li>
                </ul>
                <p className="mt-4 text-muted-foreground">Based in Accra. Visits are by appointment.</p>
              </div>
              <dl className="space-y-6">
                {questions.map((item) => (
                  <div key={item.q}>
                    <dt className="font-bold">{item.q}</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
