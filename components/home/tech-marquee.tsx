'use client'

const stack = [
  'TypeScript',
  'React / Next.js',
  'Node.js',
  'PostgreSQL',
  'Kafka / Redis',
  'Kubernetes',
  'Terraform',
  'GraphQL · REST',
  'WebSockets',
  'Flutter',
  'Python · AI tooling',
  'SAP BTP Integration',
]

function Row({ reverse }: { reverse?: boolean }) {
  const doubled = [...stack, ...stack]
  return (
    <div
      className={`flex w-max gap-6 py-3 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
    >
      {doubled.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="shrink-0 rounded-full border border-border/80 bg-muted/40 px-4 py-2 font-mono text-xs font-medium text-muted-foreground md:text-sm"
        >
          {item}
        </span>
      ))}
    </div>
  )
}

export function TechMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-border/60 bg-gradient-to-r from-muted/30 via-transparent to-muted/30 py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="space-y-2">
        <Row />
        <Row reverse />
      </div>
    </div>
  )
}
