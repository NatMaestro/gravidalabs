'use client'

import Link from 'next/link'
import { Calendar, Clock, Search, Sparkles, User } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { blogPosts, categories, getFeaturedPosts } from '@/lib/blog-data'

function PostCard({
  post,
  featured,
}: {
  post: (typeof blogPosts)[number]
  featured?: boolean
}) {
  return (
    <Link href={`/blog/${post.id}`} className="group block h-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
      <article
        className={`flex h-full flex-col rounded-[2rem] border border-border/70 bg-card/65 p-6 shadow-md backdrop-blur-md transition-colors md:p-7 ${
          featured ? 'border-primary/40 md:shadow-primary/15' : 'hover:border-accent/35'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={featured ? 'default' : 'secondary'}>{post.category}</Badge>
          {post.tags?.slice(0, 2).map((t) => (
            <Badge key={t} variant="outline" className="text-[11px] font-normal lowercase">
              {t}
            </Badge>
          ))}
        </div>
        <h3 className="font-display mt-4 flex-grow text-xl font-bold tracking-tight group-hover:text-primary md:text-[1.35rem]">{post.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">{post.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border/60 pt-5 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <User className="size-3.5" aria-hidden /> {post.author}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden />
            {post.readTime} min
          </span>
          <span className="inline-flex items-center gap-1 ml-auto tabular-nums">
            <Calendar className="size-3.5" aria-hidden />
            {new Date(post.date).toLocaleDateString()}
          </span>
        </div>
      </article>
    </Link>
  )
}

export default function BlogPage() {
  const featured = useMemo(() => getFeaturedPosts(), [])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = !selectedCategory || post.category === selectedCategory
    const q = searchQuery.toLowerCase().trim()
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.tags?.some((t) => t.toLowerCase().includes(q))
    return matchesCategory && matchesSearch
  })

  const showFeaturedStripe = featured.length > 0 && !searchQuery.trim() && selectedCategory === null
  const gridPosts = showFeaturedStripe ? filteredPosts.filter((p) => !featured.some((f) => f.id === p.id)) : filteredPosts

  return (
    <>
      <Header />
      <main>
        <header className="border-b border-border/60 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-4xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">Insights</p>
            <h1 className="font-display mt-6 text-balance text-5xl font-extrabold tracking-tight sm:text-6xl">
              Essays from builders—not growth hackers cosplaying architects
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Architecture trade diaries, classroom experiments, ERP integration honesty, pragmatic AI notebooks, cybersecurity posture for teams without seven-figure SOC contracts.
              Read slowly; citations welcome.
            </p>
          </div>
        </header>

        {showFeaturedStripe ? (
          <section className="border-b border-border/60 px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="featured">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <h2 id="featured" className="inline-flex items-center gap-3 font-display text-2xl font-bold">
                <Sparkles className="size-7 text-primary" aria-hidden /> Featured essays
              </h2>
            </div>
            <div className="mx-auto mt-10 grid max-w-7xl gap-8 md:grid-cols-2">
              {featured.map((post) => (
                <PostCard key={post.id} post={post} featured />
              ))}
            </div>
          </section>
        ) : null}

        <section className="border-b border-border/60 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl space-y-6">
            <label className="sr-only" htmlFor="blog-search">
              Search insights
            </label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input
                id="blog-search"
                type="search"
                placeholder="Search engineering, SAP, academy, cybersecurity…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 rounded-[1rem] border-border/70 bg-muted/35 pl-12 text-base backdrop-blur-sm dark:bg-muted/15"
              />
            </div>
            <nav className="flex flex-wrap gap-2" aria-label="Filter by category">
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  !selectedCategory ? 'bg-primary text-primary-foreground' : 'border border-border hover:border-primary/40'
                }`}
              >
                All topics
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    selectedCategory === category ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {category}
                </button>
              ))}
            </nav>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8" aria-label="Articles">
          <div className="mx-auto max-w-7xl">
            {gridPosts.length === 0 ? (
              <p className="text-center text-muted-foreground">Nothing matched—widen filters or tweak search.</p>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {gridPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
