'use client'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Badge } from '@/components/ui/badge'
import { ecosystemProducts } from '@/lib/products-data'
import { siteConfig } from '@/lib/site-config'

export function ProductsEcosystemCarousel() {
  return (
    <Carousel opts={{ align: 'start', loop: true }} className="mx-auto w-full max-w-6xl">
      <CarouselContent className="-ml-5">
        {ecosystemProducts.map((product) => (
          <CarouselItem key={product.slug} className="basis-full pl-5 md:basis-[85%] lg:basis-[70%]">
            <div className={`overflow-hidden rounded-[2.25rem] border border-border/60 bg-gradient-to-br ${product.accent} p-[1px] shadow-xl`}>
              <div className="grid gap-10 rounded-[2.2rem] bg-card p-8 md:grid-cols-[1.05fr_minmax(0,0.95fr)] md:p-10">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="rounded-md font-mono text-[10px] uppercase">
                      {product.category}
                    </Badge>
                    <Badge variant="outline" className="rounded-md text-[10px]">
                      {product.status}
                    </Badge>
                  </div>
                  <h3 className="font-display mt-6 text-3xl font-bold md:text-4xl">{product.name}</h3>
                  <p className="mt-3 text-base text-primary md:text-lg">{product.tagline}</p>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">{product.description}</p>
                  <p className="mt-8 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    {siteConfig.name} product studio
                  </p>
                </div>
                <div className="relative min-h-[220px] overflow-hidden rounded-2xl border border-border/50 bg-muted/30 p-6 dark:bg-muted/15">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:28px_28px] opacity-30" />
                  <div className="relative mt-10 space-y-3">
                    {product.highlights.map((line) => (
                      <div key={line} className="flex items-center gap-3 rounded-xl border border-border/50 bg-background/60 px-4 py-3 text-sm backdrop-blur-sm dark:bg-background/30">
                        <span className="size-2 rounded-full bg-accent shadow-[0_0_14px_rgb(168_85_247_/_0.45)] dark:shadow-[0_0_14px_rgb(192_132_252_/_0.35)]" />
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="-left-3 hidden md:flex" />
      <CarouselNext className="-right-3 hidden md:flex" />
    </Carousel>
  )
}
