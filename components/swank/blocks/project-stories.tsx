"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { CoverArt, coverPalettes, type CoverScene } from "@/components/swank/cover-art"
import { cn } from "@/lib/utils"

export type ProjectStory = {
  title: string
  text: string
  year: string
  kind: string
  href: string
  scene: CoverScene
  palette: keyof typeof coverPalettes
}

export function ProjectStories({ title, stories, className }: { title: string; stories: ProjectStory[]; className?: string }) {
  const [kind, setKind] = React.useState("All")
  const [active, setActive] = React.useState(0)
  const shown = stories.filter((story) => kind === "All" || story.kind === kind)
  const at = Math.min(active, shown.length - 1)
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{title}</h2>
        <div role="group" aria-label="Kind of work" className="flex flex-wrap gap-1 text-sm">
          {["All", ...new Set(stories.map((story) => story.kind))].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={kind === name}
              onClick={() => {
                setKind(name)
                setActive(0)
              }}
              className="h-8 rounded-full px-3 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.1fr]">
        <ul className="border-t border-border/70">
          {shown.map((story, i) => (
            <li key={story.title}>
              <a
                href={story.href}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group block border-b border-border/70 py-5 transition-[opacity,padding] duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                  at === i ? "md:pl-4" : "md:opacity-50"
                )}
              >
                <CoverArt scene={story.scene} palette={story.palette} className="mb-4 aspect-16/9 w-full rounded-2xl md:hidden" />
                <span className="flex items-baseline justify-between gap-4">
                  <span className="text-xl font-semibold tracking-[-0.025em]">{story.title}</span>
                  <span className="text-sm text-muted-foreground tabular-nums">{story.year}</span>
                </span>
                <span className="mt-1 flex items-end justify-between gap-4">
                  <span className="text-sm leading-6 text-muted-foreground">{story.text}</span>
                  <ArrowUpRight aria-hidden className={cn("size-4.5 shrink-0 transition-opacity", at !== i && "md:opacity-0")} />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div aria-hidden className="relative self-start overflow-hidden rounded-4xl max-md:hidden md:sticky md:top-6 md:aspect-5/6">
          {shown.map((story, i) => (
            <CoverArt
              key={story.title}
              scene={story.scene}
              palette={story.palette}
              className={cn(
                "absolute inset-0 size-full transition-[opacity,scale] duration-600 ease-out motion-reduce:transition-none",
                at === i ? "opacity-100" : "scale-106 opacity-0"
              )}
            />
          ))}
          <span className="absolute bottom-4 left-4 rounded-full bg-white/85 px-3.5 py-1.5 text-sm font-medium text-neutral-950 backdrop-blur">
            {shown[at]?.kind}
          </span>
        </div>
      </div>
    </section>
  )
}
