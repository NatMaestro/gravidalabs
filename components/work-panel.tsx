import Image from 'next/image'
import Link from 'next/link'

import type { WorkProject } from '@/lib/work-data'

/** A project on a solid block of its own colour. `wide` adds the phone screen beside the desktop one. */
export function WorkPanel({ project, wide = false, priority = false }: { project: WorkProject; wide?: boolean; priority?: boolean }) {
  const phone = wide ? project.phone : undefined
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div
        className={`overflow-hidden ${wide ? 'px-5 pt-8 sm:px-12 sm:pt-14 lg:px-20 lg:pt-16' : 'px-5 pt-8 sm:px-10 sm:pt-12'}`}
        style={{ backgroundColor: project.colour }}
      >
        <div className={phone ? 'grid items-end gap-5 sm:grid-cols-[minmax(0,1fr)_22%] sm:gap-10' : ''}>
          <Image src={project.cover.src} alt={project.cover.alt} width={1440} height={900} priority={priority} className="w-full translate-y-2 transition-transform duration-300 group-hover:translate-y-0" />
          {phone ? (
            <div className="hidden aspect-[4/7] overflow-hidden sm:block">
              <Image src={phone.src} alt={phone.alt} width={640} height={1385} className="w-full translate-y-4 transition-transform duration-500 group-hover:translate-y-0" />
            </div>
          ) : null}
        </div>
      </div>
      <h3 className="mt-5 text-2xl font-bold group-hover:underline group-hover:underline-offset-4">{project.name}</h3>
      <p className="mt-1 max-w-2xl text-lg text-muted-foreground">{project.summary}</p>
      <p className="mt-2 font-medium">{project.status}</p>
    </Link>
  )
}
