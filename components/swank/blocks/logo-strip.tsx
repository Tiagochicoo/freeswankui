import * as React from "react"

import { Marquee } from "@/components/swank/marquee"
import { cn } from "@/lib/utils"

export type LogoItem = { name: string; mark?: React.ReactNode; href?: string }

export function LogoStrip({
  title,
  logos,
  still,
  className,
}: {
  title: string
  logos: LogoItem[]
  /** A grid that does not move. */ still?: boolean
  className?: string
}) {
  const item = (logo: LogoItem) => (
    <span
      key={logo.name}
      className="flex items-center justify-center gap-2.5 text-lg font-semibold tracking-[-0.03em] whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground [&_svg]:size-5.5"
    >
      {logo.mark}
      {logo.href ? (
        <a href={logo.href} className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {logo.name}
        </a>
      ) : (
        logo.name
      )}
    </span>
  )
  return (
    <section aria-label={title} className={cn("w-full py-12", className)}>
      <p className="mb-8 px-5 text-center text-sm text-muted-foreground">{title}</p>
      {still ? (
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border/70 ring-1 ring-border/70 sm:grid-cols-4">
          {logos.map((logo) => (
            <div key={logo.name} className="flex h-24 items-center justify-center bg-background">
              {item(logo)}
            </div>
          ))}
        </div>
      ) : (
        <Marquee speed={36} className="gap-16">
          {logos.map(item)}
        </Marquee>
      )}
    </section>
  )
}
