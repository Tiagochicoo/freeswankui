"use client"

import * as React from "react"

import { ActionLink } from "@/components/swank/action-link"
import { SwankAvatar } from "@/components/swank/avatar"
import { CoverArt, coverPalettes, type CoverScene } from "@/components/swank/cover-art"
import { cn } from "@/lib/utils"

export function PortfolioIntro({
  name,
  line,
  text,
  status,
  links,
  action,
  scene = "arches",
  palette = "clay",
  className,
}: {
  name: string
  line: React.ReactNode
  text: string
  status?: string
  links: { label: string; href: string }[]
  action?: { label: string; href: string }
  scene?: CoverScene
  palette?: keyof typeof coverPalettes
  className?: string
}) {
  const art = React.useRef<HTMLDivElement>(null)
  return (
    <section
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        art.current?.style.setProperty("--x", String((event.clientX - box.left) / box.width - 0.5))
        art.current?.style.setProperty("--y", String((event.clientY - box.top) / box.height - 0.5))
      }}
      className={cn("mx-auto w-full max-w-6xl px-5 py-10", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
        <span className="flex items-center gap-2.5 font-medium">
          <SwankAvatar name={name} className="size-8" />
          {name}
        </span>
        <nav aria-label="Links" className="flex gap-1">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <h1 className="mt-14 max-w-4xl text-5xl leading-[0.98] font-semibold tracking-[-0.055em] text-balance sm:text-7xl md:mt-20">{line}</h1>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-md text-lg leading-7.5 text-pretty text-muted-foreground">{text}</p>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          {status && (
            <span className="flex items-center gap-2.5">
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                <span className="size-2 rounded-full bg-emerald-500" />
              </span>
              {status}
            </span>
          )}
          {action && (
            <ActionLink href={action.href} arrow>
              {action.label}
            </ActionLink>
          )}
        </div>
      </div>
      <div ref={art} className="mt-12 aspect-16/10 overflow-hidden rounded-4xl md:aspect-21/9">
        <CoverArt
          scene={scene}
          palette={palette}
          className="size-full scale-106 translate-x-[calc(var(--x,0)*-2.4%)] translate-y-[calc(var(--y,0)*-2.4%)] transition-[translate] duration-500 ease-out motion-reduce:transform-none"
        />
      </div>
    </section>
  )
}
