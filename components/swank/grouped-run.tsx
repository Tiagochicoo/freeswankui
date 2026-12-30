"use client"

import * as React from "react"
import { ArrowDown, Check, Hand, X } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { clock, ElapsedTime } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type RunLine = {
  id: string
  agent: string
  text: string
  /** The lead this helper works for. */
  lead?: string
  state: "running" | "done" | "waiting" | "failed"
  /** How long it took, or has taken so far. */
  seconds?: number
}
export type GroupedRunProps = { goal: string; lines: RunLine[]; className?: string }

function State({ state }: { state: RunLine["state"] }) {
  if (state === "running") return <Spinner label="Working" className="size-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
  if (state === "waiting") return <Hand aria-label="Waits for you" className="size-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
  if (state === "failed") return <X aria-label="Failed" className="size-3.5 shrink-0 text-red-600 dark:text-red-400" />
  return <Check aria-label="Done" className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
}

function Row({ line, children }: { line: RunLine; children?: React.ReactNode }) {
  return (
    <>
      <AgentMark name={line.agent} working={line.state === "running"} />
      <span className="shrink-0 font-medium">{line.agent}</span>
      <span
        className={cn(
          "min-w-0 flex-1 truncate",
          line.state === "waiting" ? tones.amber.text : line.state === "failed" ? tones.red.text : "text-muted-foreground"
        )}
      >
        {line.state === "running" ? <ShimmerText>{line.text}</ShimmerText> : line.text}
      </span>
      {children}
      {line.seconds !== undefined && (
        <span className="text-xs text-muted-foreground tabular-nums">
          {line.state === "running" ? <ElapsedTime from={line.seconds} /> : clock(line.seconds)}
        </span>
      )}
      <State state={line.state} />
    </>
  )
}

export function GroupedRun({ goal, lines, className }: GroupedRunProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const [follow, setFollow] = React.useState(true)
  const newest = lines.at(-1)?.id
  React.useEffect(() => {
    const [view, row] = [box.current, box.current?.querySelector<HTMLElement>("[data-newest]")]
    if (!follow || !view || !row) return
    // The newest line can sit in the middle of the list, so move only as far as it takes to show it.
    const [top, bottom] = [row.offsetTop - 8, row.offsetTop + row.offsetHeight + 8]
    const to = bottom > view.scrollTop + view.clientHeight ? bottom - view.clientHeight : top < view.scrollTop ? top : view.scrollTop
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    view.scrollTo({ top: to, behavior: still ? "auto" : "smooth" })
  }, [newest, follow])
  const count = (state: RunLine["state"], list = lines) => list.filter((line) => line.state === state).length
  const [running, waiting, failed, done] = [count("running"), count("waiting"), count("failed"), count("done")]
  const leads = lines.filter((line) => !line.lead || !lines.some((other) => other.agent === line.lead && !other.lead))
  return (
    <section
      aria-label={goal}
      className={cn("relative w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div className="flex items-center justify-between gap-3 px-4 pt-3.5 pb-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold tracking-[-0.01em]">{goal}</h3>
          <p className="text-xs text-muted-foreground tabular-nums">
            {done} of {lines.length} jobs done
          </p>
        </div>
        {waiting > 0 ? (
          <Badge appearance="outline" tone="amber" dot="live">
            {waiting} {waiting > 1 ? "need" : "needs"} you
          </Badge>
        ) : running > 0 ? (
          <Badge appearance="outline" tone="blue" dot="live">
            {running} working
          </Badge>
        ) : failed > 0 ? (
          <Badge appearance="outline" tone="red">
            {failed} failed
          </Badge>
        ) : (
          <Badge appearance="outline" tone="green">
            Done
          </Badge>
        )}
      </div>
      <div aria-hidden className="flex h-0.5 bg-foreground/8">
        <span
          className={cn(
            "h-full transition-[width] duration-500 ease-out motion-reduce:transition-none",
            running ? tones.blue.solid : tones.green.solid
          )}
          style={{ width: `${(done / Math.max(1, lines.length)) * 100}%` }}
        />
        {failed > 0 && <span className={tones.red.solid} style={{ width: `${(failed / lines.length) * 100}%` }} />}
      </div>
      <div
        ref={box}
        tabIndex={0}
        role="group"
        aria-label="Agents"
        onWheel={() => setFollow(false)}
        onTouchMove={() => setFollow(false)}
        onKeyDown={(event) => ["ArrowUp", "PageUp", "Home"].includes(event.key) && setFollow(false)}
        onScroll={(event) => {
          const el = event.currentTarget
          if (el.scrollHeight - el.scrollTop - el.clientHeight < 8) setFollow(true)
        }}
        className="relative h-72 overflow-y-auto overscroll-contain px-4 py-2 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <ul>
          {leads.map((lead) => {
            const helpers = lines.filter((line) => line.lead === lead.agent && line !== lead)
            return (
              <li key={lead.id} className="border-border/60 py-1.5 not-first:border-t">
                <div
                  data-newest={lead.id === newest || undefined}
                  className="flex h-8 items-center gap-2 transition-[opacity,translate] duration-300 motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0"
                >
                  <Row line={lead}>
                    {helpers.length > 0 && (
                      <span className="rounded-md bg-muted px-1.5 text-[11px] leading-4.5 text-muted-foreground tabular-nums">
                        {count("done", helpers)}/{helpers.length}
                      </span>
                    )}
                  </Row>
                </div>
                {helpers.length > 0 && (
                  <ul>
                    {helpers.map((line, i) => (
                      // The row grows open, so the lines under it slide instead of jumping.
                      <li
                        key={line.id}
                        data-newest={line.id === newest || undefined}
                        className="relative grid grid-rows-[1fr] pl-7 transition-[grid-template-rows,opacity] duration-300 ease-out motion-safe:starting:grid-rows-[0fr] motion-safe:starting:opacity-0"
                      >
                        <span
                          aria-hidden
                          className={cn("absolute top-0 left-[7.5px] border-l border-input", i < helpers.length - 1 ? "h-full" : "h-1")}
                        />
                        <span aria-hidden className="absolute top-0 left-[7.5px] h-1/2 w-4 rounded-bl-lg border-b border-l border-input" />
                        <div className="min-h-0 overflow-hidden">
                          <div className="flex h-8 items-center gap-2">
                            <Row line={line} />
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </div>
      {!follow && (
        <SwankButton size="sm" className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full shadow-md" onClick={() => setFollow(true)}>
          <ArrowDown />
          Newest
        </SwankButton>
      )}
    </section>
  )
}
