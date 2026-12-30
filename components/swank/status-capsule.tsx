"use client"

import * as React from "react"
import { Check, ChevronDown, Pause, Play, Square } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Collapse } from "@/components/swank/collapse"
import { ElapsedTime } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type IslandStep = { label: string; icon?: React.ReactNode }
export type StatusCapsuleProps = {
  agent: string
  steps: IslandStep[]
  /** Position of the current step. Pass the number of steps when it is done. */
  at: number
  paused?: boolean
  onPausedChange?: (paused: boolean) => void
  onStop?: () => void
  defaultOpen?: boolean
  /** Adds a clock that starts at this many seconds. */
  seconds?: number
  className?: string
}

function Ring({ share }: { share: number }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" strokeWidth="2" strokeLinecap="round" className="size-4 -rotate-90">
      <circle cx="8" cy="8" r="6.5" className="stroke-white/20" />
      <circle
        cx="8"
        cy="8"
        r="6.5"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - share}
        className={cn("transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none", share >= 1 ? "stroke-emerald-400" : "stroke-brand-400")}
      />
    </svg>
  )
}

export function StatusCapsule({ agent, steps, at, paused, onPausedChange, onStop, defaultOpen = false, seconds, className }: StatusCapsuleProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const done = at >= steps.length
  const now = steps[Math.min(at, steps.length - 1)]
  // Four rows at most, with the current one in view, so the open island keeps its height.
  const first = Math.max(0, Math.min(at - 2, steps.length - 4))
  const button =
    "inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full font-medium outline-none transition-[background-color,scale] duration-150 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-white/70 motion-reduce:transition-none [&_svg]:size-3.5"
  return (
    <div
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      className={cn(
        "w-fit max-w-full overflow-hidden rounded-[24px] bg-zinc-950 bg-linear-to-b from-white/8 to-transparent text-[13px] text-white shadow-[0_1px_2px_rgb(0_0_0/.2),0_12px_32px_-8px_rgb(0_0_0/.45)] inset-ring inset-ring-white/12 [interpolate-size:allow-keywords] transition-[width] duration-450 ease-[cubic-bezier(.3,1.3,.5,1)] motion-reduce:transition-none",
        open && "w-76",
        className
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${agent}: ${done ? "done" : paused ? "paused" : now.label}`}
        onClick={() => setOpen(!open)}
        className="flex h-12 w-full items-center gap-2.5 rounded-[24px] pr-4 pl-3 whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-inset"
      >
        <AgentMark tile name={agent} working={!paused && !done} className="rounded-full text-white dark:text-white" />
        {open ? (
          <span className="font-semibold">{agent}</span>
        ) : (
          <span key={`${at}${paused}`} className="font-medium transition-[opacity,translate] duration-300 motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0">
            {done ? "All done" : paused ? "Paused" : <ShimmerText>{now.label}</ShimmerText>}
          </span>
        )}
        <span className="ml-auto flex items-center gap-2.5 pl-3 text-xs text-white/65">
          {seconds !== undefined && <ElapsedTime running={!paused && !done} from={seconds} />}
          {done ? <Check aria-hidden className="size-4 text-emerald-400" /> : <Ring share={at / steps.length} />}
          <ChevronDown aria-hidden className={cn("size-3.5 transition-[rotate] duration-250 motion-reduce:transition-none", open && "rotate-180")} />
        </span>
      </button>
      <Collapse open={open} className={cn(!open && "w-0")}>
        <div className="w-76 px-3 pb-3">
          <ol className="border-t border-white/10 px-1.5 py-2">
            {steps.slice(first, first + 4).map((step, n) => {
              const i = first + n
              return (
                <li
                  key={step.label}
                  aria-current={i === at ? "step" : undefined}
                  className={cn("flex h-8 items-center gap-2.5 transition-colors duration-300", i === at ? "font-medium text-white" : "text-white/60")}
                >
                  <span className="flex size-4 items-center justify-center [&_svg]:size-3.5">
                    {i < at ? <Check aria-label="Done" className="text-emerald-400" /> : (step.icon ?? <span className="size-1.5 rounded-full bg-current" />)}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{i === at && !paused ? <ShimmerText>{step.label}</ShimmerText> : step.label}</span>
                  {i === at && <span className="text-xs font-normal text-white/65">{paused ? "Paused" : "Now"}</span>}
                </li>
              )
            })}
          </ol>
          <div className="flex gap-2">
            <button type="button" disabled={done} onClick={() => onPausedChange?.(!paused)} className={cn(button, "bg-white/12 hover:bg-white/20 disabled:pointer-events-none disabled:opacity-40")}>
              {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
              {paused ? "Resume" : "Pause"}
            </button>
            <button
              type="button"
              disabled={done}
              onClick={() => {
                setOpen(false)
                onStop?.()
              }}
              className={cn(button, "bg-red-500/20 text-red-300 hover:bg-red-500/30 disabled:pointer-events-none disabled:opacity-40")}
            >
              <Square aria-hidden className="fill-current" />
              Stop
            </button>
          </div>
        </div>
      </Collapse>
    </div>
  )
}
