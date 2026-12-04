import Image from 'next/image'

import { siteConfig } from '@/lib/site-config'

export function BrandWordmark() {
  return (
    <span className="inline-flex items-center gap-3">
      <Image src="/brand/mark.webp" alt="" width={130} height={144} className="h-9 w-auto" priority />
      <span className="text-xl font-bold tracking-tight">{siteConfig.name}</span>
    </span>
  )
}
