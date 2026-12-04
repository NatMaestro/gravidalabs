import type { Metadata } from 'next'

/**
 * The articles are still short drafts, so they are kept out of search, the menu and the sitemap.
 * When full articles are ready: delete this file, then add /blog to header.tsx and sitemap.ts.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: true },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
