import * as React from "react"

import { ActionLink } from "@/components/swank/action-link"
import { SectionHeading } from "@/components/swank/section-heading"
import { cn } from "@/lib/utils"

export function PartnerOrbit({
  title,
  text,
  link,
  mark,
  rings,
  className,
}: {
  title: string
  text: string
  link?: { label: string; href: string }
  mark: React.ReactNode
  /** Inner ring first. */ rings: { name: string; icon: React.ReactNode }[][]
  className?: string
}) {
  return (
    <section className={cn("mx-auto grid w-full max-w-6xl items-center gap-8 overflow-hidden px-5 py-14 md:grid-cols-2", className)}>
      <div>
        <SectionHeading align="left" title={title}>
          {text}
        </SectionHeading>
        {link && (
          <ActionLink href={link.href} tone="outline" arrow className="mt-7">
            {link.label}
          </ActionLink>
        )}
      </div>
      <div className="relative mx-auto aspect-square w-full max-w-110">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(closest-side,--alpha(var(--color-blue-500)/14%),transparent)]" />
        {rings.map((ring, r) => {
          const size = 44 + (r * 48) / Math.max(1, rings.length - 1 || 1)
          const time = 46 + r * 26
          return (
            <div
              key={r}
              className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-dashed border-foreground/15"
              style={{ width: `${size}%`, height: `${size}%` }}
            >
              <ul
                className="absolute inset-0 animate-spin motion-reduce:animate-none"
                style={{ animationDuration: `${time}s`, animationDirection: r % 2 ? "reverse" : undefined }}
              >
                {ring.map((item, i) => {
                  const a = (i / ring.length) * Math.PI * 2 + r
                  return (
                    <li
                      key={item.name}
                      className="absolute -translate-1/2"
                      style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}
                    >
                      <span
                        title={item.name}
                        className="flex size-13 animate-spin items-center justify-center rounded-2xl bg-card shadow-md ring-1 shadow-black/5 ring-border/70 motion-reduce:animate-none [&_svg]:size-5.5"
                        style={{ animationDuration: `${time}s`, animationDirection: r % 2 ? undefined : "reverse" }}
                      >
                        {item.icon}
                        <span className="sr-only">{item.name}</span>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
        <span className="absolute top-1/2 left-1/2 flex size-18 -translate-1/2 items-center justify-center rounded-3xl bg-foreground text-background shadow-xl [&_svg]:size-8">
          {mark}
        </span>
      </div>
    </section>
  )
}
