import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ContactView } from '@/components/contact/contact-view'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Contact partnerships, projects & academy',
  description: `Reach ${siteConfig.name} for business inquiries, SAP diagnostics, alliances, academy licensing, newsletter—${siteConfig.email}.`,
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
