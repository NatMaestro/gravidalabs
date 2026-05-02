import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { Badge } from '@/components/ui/badge'
import { blogPosts } from '@/lib/blog-data'
import { siteConfig } from '@/lib/site-config'

type Props = { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const post = blogPosts.find((p) => p.id === id)
  if (!post) return { title: 'Article' }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} · ${siteConfig.name} Insights`,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params
  const post = blogPosts.find((p) => p.id === id)

  if (!post) notFound()

  const relatedPosts = blogPosts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3)

  return (
    <>
      <Header />
      <main>
        <nav className="border-b border-border/60 px-4 py-6 sm:px-6 lg:px-8" aria-label="Breadcrumb">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-[gap] hover:gap-3"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Back to Insights
            </Link>
          </div>
        </nav>

        <article className="px-4 py-12 sm:px-6 lg:px-8" itemScope itemType="https://schema.org/Article">
          <div className="mx-auto max-w-3xl">
            <header>
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <Badge>{post.category}</Badge>
                {post.tags?.map((t) => (
                  <Badge key={t} variant="outline" className="text-[11px] font-normal">
                    {t}
                  </Badge>
                ))}
              </div>
              <h1 className="font-display mt-6 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl" itemProp="headline">
                {post.title}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground" itemProp="description">
                {post.excerpt}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6 border-b border-border/60 pb-8 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2" itemProp="author" itemScope itemType="https://schema.org/Person">
                  <User className="size-4 text-primary" aria-hidden />
                  <span itemProp="name">{post.author}</span>
                </span>
                <span className="inline-flex items-center gap-2 tabular-nums">
                  <Calendar className="size-4" aria-hidden />
                  <time dateTime={post.date} itemProp="datePublished">
                    {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </time>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-4" aria-hidden />
                  {post.readTime} min read
                </span>
              </div>
            </header>

            <div className="mt-10 max-w-none space-y-6 text-base leading-relaxed text-foreground/90">
              <p itemProp="articleBody">{post.content}</p>
              <h2 className="font-display mt-12 text-2xl font-bold text-foreground">What we want readers to interrogate</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-muted-foreground">
                <li>Where does your architecture paper over social/political debt—not only technical debt?</li>
                <li>Which metrics would cause you to pause a roadmap your board already approved?</li>
                <li>How do junior engineers verify your production claims without needing institutional myth access?</li>
              </ul>
              <h2 className="font-display mt-12 text-2xl font-bold text-foreground">Closing note</h2>
              <p className="text-muted-foreground">
                {siteConfig.name} publishes so practitioners have referenceable language when negotiating scope, risk, and education budgets.
                Cite us, fork our reasoning, disagree loudly—clarity compounds.
              </p>
            </div>
          </div>
        </article>

        {relatedPosts.length > 0 ? (
          <section className="border-t border-border/60 bg-muted/25 px-4 py-20 dark:bg-muted/10 sm:px-6 lg:px-8" aria-labelledby="related">
            <div className="mx-auto max-w-5xl">
              <h2 id="related" className="font-display text-2xl font-bold md:text-3xl">
                Related in {post.category}
              </h2>
              <ul className="mt-10 grid gap-6 md:grid-cols-3">
                {relatedPosts.map((relatedPost) => (
                  <li key={relatedPost.id}>
                    <Link
                      href={`/blog/${relatedPost.id}`}
                      className="group block h-full rounded-2xl border border-border/70 bg-card/80 p-6 transition-colors hover:border-primary/40"
                    >
                      <h3 className="font-display text-lg font-semibold group-hover:text-primary">{relatedPost.title}</h3>
                      <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{relatedPost.excerpt}</p>
                      <p className="mt-4 text-xs text-muted-foreground">
                        {new Date(relatedPost.date).toLocaleDateString()} · {relatedPost.readTime} min
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  )
}
