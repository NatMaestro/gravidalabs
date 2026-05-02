import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <p className="font-display text-8xl font-black text-primary/20">404</p>
            <h1 className="font-display mt-2 text-4xl font-bold text-foreground">This route is not compiled</h1>
            <p className="mt-4 text-muted-foreground">Verify the URL—or return to engineering home base.</p>
            <Link
              href="/"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-95"
            >
              Back to home
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
