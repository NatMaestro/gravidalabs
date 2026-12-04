import Image from 'next/image'
import Link from 'next/link'

import type { WorkProject } from '@/lib/work-data'

export function WorkCard({ project }: { project: WorkProject }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        width={1440}
        height={900}
        className="w-full rounded-2xl border border-border/70 transition-colors group-hover:border-primary/60"
      />
      <h3 className="font-display mt-5 text-2xl font-semibold group-hover:text-primary">{project.name}</h3>
      <p className="mt-1 font-medium">{project.kind}</p>
      <p className="mt-2 leading-relaxed text-muted-foreground">{project.summary}</p>
    </Link>
  )
}
