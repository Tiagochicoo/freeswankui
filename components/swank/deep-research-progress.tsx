"use client"

import * as React from "react"
import { RotateCw } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { useSteps } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type ResearchSection = { title: string; text: string }
export type ResearchSource = { title: string; site: string; /** Position of the section it feeds. */ section: number }
export type DeepResearchProgressProps = {
  question: string
  sources: ResearchSource[]
  sections: ResearchSection[]
  /** Milliseconds per source. */ speed?: number
  className?: string
}

export function DeepResearchProgress({ question, sources, sections, speed = 900, className }: DeepResearchProgressProps) {
  const [found, restart] = useSteps(sources.length, speed)
  const [over, setOver] = React.useState<number>()
  const done = found >= sources.length
  const shown = sources.slice(0, found)
  const row = 44
  const sectionHeight = (sources.length * row) / sections.length
  return (
    <section aria-label="Research" className={cn("w-full rounded-2xl bg-card p-5 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-4 flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold">{question}</h3>
          <p role="status" className="text-muted-foreground tabular-nums">
            {done ? (
              `Finished with ${sources.length} sources`
            ) : (
              <ShimmerText>
                Reading source {found + 1} of {sources.length}
              </ShimmerText>
            )}
          </p>
        </div>
        {done && (
          <SwankButton size="sm" onClick={() => restart()}>
            <RotateCw />
            Run again
          </SwankButton>
        )}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_72px_minmax(0,1.3fr)]" onMouseLeave={() => setOver(undefined)}>
        <ul>
          {sources.map((source, i) => (
            <li key={source.title} style={{ height: row }} className="py-1">
              {i < found && (
                <div
                  onMouseEnter={() => setOver(source.section)}
                  className={cn(
                    "flex h-full items-center gap-2 rounded-lg bg-muted/60 px-2.5 transition-[opacity,translate,background-color] duration-300 starting:-translate-x-2 starting:opacity-0",
                    over === source.section && "bg-blue-500/12"
                  )}
                >
                  <SwankAvatar shape="square" name={source.site} className="size-5 text-[8px]" />
                  <span className="min-w-0">
                    <span className="block truncate leading-4">{source.title}</span>
                    <span className="block text-[11px] text-muted-foreground">{source.site}</span>
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
        <svg aria-hidden width="72" height={sources.length * row} className="overflow-visible">
          {shown.map((source, i) => {
            const y = i * row + row / 2
            const to = source.section * sectionHeight + sectionHeight / 2
            return (
              <path
                key={i}
                d={`M0 ${y} C36 ${y} 36 ${to} 72 ${to}`}
                pathLength="1"
                strokeDasharray="1"
                fill="none"
                strokeWidth="1.5"
                className={cn(
                  "transition-[stroke-dashoffset,stroke] duration-700 starting:[stroke-dashoffset:1]",
                  over === undefined || over === source.section ? tones.blue.stroke : tones.gray.stroke
                )}
              />
            )
          })}
        </svg>
        <ol>
          {sections.map((section, i) => {
            const all = sources.filter((source) => source.section === i).length
            const have = shown.filter((source) => source.section === i).length
            const words = section.text.split(" ")
            return (
              <li key={section.title} style={{ height: sectionHeight }} className="py-1">
                <div
                  onMouseEnter={() => setOver(i)}
                  className={cn(
                    "flex h-full flex-col justify-center rounded-xl px-3.5 ring-1 ring-border/70 transition-shadow ring-inset",
                    over === i && "ring-blue-500/60"
                  )}
                >
                  <p className="flex justify-between font-medium">
                    {section.title}
                    <span className="text-xs font-normal text-muted-foreground tabular-nums">
                      {have} / {all}
                    </span>
                  </p>
                  {have > 0 ? (
                    <p className="mt-1 line-clamp-3 leading-5 text-muted-foreground">
                      {words.slice(0, Math.ceil((have / all) * words.length)).join(" ")}
                    </p>
                  ) : (
                    <span aria-hidden className="mt-2 space-y-1.5">
                      <span className="block h-2 w-full rounded bg-foreground/6" />
                      <span className="block h-2 w-2/3 rounded bg-foreground/6" />
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
