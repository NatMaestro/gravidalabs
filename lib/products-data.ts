export type ProductCategory =
  | 'Platform'
  | 'Consumer'
  | 'Faith & Community'
  | 'Beauty & Services'
  | 'Infrastructure'
  | 'Coming soon'

export interface EcosystemProduct {
  slug: string
  name: string
  tagline: string
  category: ProductCategory
  description: string
  highlights: string[]
  /** Accent for cards: tailwind gradient direction + colors */
  accent: string
  status: 'Live' | 'Beta' | 'In development'
}

export const ecosystemProducts: EcosystemProduct[] = [
  {
    slug: 'draught',
    name: 'Draught Game Platform',
    tagline: 'Real-time play, fair matchmaking, and live tournaments.',
    category: 'Platform',
    description:
      'A modern multiplayer platform for strategy gaming with low-latency sessions, ranked play, and observability built in from day one.',
    highlights: ['WebSockets & real-time sync', 'Anti-abuse signals', 'Modular game services'],
    accent: 'from-amber-500/25 via-orange-500/10 to-transparent',
    status: 'Live',
  },
  {
    slug: 'bitedrop',
    name: 'Bitedrop',
    tagline: 'Ordering and logistics without the fragile glue code.',
    category: 'Consumer',
    description:
      'Food and retail experiences with dependable checkout flows, rider routing hooks, and payment resilience for high-volume days.',
    highlights: ['Mobile-first UX', 'Payment orchestration', 'Operations dashboards'],
    accent: 'from-emerald-500/25 via-teal-500/10 to-transparent',
    status: 'Live',
  },
  {
    slug: 'faithflow360',
    name: 'FaithFlow360',
    tagline: 'Community operations with privacy and clarity.',
    category: 'Faith & Community',
    description:
      'Digital infrastructure for congregations: events, giving, pastoral care tooling, and member journeys—secure, multilingual, humane.',
    highlights: ['Role-based access', 'Audit-friendly records', 'Offline-tolerant UX'],
    accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
    status: 'Beta',
  },
  {
    slug: 'beauty-nail-tech',
    name: 'Beauty Nail Tech Booking',
    tagline: 'Salon scheduling that respects stylists and clients.',
    category: 'Beauty & Services',
    description:
      'Booking, deposits, and client history for nail and beauty studios—designed to reduce no-shows and speed up front-desk work.',
    highlights: ['Calendar intelligence', 'Automated reminders', 'Retail add-ons'],
    accent: 'from-rose-500/25 via-pink-500/10 to-transparent',
    status: 'Live',
  },
  {
    slug: 'nova-hymnal',
    name: 'Nova Hymnal',
    tagline: 'Digital hymnody with acoustics-aware presentation.',
    category: 'Faith & Community',
    description:
      'Sheet music, lyrical projection, and service planning in one toolchain for music directors and technicians.',
    highlights: ['Responsive layouts', 'Setlist versioning', 'Print & stage modes'],
    accent: 'from-sky-500/25 via-cyan-500/10 to-transparent',
    status: 'Live',
  },
  {
    slug: 'autrifix',
    name: 'AutriFix',
    tagline: 'Maintenance intelligence for fleets and workshops.',
    category: 'Infrastructure',
    description:
      'Work orders, parts traceability, and technician workflows with clear SLAs—not another shelf-ware ERP bolt-on.',
    highlights: ['Asset history graph', 'Supplier integrations', 'Field-ready PWA'],
    accent: 'from-lime-500/20 via-yellow-500/10 to-transparent',
    status: 'In development',
  },
]

export const futureProductPlaceholder = {
  title: 'Next product lane',
  description:
    'We incubate product ideas with the same rigor we apply to client systems: clear architecture, measurable risk, and honest roadmaps. Partner with us to co-build.',
}
