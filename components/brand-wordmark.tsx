import Image from 'next/image'

import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

/** Transparent raster: logomark stacked above wordmark (~3:2). */
const LOGO = { src: '/brand/logo-transparent.png' as const, w: 612, h: 408 }

type BrandWordmarkProps = {
  className?: string
  size?: 'header' | 'footer'
  priority?: boolean
}

export function BrandWordmark({ className, size = 'header', priority }: BrandWordmarkProps) {
  const visualH =
    size === 'footer'
      ? 'h-[4.35rem] min-[480px]:h-[5rem] md:h-[5.5rem]'
      : 'h-[4.1rem] min-[480px]:h-[4.75rem] md:h-[5.25rem]'

  return (
    <span className={cn('inline-flex items-center justify-center leading-none', className)}>
      <Image
        src={LOGO.src}
        alt={siteConfig.name}
        width={LOGO.w}
        height={LOGO.h}
        className={cn(visualH, 'w-auto max-w-[min(380px,85vw)] sm:max-w-[min(460px,55vw)] md:max-w-none')}
        priority={priority}
        sizes={
          size === 'footer'
            ? '(max-width: 768px) 380px, 480px'
            : '(max-width: 768px) 340px, 460px'
        }
      />
    </span>
  )
}
