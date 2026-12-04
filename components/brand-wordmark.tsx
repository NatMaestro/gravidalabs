import { LogoMark } from '@/components/logo-mark'
import { siteConfig } from '@/lib/site-config'

export function BrandWordmark() {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark className="h-9 w-auto" />
      <span className="text-xl font-bold tracking-tight">{siteConfig.name}</span>
    </span>
  )
}
