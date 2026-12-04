export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  date: string
  readTime: number
  image?: string
  tags?: string[]
  featured?: boolean
}

const posts: Omit<BlogPost, 'readTime'>[] = [
  {
    id: '1',
    featured: true,
    title: 'Designing backends that survive unpredictable African connectivity',
    excerpt:
      'Queue-first patterns, graceful degradation, and observability staples for teams shipping cloud systems where networks vary block by block.',
    content: `When latency and packet loss fluctuate hourly, naive request/response architectures fail silently. At GravidaLabs we prioritize idempotent handlers, resilient workers, 
    and dashboards that expose reality—not vanity metrics.

We walk through backoff strategies, transactional outboxes, and how to reason about SLA ranges when GSM fallback is normal for part of your user base.`,
    category: 'Software Architecture',
    author: 'GravidaLabs',
    date: '2026-03-02',
    tags: ['backend', 'cloud', 'scalable systems'],
  },
  {
    id: '4',
    title: 'LLM copilots in regulated workflows: interfaces that earn trust',
    excerpt:
      'Guardrails aren’t banners—they are retrieval design, deterministic fallbacks, and operator override paths.',
    content: `We share how GravidaLabs prototypes AI-assisted features for operations teams without promising magic. Transparency beats cleverness.`,
    category: 'AI',
    author: 'GravidaLabs',
    date: '2026-01-28',
    tags: ['AI solutions', 'product development'],
  },
  {
    id: '5',
    title: 'Security budgeting for startups that skipped the honeymoon phase',
    excerpt:
      'Threat modeling when you ship weekly: minimum viable SOC signals, dependency hygiene, and vendor boundaries.',
    content: `Cybersecurity for fast-moving SaaS outfits is pragmatic tradeoffs—not compliance theatre. Here's our checklist.`,
    category: 'Cybersecurity',
    author: 'GravidaLabs',
    date: '2026-01-12',
    tags: ['startup technology', 'security'],
  },
  {
    id: '6',
    title: 'WebSockets at scale for real-time products',
    excerpt:
      'Sticky sessions vs stateless gateways, backpressure signaling, and what we learnt shipping multiplayer sessions.',
    content: `Real-time UX depends on disciplined connection lifecycle management. Practical notes from production.`,
    category: 'Engineering',
    author: 'GravidaLabs',
    date: '2025-12-18',
    tags: ['real-time', 'web technologies'],
  },
  {
    id: '7',
    title: 'African SaaS exports: localization beyond currency',
    excerpt:
      'Messaging tone, taxation surfaces, offline modes, and support hours that respect multiple timezones.',
    content: `Winning internationally from the continent asks for nuanced product—not translated strings alone.`,
    category: 'Business',
    author: 'GravidaLabs',
    date: '2025-12-02',
    tags: ['African technology', 'SaaS'],
  },
]

/** Reading time comes from the actual text (about 200 words a minute). */
export const blogPosts: BlogPost[] = posts.map((post) => ({
  ...post,
  readTime: Math.max(1, Math.ceil(post.content.trim().split(/\s+/).length / 200)),
}))

export const categories = Array.from(new Set(blogPosts.map((p) => p.category))).sort()

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((p) => p.featured)
}
