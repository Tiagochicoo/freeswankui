"use client"

import * as React from "react"

import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type CitedSentence = { text: string; /** Position in `sources`. */ source?: number }
export type CitedSource = { title: string; site: string; /** Put the matching words in **stars**. */ passage: string }

export function CitedAnswer({ sentences, sources, className }: { sentences: CitedSentence[]; sources: CitedSource[]; className?: string }) {
  const [over, setOver] = React.useState<number>()
  const [open, setOpen] = React.useState<number | undefined>(0)
  const lit = over ?? open
  return (
    <div className={cn("grid w-full gap-5 text-[13px] sm:grid-cols-[1.2fr_1fr]", className)}>
      <p className="text-sm leading-7">
        {sentences.map((sentence, i) => (
          <span
            key={i}
            onMouseEnter={() => setOver(sentence.source)}
            onMouseLeave={() => setOver(undefined)}
            className={cn(
              "rounded-md box-decoration-clone px-0.5 py-0.5 transition-colors",
              sentence.source !== undefined && sentence.source === lit && "bg-blue-500/12"
            )}
          >
            {sentence.text}
            {sentence.source !== undefined && (
              <button
                type="button"
                aria-label={`Source ${sentence.source + 1}: ${sources[sentence.source].title}`}
                aria-pressed={open === sentence.source}
                onFocus={() => setOver(sentence.source)}
                onBlur={() => setOver(undefined)}
                onClick={() => setOpen(open === sentence.source ? undefined : sentence.source)}
                className="ml-1 inline-flex size-4 items-center justify-center rounded bg-foreground/8 align-[1px] text-[10px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-blue-600 aria-pressed:text-white"
              >
                {sentence.source + 1}
              </button>
            )}{" "}
          </span>
        ))}
      </p>
      <ul className="space-y-2">
        {sources.map((source, i) => (
          <li
            key={source.title}
            onMouseEnter={() => setOver(i)}
            onMouseLeave={() => setOver(undefined)}
            className={cn("rounded-xl bg-card shadow-xs ring-1 ring-border/70 transition-shadow", lit === i && "ring-blue-500/60")}
          >
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? undefined : i)}
              className="flex w-full items-center gap-2.5 rounded-xl p-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold",
                  lit === i ? "bg-blue-600 text-white" : "bg-foreground/8"
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{source.title}</span>
                <span className="block text-xs text-muted-foreground">{source.site}</span>
              </span>
            </button>
            <Collapse open={open === i}>
              <blockquote className="mx-2.5 mb-2.5 border-l-2 border-blue-500/50 pl-3 leading-5 text-muted-foreground">
                {source.passage.split("**").map((part, j) =>
                  j % 2 ? (
                    <mark key={j} className="rounded-sm bg-blue-500/20 text-foreground">
                      {part}
                    </mark>
                  ) : (
                    part
                  )
                )}
              </blockquote>
            </Collapse>
          </li>
        ))}
      </ul>
    </div>
  )
}
