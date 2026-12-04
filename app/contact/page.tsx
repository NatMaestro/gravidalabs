import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ContactView } from '@/components/contact/contact-view'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Contact us about your project',
  description: `Tell ${siteConfig.name} what you need built. Send a message or email ${siteConfig.email}.`,
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm text-muted-foreground">
          Loading contact…
        </div>
      }
    >
      <ContactView />
    </Suspense>
  )
}
