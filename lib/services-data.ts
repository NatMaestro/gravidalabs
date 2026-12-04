export interface Service {
  slug: 'business-systems' | 'websites' | 'products' | 'training'
  title: string
  summary: string
  goodFor: string[]
  youGet: string[]
  /** A project on /work that shows this service. */
  example?: { slug: string; name: string }
}

export const services: Service[] = [
  {
    slug: 'business-systems',
    title: 'Business systems',
    summary:
      'Software that replaces spreadsheets, paper forms and scattered WhatsApp messages, so you can see what is happening in your business.',
    goodFor: ['Bookings and appointments', 'Orders, stock and sales records', 'Customer, member or student records', 'Reports you now build by hand'],
    youGet: ['A system shaped around how you already work', 'Separate logins for owners, staff and customers', 'A walkthrough so your staff can use it'],
    example: { slug: 'hospitalityos', name: 'HospitalityOS' },
  },
  {
    slug: 'websites',
    title: 'Websites',
    summary: 'A clear, fast website that explains what you do and makes it easy for customers to contact or pay you.',
    goodFor: ['Companies and organizations', 'Schools, churches and NGOs', 'Online shops', 'Events and campaigns'],
    youGet: ['A design that works well on phones', 'Pages set up so Google can find them', 'Contact forms and WhatsApp links that reach you'],
    example: { slug: 'tronchegh', name: 'TroncheGH' },
  },
  {
    slug: 'products',
    title: 'Web and mobile products',
    summary: 'You have an app idea. We help you decide what to build first, then design, build and launch it.',
    goodFor: ['Founders testing a new idea', 'Businesses adding an app for customers', 'Organizations with a service to put online'],
    youGet: ['A small first version you can put in front of users', 'Design and development in one place', 'A plan for what to improve next'],
    example: { slug: 'autrifix', name: 'AutriFix' },
  },
  {
    slug: 'training',
    title: 'Training and learning content',
    summary:
      'Courses, learning materials and training programs for institutions, planned with instructional design so people can use what they learn.',
    goodFor: ['Schools and universities', 'Companies training their staff', 'NGOs and professional bodies'],
    youGet: ['Clear learning goals and a course outline', 'Lessons, activities and assessments', 'Materials for classroom or online use'],
  },
]
