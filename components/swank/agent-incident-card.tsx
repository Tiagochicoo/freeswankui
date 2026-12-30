"use client"

import * as React from "react"
import { Undo2 } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type AgentIncidentCardProps = {
  agent: string
  title: string
  /** Failed runs in percent, oldest first. */ errors: number[]
  /** Position in `errors` where the change went live. */ changedAt: number
  change: string
  failures: { text: string; time: string }[]
  onRollBack?: () => void
  defaultOpen?: boolean
  className?: string
}

export function AgentIncidentCard({
  defaultOpen = false,
  agent,
  title,
  errors,
  changedAt,
  change,
  failures,
  onRollBack,
  className,
}: AgentIncidentCardProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [fixed, setFixed] = React.useState(false)
  const max = Math.max(...errors, 10)
  const path = errors.map((value, i) => `${i ? "L" : "M"}${(i / (errors.length - 1)) * 100} ${38 - (value / max) * 34}`).join("")
  const mark = (changedAt / (errors.length - 1)) * 100
  return (
    <section aria-label={title} className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <AgentMark tile name={agent} />
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">{title}</span>
          <span className={cn("block", fixed ? tones.green.text : tones.red.text)}>
            {fixed ? "Rolled back, runs are working" : `${errors.at(-1)}% of runs fail`}
          </span>
        </span>
        <svg
          aria-hidden
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
          className={cn("h-7 w-16 text-red-600 transition-opacity dark:text-red-400", open && "opacity-0")}
        >
          <path d={path} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </button>
      <Collapse open={open}>
        <div className="px-4 pb-4">
          <div className="relative mr-1.5 h-28">
            <svg
              role="img"
              aria-label={`Failed runs rose to ${errors.at(-1)}%`}
              viewBox="0 0 100 40"
              preserveAspectRatio="none"
              className="size-full text-red-600 dark:text-red-400"
            >
              <path d={`${path}V40H0Z`} fill="currentColor" opacity="0.1" />
              <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <span
              aria-hidden
              className={cn("absolute right-0 size-2.5 translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-card", tones.red.solid)}
              style={{ top: `${((38 - (errors.at(-1)! / max) * 34) / 40) * 100}%` }}
            />
            <span aria-hidden className="absolute inset-y-0 border-l border-dashed border-foreground/40" style={{ left: `${mark}%` }} />
            <span
              className={cn(
                "absolute top-0 max-w-40 rounded-md bg-foreground px-1.5 py-0.5 text-[11px] text-background",
                mark > 55 && "-translate-x-full"
              )}
              style={{ left: `calc(${mark}% ${mark > 55 ? "-" : "+"} 6px)` }}
            >
              {change}
            </span>
          </div>
          <ul className="mt-3 divide-y divide-border/70 border-t border-border/70">
            {failures.map((failure) => (
              <li key={failure.text} className="flex justify-between gap-3 py-2">
                <span className="truncate">{failure.text}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{failure.time}</span>
              </li>
            ))}
          </ul>
          <SwankButton
            className="mt-3 w-full"
            variant="primary"
            disabled={fixed}
            onClick={() => {
              setFixed(true)
              onRollBack?.()
            }}
          >
            <Undo2 />
            {fixed ? "Rolled back" : "Roll back the change"}
          </SwankButton>
        </div>
      </Collapse>
    </section>
  )
}
