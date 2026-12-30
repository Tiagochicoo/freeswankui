"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type TimelineEvent = {
  id: string
  title: React.ReactNode
  when: string
  /** The same moment for machines, such as "2026-05-04". */
  dateTime?: string
  text?: React.ReactNode
  icon?: React.ReactNode
  tone?: "neutral" | "blue" | "green" | "amber" | "red"
  /** Events still to come are drawn hollow, on a dashed line. */
  state?: "done" | "now" | "next"
  /** Anything to show under the text, such as files or a photo. */
  children?: React.ReactNode
}

export type EventTimelineProps = {
  label: string
  events: TimelineEvent[]
  /** "split" puts events on both sides of the line when there is room. */
  layout?: "side" | "split"
  /** Shows this many first, with a button for the rest. */
  limit?: number
  className?: string
}

const tones = {
  neutral: "bg-background text-muted-foreground ring-border dark:bg-muted",
  blue: "bg-brand-50 text-brand-700 ring-brand-600/20 dark:bg-brand-950 dark:text-brand-300 dark:ring-brand-400/25",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-400/25",
  amber: "bg-amber-50 text-amber-800 ring-amber-600/25 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-400/25",
  red: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-950 dark:text-red-300 dark:ring-red-400/25",
}

export function EventTimeline({ label, events, layout = "side", limit, className }: EventTimelineProps) {
  const [all, setAll] = React.useState(false)
  const list = React.useRef<HTMLOListElement>(null)
  const shown = limit && !all ? events.slice(0, limit) : events
  const rest = events.length - shown.length
  const split = layout === "split"
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <ol ref={list} aria-label={label}>
        {shown.map((event, i) => {
          const { state = "done", tone = "neutral" } = event
          const last = i === shown.length - 1
          const flip = split && i % 2 === 1
          return (
            <li
              key={event.id}
              tabIndex={-1}
              aria-current={state === "now" ? "step" : undefined}
              className={cn(
                "relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-3 outline-none transition-[opacity,translate] duration-300 starting:translate-y-1 starting:opacity-0 motion-reduce:transition-none",
                split && "@lg:grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)] @lg:gap-x-5",
                !last && "pb-7"
              )}
            >
              {!last && (
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-8 bottom-1 left-[13.5px] w-px",
                    split && "@lg:left-1/2 @lg:-translate-x-1/2",
                    shown[i + 1].state === "next" ? "bg-[repeating-linear-gradient(var(--border)_0_4px,transparent_4px_8px)]" : "bg-border"
                  )}
                />
              )}
              <span
                aria-hidden
                className={cn(
                  "relative flex size-7 items-center justify-center rounded-full ring-1 [&_svg]:size-3.5",
                  split && "@lg:col-start-2 @lg:row-start-1",
                  state === "next" ? "bg-background text-muted-foreground/70 ring-border" : tones[tone]
                )}
              >
                {state === "now" && (
                  <span className="absolute inset-0 animate-ping rounded-full ring-1 ring-current [animation-duration:2.2s] motion-reduce:hidden" />
                )}
                {event.icon ?? <span className={cn("size-1.5 rounded-full", state === "next" ? "ring-1 ring-current" : "bg-current")} />}
              </span>
              <div
                className={cn(
                  "min-w-0 pt-1",
                  split && (flip ? "@lg:col-start-3 @lg:row-start-1" : "@lg:col-start-1 @lg:row-start-1 @lg:text-right"),
                  state === "next" && "text-muted-foreground"
                )}
              >
                <div
                  className={cn("flex flex-wrap items-baseline justify-between gap-x-3", split && (flip ? "@lg:block" : "@lg:block @lg:text-right"))}
                >
                  <h3 className="leading-5 font-medium text-pretty">{event.title}</h3>
                  <time dateTime={event.dateTime} className="shrink-0 text-xs leading-5 text-muted-foreground tabular-nums">
                    {event.when}
                  </time>
                </div>
                {event.text && <p className="mt-0.5 leading-5 text-pretty text-muted-foreground">{event.text}</p>}
                {event.children && <div className="mt-2.5 text-left">{event.children}</div>}
              </div>
            </li>
          )
        })}
      </ol>
      {limit !== undefined && events.length > limit && (
        <div className={cn("mt-4 pl-10", split && "@lg:pl-0 @lg:text-center")}>
          <SwankButton
            size="sm"
            aria-expanded={all}
            onClick={() => {
              setAll(!all)
              // Move on to the first event that just appeared.
              if (!all) requestAnimationFrame(() => (list.current?.children[limit] as HTMLElement | undefined)?.focus({ preventScroll: true }))
            }}
          >
            {all ? "Show fewer" : `Show ${rest} more`}
            <ChevronDown aria-hidden className={cn("transition-[rotate] duration-200", all && "rotate-180")} />
          </SwankButton>
        </div>
      )}
    </div>
  )
}
