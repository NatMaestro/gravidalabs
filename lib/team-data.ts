export interface LeadershipMember {
  id: string
  name: string
  role: string
  /** Short biography for UI cards */
  bio: string
  /** Larger story for founders */
  longBio?: string
  portraitSrc: string
  initials: string
  founder?: boolean
  linkedIn?: string
}

/**
 * Portrait files live under /public/team/. Replace SVGs with JPG/WebP exports
 * (same filename base) anytime—sizes around 640×640 or 800×800 work well.
 */
export const leadershipTeam: LeadershipMember[] = [
  {
    id: 'amara-kwesi-mensah',
    founder: true,
    name: 'Amara Kwesi Mensah',
    role: 'Founder · Chief Executive Officer',
    bio: 'Architects client relationships and insists every roadmap earns its pessimism openly.',
    longBio:
      'Amara co-founded GravidaLabs after a decade navigating brownfield integrations for banks and NGOs in Ghana. He anchors our hybrid delivery model—Accra corridor leadership with ruthlessly curated external reviewers—and still teaches release-readiness teardowns inside the academy.',
    portraitSrc: '/team/amara-kwesi-mensah.svg',
    initials: 'AM',
  },
  {
    id: 'kofi-osei-danquah',
    founder: true,
    name: 'Kofi Osei-Danquah',
    role: 'Co-founder · Chief Technology Officer',
    bio: 'Owns architecture standards, realtime systems lore, and the spine of our SAP integration playbooks.',
    longBio:
      'Kofi spent years shipping payment and logistics APIs across West African ISPs before formalizing GravidaLabs engineering doctrine. Today he aligns security reviews with classroom syllabi—refusing to bifurcate “customer code” ethics from trainee expectations.',
    portraitSrc: '/team/kofi-osei-danquah.svg',
    initials: 'KO',
  },
  {
    id: 'adjoa-serwaa-boateng',
    name: 'Adjoa Serwaa Boateng',
    role: 'Principal Engineer · Academy Director',
    bio: 'Keeps curricula cruelly honest—project repos mirror the chaos students will inherit in prod.',
    portraitSrc: '/team/adjoa-serwaa-boateng.svg',
    initials: 'AB',
  },
  {
    id: 'malik-sulemana',
    name: 'Malik Sulemana',
    role: 'Head of Product & Partnerships',
    bio: 'Bridges CIO vocabulary with squad-level acceptance criteria—weirdly enjoys procurement theatre when it earns trust.',
    portraitSrc: '/team/malik-sulemana.svg',
    initials: 'MS',
  },
  {
    id: 'ebenezer-tetteh',
    name: 'Ebenezer Tetteh',
    role: 'Enterprise & SAP Practice Lead',
    bio: 'Coaches finance + IT reconciliations; allergic to slideware modernization promises without audit trails.',
    portraitSrc: '/team/ebenezer-tetteh.svg',
    initials: 'ET',
  },
  {
    id: 'nana-adjoa-fremah',
    name: 'Nana Adjoa Fremah',
    role: 'Design Systems & Frontend Guild Lead',
    bio: 'Ties multilingual typography and WCAG instincts to reusable tokens our backend folks actually honour.',
    portraitSrc: '/team/nana-adjoa-fremah.svg',
    initials: 'NF',
  },
]
