import * as React from "react"

import { ActionLink } from "@/components/swank/action-link"
import { SectionHeading } from "@/components/swank/section-heading"
import { cn } from "@/lib/utils"

export function HeroCollage({
  title,
  text,
  action,
  pictures,
  figures,
  className,
}: {
  title: React.ReactNode
  text: string
  action: { label: string; href: string }
  /** Five look best. */ pictures: { node: React.ReactNode; caption: string }[]
  figures?: { value: string; label: string }[]
  className?: string
}) {
  const middle = (pictures.length - 1) / 2
  return (
    <section className={cn("w-full overflow-hidden px-5 pt-16 pb-14", className)}>
      <SectionHeading as="h1" title={title}>
        {text}
      </SectionHeading>
      <div className="mt-7 flex justify-center">
        <ActionLink href={action.href} arrow>
          {action.label}
        </ActionLink>
      </div>
      <ul className="mt-14 flex justify-center">
        {pictures.map((picture, i) => {
          const off = i - middle
          return (
            <li
              key={picture.caption}
              className="group relative -mx-3 w-52 shrink-0 max-md:nth-[1]:hidden max-md:nth-[5]:hidden sm:-mx-2"
              style={{ rotate: `${off * 5}deg`, translate: `0 ${off * off * 11}px`, zIndex: 5 - Math.abs(off) }}
            >
              <div className="relative aspect-3/4 overflow-hidden rounded-3xl shadow-xl ring-1 shadow-black/15 ring-black/5 transition-[translate] duration-400 ease-out group-hover:-translate-y-4 motion-reduce:transition-none">
                {picture.node}
                <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-4 pt-10 text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-md:opacity-100">
                  {picture.caption}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
      {figures && (
        <dl className="mx-auto mt-20 flex max-w-2xl justify-between gap-6 border-t border-border/70 pt-8 text-center">
          {figures.map((figure) => (
            <div key={figure.label} className="flex flex-1 flex-col-reverse">
              <dt className="mt-1 text-sm text-muted-foreground">{figure.label}</dt>
              <dd className="text-2xl font-semibold tracking-[-0.03em] tabular-nums sm:text-3xl">{figure.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
