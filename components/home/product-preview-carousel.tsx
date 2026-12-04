'use client'

import Link from 'next/link'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Badge } from '@/components/ui/badge'
import { ecosystemProducts } from '@/lib/products-data'

export function ProductPreviewCarousel() {
  return (
    <Carousel opts={{ align: 'start', loop: true }} className="mx-auto w-full max-w-5xl">
      <CarouselContent className="-ml-4">
        {ecosystemProducts.map((product) => (
          <CarouselItem key={product.slug} className="pl-4 md:basis-1/2">
            <div
              className={`relative h-full overflow-hidden rounded-3xl border border-border/70 bg-card/80 bg-gradient-to-br ${product.accent} p-px shadow-xl backdrop-blur-md`}
            >
              <article className="flex h-full flex-col rounded-[1.35rem] bg-card p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="rounded-md font-mono text-[10px] uppercase tracking-wide">
                    {product.category}
                  </Badge>
                  <Badge variant="outline" className="rounded-md text-[10px]">
                    {product.status}
                  </Badge>
                </div>
                <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-foreground md:text-2xl">{product.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.tagline}</p>
                <ul className="mt-6 space-y-2 text-sm text-foreground/80">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Link
                    href="/products"
                    className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    See all products →
                  </Link>
                </div>

                {/* abstract mock */}
                <div className="pointer-events-none absolute -bottom-16 -right-10 h-40 w-52 rotate-[-8deg] rounded-xl border border-border/50 bg-muted/40 shadow-2xl backdrop-blur-sm">
                  <div className="m-3 h-6 w-28 rounded-md bg-muted" />
                  <div className="mx-3 mt-3 grid gap-2">
                    <div className="h-2 w-full rounded bg-border" />
                    <div className="h-2 w-[88%] rounded bg-border/70" />
                    <div className="mt-2 h-24 rounded-md bg-background/50" />
                  </div>
                </div>
              </article>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="-left-4 hidden border-border/80 md:flex" />
      <CarouselNext className="-right-4 hidden border-border/80 md:flex" />
    </Carousel>
  )
}
