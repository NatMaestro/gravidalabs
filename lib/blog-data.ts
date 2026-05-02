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

export const blogPosts: BlogPost[] = [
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
    author: 'Kemi O.',
    date: '2026-03-02',
    readTime: 9,
    tags: ['backend', 'cloud', 'scalable systems'],
  },
  {
    id: '2',
    featured: true,
    title: 'Teaching engineers to ship: our project-based academy model',
    excerpt:
      'Why we pair curriculum with repositories that mirror messy production constraints—not toy tutorials.',
    content: `Adults learn retention when ambiguity is coached, not eliminated. Our tracks combine code review rituals, infra exercises, 
    and postmortems written in plain language.

This article summarizes how we structure cohorts, mentor ratios, and the rubrics we use to assess readiness for client teams.`,
    category: 'Education',
    author: 'Tunde M.',
    date: '2026-02-20',
    readTime: 7,
    tags: ['engineering training', 'mentorship'],
  },
  {
    id: '3',
    title: 'SAP modernization without ripping out the organisational memory',
    excerpt:
      'A pragmatic path from brownfield ECC to modular services: carve-outs, events, and when not to chase greenfield fantasies.',
    content: `Enterprises tolerate SAP because payroll, inventory, and compliance memories live inside it. We explore integration seams, CDC patterns, 
    and how product teams coexist with centralized ERP timelines without blocking innovation.`,
    category: 'SAP',
    author: 'Amara K.',
    date: '2026-02-08',
    readTime: 11,
    tags: ['SAP consulting', 'enterprise', 'digital transformation'],
  },
  {
    id: '4',
    title: 'LLM copilots in regulated workflows: interfaces that earn trust',
    excerpt:
      'Guardrails aren’t banners—they are retrieval design, deterministic fallbacks, and operator override paths.',
    content: `We share how GravidaLabs prototypes AI-assisted features for operations teams without promising magic. Transparency beats cleverness.`,
    category: 'AI',
    author: 'David O.',
    date: '2026-01-28',
    readTime: 8,
    tags: ['AI solutions', 'product development'],
  },
  {
    id: '5',
    title: 'Security budgeting for startups that skipped the honeymoon phase',
    excerpt:
      'Threat modeling when you ship weekly: minimum viable SOC signals, dependency hygiene, and vendor boundaries.',
    content: `Cybersecurity for fast-moving SaaS outfits is pragmatic tradeoffs—not compliance theatre. Here's our checklist.`,
    category: 'Cybersecurity',
    author: 'Nneka U.',
    date: '2026-01-12',
    readTime: 6,
    tags: ['startup technology', 'security'],
  },
  {
    id: '6',
    title: 'WebSockets at scale for real-time products',
    excerpt:
      'Sticky sessions vs stateless gateways, backpressure signaling, and what we learnt shipping multiplayer sessions.',
    content: `Real-time UX depends on disciplined connection lifecycle management. Practical notes from production.`,
    category: 'Engineering',
    author: 'Jide F.',
    date: '2025-12-18',
    readTime: 10,
    tags: ['real-time', 'web technologies'],
  },
  {
    id: '7',
    title: 'African SaaS exports: localization beyond currency',
    excerpt:
      'Messaging tone, taxation surfaces, offline modes, and support hours that respect multiple timezones.',
    content: `Winning internationally from the continent asks for nuanced product—not translated strings alone.`,
    category: 'Business',
    author: 'Kemi O.',
    date: '2025-12-02',
    readTime: 7,
    tags: ['African technology', 'SaaS'],
  },
  {
    id: '8',
    title: 'Composable learning content for technical onboarding',
    excerpt:
      'How we assemble micro-courses into pathways for institutions adopting digital engineering literacy.',
    content: `Education technology thrives when scaffolding is reusable. Lessons from our LMS collaborations.`,
    category: 'Education',
    author: 'Tunde M.',
    date: '2025-11-15',
    readTime: 5,
    tags: ['EdTech', 'training'],
  },
]

export const categories = Array.from(new Set(blogPosts.map((p) => p.category))).sort()

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((p) => p.featured)
}
