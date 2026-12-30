"use client"

import * as React from "react"
import { RotateCw } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { useSteps } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type ResearchSection = { title: string; text: string }
export type ResearchSource = { title: string; site: string; /** Position of the section it feeds. */ section: number }
export type DeepResearchProgressProps = {
  question: string
  sources: ResearchSource[]
  sections: ResearchSection[]
  /** Milliseconds per source. */ speed?: number
  /** Sources already read when it first shows. */ startAt?: number
  className?: string
}

export function DeepResearchProgress({ question, sources, sections, speed = 900, startAt = 0, className }: DeepResearchProgressProps) {
  const [found, restart] = useSteps(sources.length, speed, true, startAt)
  const [over, setOver] = React.useState<number>()
  const done = found >= sources.length
  const shown = sources.slice(0, found)
  const row = 46
  const sectionHeight = (sources.length * row) / sections.length
  return (
    <section aria-label="Research" className={cn("w-full rounded-2xl bg-card p-5 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-4 flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold tracking-[-0.01em] sm:truncate">{question}</h3>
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
      <div className="grid gap-y-4 sm:grid-cols-[minmax(0,1fr)_56px_minmax(0,1.35fr)]" onMouseLeave={() => setOver(undefined)}>
        <ul>
          {sources.map((source, i) => (
            <li key={source.title} style={{ height: row }} className="py-1">
              {i >= found ? (
                // Keeps the place of a source that is still to come.
                <div
                  className={cn(
                    "flex h-full items-center gap-2.5 rounded-lg px-2.5 text-xs text-muted-foreground ring-1 ring-border/70 ring-inset",
                    i === found && "ring-blue-500/50"
                  )}
                >
                  {i === found ? (
                    <>
                      <Spinner className="size-5 p-0.5 text-blue-600 dark:text-blue-400" />
                      <ShimmerText>Reading the next source</ShimmerText>
                    </>
                  ) : (
                    <>
                      <span aria-hidden className="size-5 rounded-md bg-foreground/6" />
                      <span aria-hidden className="h-2 w-2/5 rounded bg-foreground/6" />
                    </>
                  )}
                </div>
              ) : (
                <div
                  onMouseEnter={() => setOver(source.section)}
                  className={cn(
                    "flex h-full items-center gap-2.5 rounded-lg bg-muted/60 px-2.5 transition-[opacity,translate,background-color] duration-300 motion-safe:starting:-translate-x-2 motion-safe:starting:opacity-0",
                    over === source.section && "bg-blue-500/12"
                  )}
                >
                  <SwankAvatar shape="square" name={source.site} className="size-5 text-[8px]" />
                  <span className="min-w-0">
                    <span className="block truncate leading-4 font-medium">{source.title}</span>
                    <span className="block text-[11px] text-muted-foreground">{source.site}</span>
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
        <svg aria-hidden width="56" height={sources.length * row} className="overflow-visible max-sm:hidden">
          {shown.map((source, i) => {
            const y = i * row + row / 2
            const to = source.section * sectionHeight + sectionHeight / 2
            return (
              <path
                key={i}
                d={`M0 ${y} C28 ${y} 28 ${to} 56 ${to}`}
                pathLength="1"
                strokeDasharray="1"
                fill="none"
                strokeWidth="1.5"
                className={cn(
                  "transition-[stroke-dashoffset,stroke] duration-700 motion-safe:starting:[stroke-dashoffset:1]",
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
              <li key={section.title} style={{ height: sectionHeight }} className="py-1 max-sm:h-auto!">
                <div
                  onMouseEnter={() => setOver(i)}
                  className={cn(
                    "flex h-full flex-col justify-center rounded-xl px-3.5 max-sm:py-3 ring-1 ring-border/70 transition-shadow ring-inset",
                    over === i && "ring-blue-500/60"
                  )}
                >
                  <p className="flex justify-between font-medium">
                    {section.title}
                    <span className={cn("text-xs font-normal tabular-nums", have === all ? tones.green.text : "text-muted-foreground")}>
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
