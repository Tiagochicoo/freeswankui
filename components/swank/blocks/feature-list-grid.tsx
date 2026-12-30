import * as React from "react"

import { cn } from "@/lib/utils"

export function FeatureListGrid({
  heading,
  items,
  className,
}: {
  heading?: React.ReactNode
  items: { icon: React.ReactNode; title: string; text: string }[]
  className?: string
}) {
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      {heading && <div className="mb-12">{heading}</div>}
      <dl className="grid gap-px overflow-hidden rounded-3xl bg-border/70 ring-1 ring-border/70 sm:grid-cols-2 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="group bg-background p-6 transition-colors hover:bg-muted/40">
            <span className="flex size-10 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-brand-600 group-hover:text-white dark:group-hover:bg-brand-500 [&_svg]:size-4.5">
              {item.icon}
            </span>
            <dt className="mt-5 font-semibold tracking-[-0.01em]">{item.title}</dt>
            <dd className="mt-1.5 text-sm leading-6 text-pretty text-muted-foreground">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
