"use client"

import * as React from "react"

import { ChevronDown } from "lucide-react"

import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type CitedSentence = { text: string; /** Position in `sources`. */ source?: number }
export type CitedSource = { title: string; site: string; /** Put the matching words in **stars**. */ passage: string }

export type FootnoteTextProps = Omit<React.ComponentProps<"div">, "children"> & {
  sentences: CitedSentence[]
  sources: CitedSource[]
  /** The source that is open at the start, or -1 for none. */ defaultOpen?: number
}

export function FootnoteText({ sentences, sources, defaultOpen = 0, className, ...props }: FootnoteTextProps) {
  const [over, setOver] = React.useState<number>()
  const [open, setOpen] = React.useState<number | undefined>(defaultOpen < 0 ? undefined : defaultOpen)
  const lit = over ?? open
  return (
    <div className={cn("@container w-full text-[13px]", className)} {...props}>
      <div className="grid gap-x-8 gap-y-5 @lg:grid-cols-[1.15fr_1fr]">
      <p className="text-sm leading-7">
        {sentences.map((sentence, i) => (
          <span
            key={i}
            onMouseEnter={() => setOver(sentence.source)}
            onMouseLeave={() => setOver(undefined)}
            className={cn(
              "rounded-md box-decoration-clone py-1 transition-colors duration-200",
              sentence.source !== undefined && sentence.source === lit && "bg-brand-500/12"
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
                className="relative ml-1 inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-md bg-foreground/8 px-1 align-[1px] text-[11px] font-semibold text-foreground/80 tabular-nums transition-colors outline-none before:absolute before:-inset-2 hover:bg-brand-600 hover:text-white focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-brand-600 aria-pressed:text-white"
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
            className={cn("rounded-xl bg-card shadow-xs ring-1 ring-border transition-shadow duration-200", lit === i && "shadow-[0_8px_24px_-12px_--alpha(var(--brand-600)/35%)] ring-brand-500/60")}
          >
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? undefined : i)}
              className="flex w-full items-center gap-3 rounded-xl p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold tabular-nums transition-colors",
                  lit === i ? "bg-brand-600 text-white" : "bg-foreground/8"
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{source.title}</span>
                <span className="block text-xs text-muted-foreground">{source.site}</span>
              </span>
              <ChevronDown aria-hidden className={cn("size-3.5 shrink-0 text-muted-foreground transition-[rotate] duration-200 motion-reduce:transition-none", open === i && "rotate-180")} />
            </button>
            <Collapse open={open === i}>
              <blockquote className="mr-3 mb-3 ml-[21px] border-l-2 border-brand-500/40 pl-5 leading-5 text-pretty text-muted-foreground">
                {source.passage.split("**").map((part, j) =>
                  j % 2 ? (
                    <mark key={j} className="rounded-sm bg-brand-500/15 box-decoration-clone py-0.5 text-foreground">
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
    </div>
  )
}
