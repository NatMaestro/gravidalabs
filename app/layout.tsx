import type { Metadata, Viewport } from 'next'
import { Libre_Franklin } from 'next/font/google'

import { ThemeProvider } from '@/components/theme-provider'
import { siteConfig } from '@/lib/site-config'
import './globals.css'

const franklin = Libre_Franklin({
  subsets: ['latin'],
  variable: '--font-franklin',
})

/** Shown when a link is shared on WhatsApp, LinkedIn and so on. Project pages set their own. */
const shareImage = {
  url: '/gravidalabs-share.jpg',
  width: 1200,
  height: 630,
  alt: 'GravidaLabs: software that makes your business easier to run',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: software, websites and training`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name}: software, websites and training`,
    description: siteConfig.description,
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name}: software, websites and training`,
    description: siteConfig.description,
    images: [shareImage],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#121316' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={franklin.variable} suppressHydrationWarning>
      <body className="font-sans min-h-screen bg-background">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
