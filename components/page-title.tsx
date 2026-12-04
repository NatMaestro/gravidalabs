import { LogoMark } from '@/components/logo-mark'

export function PageTitle({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="relative mb-16 overflow-hidden border-b border-border bg-muted px-5 py-16 sm:px-8 lg:py-24">
      <LogoMark className="absolute -right-48 -top-8 hidden h-[125%] w-auto lg:block xl:-right-24" />
      <div className="relative mx-auto max-w-6xl">
        <div className="lg:max-w-[54%]">
          <h1 className="text-balance text-5xl font-bold leading-[1.05] sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">{children}</p>
        </div>
      </div>
    </header>
  )
}
