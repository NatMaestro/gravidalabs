'use client'

import { useSearchParams } from 'next/navigation'
import { MapPin, MessageCircle, Send } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { siteConfig, whatsappUrl } from '@/lib/site-config'

const tabTopics = ['general', 'business', 'partnership', 'training'] as const
export type InquiryTab = (typeof tabTopics)[number]

function normalizeTopic(value: string | null): InquiryTab {
  const v = (value ?? '').toLowerCase()
  if (tabTopics.includes(v as InquiryTab)) return v as InquiryTab
  return 'general'
}

type FormKeys = 'name' | 'email' | 'phone' | 'message' | 'org' | 'role' | 'budget' | 'timeline'

const emptyForm: Record<FormKeys, string> = {
  name: '',
  email: '',
  phone: '',
  message: '',
  org: '',
  role: '',
  budget: '',
  timeline: '',
}

function InquiryForm({
  tabId,
  fields,
  onSuccess,
}: {
  tabId: InquiryTab
  fields: readonly FormKeys[]
  onSuccess: () => void
}) {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const data = new FormData(e.currentTarget)
    setStatus('sending')
    try {
      // Netlify Forms receives this. Fields must also be listed in public/__forms.html.
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams([...data].map(([key, value]) => [key, String(value)])).toString(),
      })
      if (!res.ok) throw new Error(`Form submission failed: ${res.status}`)
      onSuccess()
    } catch {
      setStatus('error')
    }
  }

  const mailtoFallback = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(
    [form.message, form.name, form.org, form.phone].filter(Boolean).join('\n\n'),
  )}`

  return (
    <form name="contact" onSubmit={handleSubmit} className="grid gap-5">
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="subject" value={`New website enquiry: ${tabId}`} />
      <input type="hidden" name="topic" value={tabId} />
      <div className="hidden" aria-hidden>
        <input name="bot-field" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
      </div>
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
        <div>
          <Label htmlFor={`name-${tabId}`}>Name</Label>
          <Input id={`name-${tabId}`} name="name" autoComplete="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 rounded-xl" />
        </div>
        <div>
          <Label htmlFor={`email-${tabId}`}>Email</Label>
          <Input
            id={`email-${tabId}`}
            name="email"
            autoComplete="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5 rounded-xl"
          />
        </div>
      </div>
      <div>
        <Label htmlFor={`phone-${tabId}`}>Phone or WhatsApp (optional)</Label>
        <Input
          id={`phone-${tabId}`}
          name="phone"
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="mt-1.5 rounded-xl"
        />
      </div>
      {fields.includes('org') ? (
        <div>
          <Label htmlFor={`org-${tabId}`}>Organization</Label>
          <Input id={`org-${tabId}`} name="org" autoComplete="organization" value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} className="mt-1.5 rounded-xl" />
        </div>
      ) : null}
      {fields.includes('role') ? (
        <div>
          <Label htmlFor={`role-${tabId}`}>Role</Label>
          <Input id={`role-${tabId}`} name="role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="mt-1.5 rounded-xl" />
        </div>
      ) : null}
      {fields.includes('budget') ? (
        <div>
          <Label htmlFor={`budget-${tabId}`}>Budget (a rough guess is fine)</Label>
          <Input id={`budget-${tabId}`} name="budget" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="mt-1.5 rounded-xl" />
        </div>
      ) : null}
      {fields.includes('timeline') ? (
        <div>
          <Label htmlFor={`timeline-${tabId}`}>When do you need it?</Label>
          <Input id={`timeline-${tabId}`} name="timeline" value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })} className="mt-1.5 rounded-xl" />
        </div>
      ) : null}
      <div>
        <Label htmlFor={`msg-${tabId}`}>Message</Label>
        <Textarea
          id={`msg-${tabId}`}
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1.5 rounded-xl"
        />
      </div>
      {status === 'error' ? (
        <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
          Your message was not sent. Please try again, or{' '}
          <a href={mailtoFallback} className="font-semibold underline underline-offset-4">
            send it by email
          </a>
          .
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground hover:opacity-95 disabled:opacity-60"
      >
        <Send className="size-4" aria-hidden />
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}

export function ContactView() {
  const searchParams = useSearchParams()
  const [tab, setTab] = useState<InquiryTab>('general')
  const [submitted, setSubmitted] = useState(false)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (submitted) successRef.current?.focus()
  }, [submitted])

  useEffect(() => {
    setTab(normalizeTopic(searchParams.get('topic')))
  }, [searchParams])

  return (
    <>
      <Header />
      <main>
        <section className="border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-4xl">
            <h1 className="font-display text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">Tell us what you need built</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Send us a short message about your project. We reply within two business days.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.42fr_minmax(0,1fr)]">
            <aside className="order-last space-y-8 lg:order-none rounded-[2rem] border border-border/70 bg-muted/35 p-8 dark:bg-muted/10 lg:sticky lg:top-28 lg:self-start">
              <div>
                <h2 className="font-display text-xl font-semibold">Contact details</h2>
                <p className="mt-4 text-sm text-muted-foreground">
                  <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary hover:underline">
                    {siteConfig.email}
                  </a>
                  {siteConfig.phones.map((phone) => (
                    <a key={phone.tel} href={`tel:${phone.tel}`} className="mt-3 block hover:text-foreground">
                      {phone.label}
                    </a>
                  ))}
                </p>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-secondary-foreground hover:opacity-95"
                  >
                    <MessageCircle className="size-4" aria-hidden />
                    Chat on WhatsApp
                  </a>
                ) : null}
              </div>
              <div className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                <p className="text-sm text-muted-foreground">{siteConfig.location}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Social</h3>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <li>
                    <a href={siteConfig.social.linkedin} className="text-muted-foreground hover:text-foreground">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href={siteConfig.social.twitter} className="text-muted-foreground hover:text-foreground">
                      X · Twitter
                    </a>
                  </li>
                </ul>
              </div>
            </aside>

            <div>
              {submitted ? (
                <div
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                  className="scroll-mt-28 rounded-[2rem] border border-green-600/35 bg-green-600/10 p-8 text-green-950 dark:bg-green-500/15 dark:text-green-100"
                >
                  <p className="font-semibold">Thank you. Your message has been sent.</p>
                  <p className="mt-2 text-sm opacity-90">
                    We reply within two business days. If you don't hear from us, email {siteConfig.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-bold text-green-900 underline-offset-4 hover:underline dark:text-green-50"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
              <Tabs value={tab} onValueChange={(v) => setTab(normalizeTopic(v))} className="w-full gap-8">
                <TabsList className="flex h-auto w-full flex-wrap justify-start gap-2 rounded-[1rem] bg-muted/35 p-2 dark:bg-muted/15">
                  <TabsTrigger value="general" className="rounded-xl px-4">
                    General
                  </TabsTrigger>
                  <TabsTrigger value="business" className="rounded-xl px-4">
                    New project
                  </TabsTrigger>
                  <TabsTrigger value="partnership" className="rounded-xl px-4">
                    Partnership
                  </TabsTrigger>
                  <TabsTrigger value="training" className="rounded-xl px-4">
                    Training
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="general" className="rounded-[2rem] border border-border/70 bg-card/60 p-6 md:p-8">
                  <InquiryForm tabId="general" fields={['name', 'email', 'org', 'message']} onSuccess={() => setSubmitted(true)} />
                </TabsContent>
                <TabsContent value="business" className="rounded-[2rem] border border-border/70 bg-card/60 p-6 md:p-8">
                  <InquiryForm
                    tabId="business"
                    fields={['name', 'email', 'org', 'role', 'budget', 'timeline', 'message']}
                    onSuccess={() => setSubmitted(true)}
                  />
                </TabsContent>
                <TabsContent value="partnership" className="rounded-[2rem] border border-border/70 bg-card/60 p-6 md:p-8">
                  <InquiryForm tabId="partnership" fields={['name', 'email', 'org', 'role', 'message']} onSuccess={() => setSubmitted(true)} />
                </TabsContent>
                <TabsContent value="training" className="rounded-[2rem] border border-border/70 bg-card/60 p-6 md:p-8">
                  <InquiryForm tabId="training" fields={['name', 'email', 'org', 'timeline', 'message']} onSuccess={() => setSubmitted(true)} />
                </TabsContent>
              </Tabs>
              )}

              {!submitted ? (
                <Accordion type="single" collapsible className="mt-12 w-full">
                  <h2 className="font-display mb-4 text-2xl font-bold">Common questions</h2>
                  {[
                    {
                      id: 'global',
                      q: 'Do you work outside Ghana?',
                    a: 'Yes. We are based in Accra and work remotely with clients anywhere.',
                    },
                    {
                      id: 'size',
                      q: 'Is my project too small?',
                      a: 'Small projects are welcome. Tell us what you need and your rough budget, and we will say honestly whether we are a good fit.',
                    },
                    {
                      id: 'speed',
                      q: 'How soon will you reply?',
                      a: 'Within two business days.',
                    },
                  ].map((item) => (
                    <AccordionItem key={item.id} value={item.id} className="border-border/70">
                      <AccordionTrigger className="text-left font-semibold">{item.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : null}
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 px-4 pb-24 sm:px-6 lg:px-8" aria-label="Studio map">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border/70 shadow-lg">
            <iframe
              title="Approximate Greater Accra map for studio context"
              className="h-[320px] w-full grayscale-[0.3] contrast-[1.03] dark:invert-[0.06]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.302%2C5.527%2C-0.068%2C5.689&layer=mapnik"
            />
          </div>
          <p className="mx-auto mt-4 max-w-6xl text-center text-xs text-muted-foreground">
            We are based in Accra. Visits are by appointment.
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
