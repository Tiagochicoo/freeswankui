"use client"

import * as React from "react"
import { ArrowDown, Check } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { StatusPill } from "@/components/swank/status-pill"
import { cn } from "@/lib/utils"

export type RunLine = { id: string; agent: string; text: string; /** The lead this helper works for. */ lead?: string; state: "running" | "done" }

export function MultiAgentRun({ goal, lines, className }: { goal: string; lines: RunLine[]; className?: string }) {
  const box = React.useRef<HTMLUListElement>(null)
  const [follow, setFollow] = React.useState(true)
  React.useEffect(() => {
    if (follow) box.current?.scrollTo({ top: box.current.scrollHeight })
  }, [lines, follow])
  const running = lines.filter((line) => line.state === "running").length
  return (
    <section
      aria-label={goal}
      className={cn("relative w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
        <h3 className="truncate font-semibold">{goal}</h3>
        {running > 0 ? (
          <StatusPill tone="info" live>
            {running} working
          </StatusPill>
        ) : (
          <StatusPill tone="success">Done</StatusPill>
        )}
      </div>
      <ul
        ref={box}
        tabIndex={0}
        aria-label="Agents"
        onScroll={(event) => {
          const el = event.currentTarget
          setFollow(el.scrollHeight - el.scrollTop - el.clientHeight < 24)
        }}
        className="h-64 overflow-y-auto p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        {lines.map((line) => (
          <li
            key={line.id}
            className={cn(
              "relative flex h-8 items-center gap-2 transition-[opacity,translate] duration-300 starting:translate-y-1 starting:opacity-0",
              line.lead && "pl-7"
            )}
          >
            {line.lead && <span aria-hidden className="absolute -top-2 left-[7px] h-6 w-3.5 rounded-bl-lg border-b border-l border-border" />}
            <AgentMark name={line.agent} working={line.state === "running"} className={line.lead ? "size-3.5" : undefined} />
            <span className={cn(!line.lead && "font-medium")}>{line.agent}</span>
            <span className="min-w-0 flex-1 truncate text-muted-foreground">
              {line.state === "running" ? <ShimmerText>{line.text}</ShimmerText> : line.text}
            </span>
            {line.state === "done" && <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />}
          </li>
        ))}
      </ul>
      {!follow && (
        <SwankButton size="sm" className="absolute bottom-3 left-1/2 -translate-x-1/2 shadow-md" onClick={() => setFollow(true)}>
          <ArrowDown />
          Newest
        </SwankButton>
      )}
    </section>
  )
}
