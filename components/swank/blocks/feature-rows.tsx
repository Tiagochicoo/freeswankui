import * as React from "react"
import { Check } from "lucide-react"

import { ActionLink } from "@/components/swank/action-link"
import { SectionHeading } from "@/components/swank/section-heading"
import { cn } from "@/lib/utils"

export type FeatureRow = {
  label?: string
  title: string
  text: string
  points?: string[]
  link?: { label: string; href: string }
  picture: React.ReactNode
}

export function FeatureRows({ rows, className }: { rows: FeatureRow[]; className?: string }) {
  return (
    <section className={cn("mx-auto w-full max-w-6xl space-y-20 px-5 py-16", className)}>
      {rows.map((row, i) => (
        <div key={row.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
          <div className={cn("relative aspect-5/4 overflow-hidden rounded-3xl shadow-xs ring-1 ring-border/70", i % 2 === 1 && "md:order-2")}>
            {row.picture}
          </div>
          <div>
            <SectionHeading align="left" as="h3" label={row.label} title={row.title}>
              {row.text}
            </SectionHeading>
            {row.points && (
              <ul className="mt-6 space-y-3 text-sm">
                {row.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 leading-6">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-500/12 text-brand-600 dark:text-brand-400">
                      <Check aria-hidden className="size-3" strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            )}
            {row.link && (
              <ActionLink href={row.link.href} tone="plain" arrow className="mt-7">
                {row.link.label}
              </ActionLink>
            )}
          </div>
        </div>
      ))}
    </section>
  )
}
