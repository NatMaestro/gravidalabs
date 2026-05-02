'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { MapPin, Send } from 'lucide-react'
import { useEffect, useState } from 'react'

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
import { siteConfig } from '@/lib/site-config'

const tabTopics = ['general', 'business', 'partnership', 'training', 'sap'] as const
export type InquiryTab = (typeof tabTopics)[number]

function normalizeTopic(value: string | null): InquiryTab {
  const v = (value ?? '').toLowerCase()
  if (tabTopics.includes(v as InquiryTab)) return v as InquiryTab
  return 'general'
}

type FormKeys = 'name' | 'email' | 'message' | 'org' | 'role' | 'budget' | 'timeline'

const emptyForm: Record<FormKeys, string> = {
  name: '',
  email: '',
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

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
        <div>
          <Label htmlFor={`name-${tabId}`}>Name</Label>
          <Input id={`name-${tabId}`} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 rounded-xl" />
        </div>
        <div>
          <Label htmlFor={`email-${tabId}`}>Email</Label>
          <Input
            id={`email-${tabId}`}
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5 rounded-xl"
          />
        </div>
      </div>
      {fields.includes('org') ? (
        <div>
          <Label htmlFor={`org-${tabId}`}>Organization</Label>
          <Input id={`org-${tabId}`} value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} className="mt-1.5 rounded-xl" />
        </div>
      ) : null}
      {fields.includes('role') ? (
        <div>
          <Label htmlFor={`role-${tabId}`}>Role</Label>
          <Input id={`role-${tabId}`} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="mt-1.5 rounded-xl" />
        </div>
      ) : null}
      {fields.includes('budget') ? (
        <div>
          <Label htmlFor={`budget-${tabId}`}>Budget band (honest guesses welcome)</Label>
          <Input id={`budget-${tabId}`} value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="mt-1.5 rounded-xl" />
        </div>
      ) : null}
      {fields.includes('timeline') ? (
        <div>
          <Label htmlFor={`timeline-${tabId}`}>Timeline urgency</Label>
          <Input id={`timeline-${tabId}`} value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })} className="mt-1.5 rounded-xl" />
        </div>
      ) : null}
      <div>
        <Label htmlFor={`msg-${tabId}`}>Message</Label>
        <Textarea
          id={`msg-${tabId}`}
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1.5 rounded-xl"
        />
      </div>
      <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground hover:opacity-95">
        <Send className="size-4" aria-hidden />
        Send message
      </button>
    </form>
  )
}

export function ContactView() {
  const searchParams = useSearchParams()
  const [tab, setTab] = useState<InquiryTab>('general')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setTab(normalizeTopic(searchParams.get('topic')))
  }, [searchParams])

  return (
    <>
      <Header />
      <main>
        <section className="border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-4xl">
            <h1 className="font-display text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">Contact & partnerships desk</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Route inquiries to the right facilitation pod—engineering sales, alliances, academy licensing, SAP diagnostics. Transparent response windows; no scripted autoresponder novels.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.42fr_minmax(0,1fr)]">
            <aside className="space-y-8 rounded-[2rem] border border-border/70 bg-muted/35 p-8 dark:bg-muted/10 lg:sticky lg:top-28 lg:self-start">
              <div>
                <h2 className="font-display text-xl font-semibold">Direct coordinates</h2>
                <p className="mt-4 text-sm text-muted-foreground">
                  <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary hover:underline">
                    {siteConfig.email}
                  </a>
                  <span className="mt-4 block">{siteConfig.phone}</span>
                </p>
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
                    <a href={siteConfig.social.github} className="text-muted-foreground hover:text-foreground">
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a href={siteConfig.social.twitter} className="text-muted-foreground hover:text-foreground">
                      X · Twitter
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-border/60 bg-background/60 p-5 dark:bg-background/20">
                <h3 className="text-sm font-semibold">Insights newsletter</h3>
                <p className="mt-2 text-xs text-muted-foreground">Wire fields to your ESP in production—the UI honours intent consent.</p>
                <Label htmlFor="nl" className="sr-only">
                  Email address
                </Label>
                <Input id="nl" type="email" placeholder="you@organization.com" className="mt-3 rounded-xl" />
                <button type="button" className="mt-3 w-full rounded-xl bg-secondary py-3 text-xs font-bold text-secondary-foreground">
                  Subscribe (placeholder)
                </button>
              </div>
              <Link href="/blog" className="inline-block text-xs font-semibold text-primary underline-offset-4 hover:underline">
                Prefer essays first →
              </Link>
            </aside>

            <div>
              {submitted ? (
                <div className="rounded-[2rem] border border-green-600/35 bg-green-600/10 p-8 text-green-950 dark:bg-green-500/15 dark:text-green-100">
                  <p className="font-semibold">Message received.</p>
                  <p className="mt-2 text-sm opacity-90">
                    This prototype simulates submission. Wire to CRM or transactional email—in production we respond within two business days.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-bold text-green-900 underline-offset-4 hover:underline dark:text-green-50"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
              <Tabs value={tab} onValueChange={(v) => setTab(normalizeTopic(v))} className="w-full gap-8">
                <TabsList className="flex h-auto w-full flex-wrap justify-start gap-2 rounded-[1rem] bg-muted/35 p-2 dark:bg-muted/15">
                  <TabsTrigger value="general" className="rounded-xl px-4">
                    General
                  </TabsTrigger>
                  <TabsTrigger value="business" className="rounded-xl px-4">
                    Project / business
                  </TabsTrigger>
                  <TabsTrigger value="partnership" className="rounded-xl px-4">
                    Partnership
                  </TabsTrigger>
                  <TabsTrigger value="training" className="rounded-xl px-4">
                    Academy
                  </TabsTrigger>
                  <TabsTrigger value="sap" className="rounded-xl px-4">
                    SAP advisory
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
                <TabsContent value="sap" className="rounded-[2rem] border border-border/70 bg-card/60 p-6 md:p-8">
                  <InquiryForm tabId="sap" fields={['name', 'email', 'org', 'timeline', 'message']} onSuccess={() => setSubmitted(true)} />
                </TabsContent>
              </Tabs>
              )}

              {!submitted ? (
                <Accordion type="single" collapsible className="mt-12 w-full">
                  <h2 className="font-display mb-4 text-2xl font-bold">Operational FAQs</h2>
                  {[
                    {
                      id: 'global',
                      q: 'Do you work outside Ghana?',
                    a: `Yes — ${siteConfig.name} staffs hybrid squads across Europe, North America, and the rest of Africa while keeping our Ghanaian operational empathy and time-zone overlap central.`,
                    },
                    {
                      id: 'size',
                      q: 'Minimum engagement sizes?',
                      a: 'We prefer clarity over ticket counts. Small scoped audits or academy pilots work when political air cover exists on your side—say so candidly in the form.',
                    },
                    {
                      id: 'speed',
                      q: 'How fast is first response?',
                      a: 'Two business days for thoughtful routing; SAP inquiries often receive same-week architecture triage when attachments are parse-friendly.',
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
            Map shows Greater Accra context for our Ghana base; onsite visits by appointment after intake—not a walk-in storefront.
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
