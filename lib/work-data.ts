export interface WorkImage {
  src: string
  alt: string
  caption?: string
}

export interface WorkProject {
  slug: string
  name: string
  kind: string
  status: string
  summary: string
  /** Public link. Leave out when there is nothing public to visit. */
  url?: string
  /** Solid colour behind the project's screenshots, taken from its own branding. */
  colour: string
  cover: WorkImage
  /** 1200×630 JPG used when the page is shared on WhatsApp, LinkedIn and so on. */
  shareImage: string
  problem: string
  solution: string
  features: { title: string; detail: string }[]
  phone?: WorkImage
  moreImages?: WorkImage[]
  tech: string[]
  /** Finishes the sentence "Need something like this?" */
  ask: string
}

/** Only list real projects, and only facts that can be checked. */
export const workProjects: WorkProject[] = [
  {
    slug: 'flocktend',
    colour: '#f6b81f',
    name: 'Flocktend',
    kind: 'Church management system',
    status: 'In use at a pilot church in Ghana',
    summary: 'Members, tithes and offerings, events and announcements in one system, made for churches in Ghana.',
    url: 'https://flocktend.com/',
    cover: {
      src: '/work/flocktend-home.webp',
      alt: 'Flocktend home page with an example church dashboard showing members, giving by week and upcoming events',
    },
    shareImage: '/work/flocktend-share.jpg',
    problem:
      'Many church offices keep members in a notebook, giving in a spreadsheet and announcements in WhatsApp groups. It is hard to see who has joined, what has been given, or who still needs a follow-up.',
    solution:
      'Flocktend puts those records in one place. Each church gets its own web address and its records are kept separate from every other church. Leaders decide who can see and change what.',
    features: [
      { title: 'Members and families', detail: 'One directory for the congregation. New people can apply to join from the church website.' },
      { title: 'Tithes, offerings and pledges', detail: 'Giving is recorded as it comes in, with clear totals by week and month.' },
      { title: 'Events and announcements', detail: 'Leaders choose which notices also appear on the church website.' },
      { title: 'Roles and permissions', detail: 'The head pastor, the finance team and the ushers each see only what they should.' },
    ],
    phone: { src: '/work/flocktend-phone.webp', alt: 'Flocktend home page on a phone' },
    tech: ['React', 'TypeScript', 'Django', 'PostgreSQL'],
    ask: 'We can build a system for your members, students or customers.',
  },
  {
    slug: 'hospitalityos',
    colour: '#2358d8',
    name: 'HospitalityOS',
    kind: 'Till and back office for bars and restaurants',
    status: 'Working system, shown here with sample data',
    summary: 'A till that keeps selling when the internet is down, and a back office that shows the owner sales, stock and cash.',
    cover: {
      src: '/work/hospitalityos-till.webp',
      alt: 'HospitalityOS till with a menu of food and drinks and an order totalling 127 Ghana cedis',
    },
    shareImage: '/work/hospitalityos-share.jpg',
    problem:
      'A busy bar or restaurant cannot stop selling because the internet went off. Owners also need to know whether the cash, the MoMo payments and the stock agree at the end of the day.',
    solution:
      'Staff sell on a touch-screen till that works offline and syncs later. Every sale also updates stock and the accounts, so the owner sees the same numbers the till does.',
    features: [
      { title: 'Cash, MoMo and card', detail: 'A bill can be split across payment types, with tips recorded for each server.' },
      { title: 'Stock that counts itself', detail: 'Selling a burger takes the bun and the patty out of stock. Low items are flagged.' },
      { title: 'Tabs, tables and staff PINs', detail: 'Staff sign in with a PIN, keep tabs open and hand tables over between shifts.' },
      { title: 'End-of-day cash-up', detail: 'Compare what should be in the drawer with what is there, then export for the accountant.' },
    ],
    moreImages: [
      {
        src: '/work/hospitalityos-dashboard.webp',
        alt: "HospitalityOS dashboard showing today's revenue split into cash, MoMo and card, with a low stock list",
        caption: "The owner's dashboard: today's sales by payment type, and what is running low.",
      },
      {
        src: '/work/hospitalityos-stock.webp',
        alt: 'HospitalityOS inventory list with quantities on hand and reorder levels',
        caption: 'Stock levels, with items below their reorder level marked.',
      },
    ],
    tech: ['React', 'TypeScript', 'Django', 'PostgreSQL'],
    ask: 'We can show you HospitalityOS, or build a sales and stock system around your business.',
  },
  {
    slug: 'tronchegh',
    colour: '#f2b5c4',
    name: 'TroncheGH',
    kind: 'Beauty booking website',
    status: 'Online',
    summary: 'Customers book a nail tech or beauty professional for a home visit or at the shop, and see real open times.',
    url: 'https://tronchegh.netlify.app/',
    cover: {
      src: '/work/tronchegh-home.webp',
      alt: 'TroncheGH home page with buttons to book a service and manicure prices in Ghana cedis',
    },
    shareImage: '/work/tronchegh-share.jpg',
    problem:
      'Booking a beauty appointment often means a long chat about prices, free times and location. Messages get missed, and two people can end up with the same slot.',
    solution:
      'TroncheGH shows every service with its price and length. The customer picks services, an open time and a place, and sees the total before booking.',
    features: [
      { title: 'More than 60 services', detail: 'Each has a price and a duration. Customers can combine up to four in one visit.' },
      { title: 'Home visit or at the shop', detail: 'Home visits add a travel fee, shown in the total before the customer books.' },
      { title: 'Pay after the service', detail: 'Customers pay in cash or by MoMo, and the technician confirms it.' },
      { title: 'Run by the owner', detail: 'An admin area covers bookings, opening times, services, booking rules and payments.' },
    ],
    phone: { src: '/work/tronchegh-phone.webp', alt: 'Choosing services on the TroncheGH booking page on a phone' },
    tech: ['Next.js', 'TypeScript', 'Django'],
    ask: 'We can build online booking for your salon, clinic or service business.',
  },
  {
    slug: 'autrifix',
    colour: '#17a862',
    name: 'AutriFix',
    kind: 'Roadside assistance app',
    status: 'In development, accepting early sign-ups',
    summary: 'Drivers whose car breaks down find nearby mechanics and tow trucks, and follow the job from request to finish.',
    url: 'https://autrifix.com/',
    cover: {
      src: '/work/autrifix-home.webp',
      alt: 'AutriFix home page with a phone showing a map of nearby mechanics and tow trucks',
    },
    shareImage: '/work/autrifix-share.jpg',
    problem:
      'When a car breaks down, most drivers call around until they find someone who knows a mechanic. They rarely know who is close, what it will cost, or when help will arrive.',
    solution:
      'AutriFix connects drivers with mechanics and tow operators around them. Both sides have their own account and follow the same job, from the first request to the review at the end.',
    features: [
      { title: 'Help nearby', detail: 'Drivers see mechanics and tow operators by distance from where they are.' },
      { title: 'Live chat for each job', detail: 'The driver and the mechanic message each other while help is on the way.' },
      { title: 'Quotes and confirmation', detail: 'The mechanic gives a price, and the driver confirms when the work is done.' },
      { title: 'Checks and reviews', detail: 'Mechanics are checked before they can accept jobs, and drivers rate them afterwards.' },
    ],
    phone: { src: '/work/autrifix-phone.webp', alt: 'AutriFix home page on a phone' },
    tech: ['Next.js', 'TypeScript', 'Django', 'PostgreSQL', 'WebSockets'],
    ask: 'We can build an app that connects your customers with the people who serve them.',
  },
]
