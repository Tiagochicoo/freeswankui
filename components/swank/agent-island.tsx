"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Collapse } from "@/components/swank/collapse"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type IslandStep = { label: string; icon?: React.ReactNode }
export type AgentIslandProps = {
  agent: string
  steps: IslandStep[]
  /** Position of the current step. */ at: number
  paused?: boolean
  onPausedChange?: (paused: boolean) => void
  onStop?: () => void
  className?: string
}

export function AgentIsland({ agent, steps, at, paused, onPausedChange, onStop, className }: AgentIslandProps) {
  const [open, setOpen] = React.useState(false)
  const done = at >= steps.length
  const now = steps[Math.min(at, steps.length - 1)]
  return (
    <div
      className={cn(
        "w-fit overflow-hidden rounded-[22px] bg-zinc-950 text-[13px] text-white shadow-lg ring-1 ring-white/10 [interpolate-size:allow-keywords] transition-[width] duration-400 ease-[cubic-bezier(.3,1.3,.5,1)] motion-reduce:transition-none",
        open && "w-72",
        className
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${agent}: ${done ? "done" : now.label}`}
        onClick={() => setOpen(!open)}
        className="flex h-11 w-full items-center gap-2.5 rounded-[22px] px-4 outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-inset"
      >
        <AgentMark name={agent} working={!paused && !done} className="text-white dark:text-white" />
        <span key={at} className="transition-[opacity,translate] duration-300 starting:translate-y-2 starting:opacity-0">
          {done ? "All done" : paused ? "Paused" : <ShimmerText>{now.label}</ShimmerText>}
        </span>
        <span className="ml-auto pl-2 text-xs text-white/60 [&_svg]:size-3.5">{done ? <Check className="text-emerald-400" /> : now.icon}</span>
      </button>
      <Collapse open={open}>
        <div className="px-4 pb-3">
          <ol className="space-y-1.5 border-t border-white/10 pt-3">
            {steps.slice(Math.max(0, at - 3), at).map((step) => (
              <li key={step.label} className="flex items-center gap-2 text-white/65">
                <Check aria-hidden className="size-3.5 text-emerald-400" />
                {step.label}
              </li>
            ))}
          </ol>
          {!done && (
            <div className="mt-3 flex gap-2">
              {[
                { text: paused ? "Resume" : "Pause", run: () => onPausedChange?.(!paused) },
                {
                  text: "Stop",
                  run: () => {
                    setOpen(false)
                    onStop?.()
                  },
                },
              ].map((item) => (
                <button
                  key={item.text}
                  type="button"
                  onClick={item.run}
                  className="h-8 flex-1 rounded-full bg-white/12 font-medium outline-none hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  {item.text}
                </button>
              ))}
            </div>
          )}
        </div>
      </Collapse>
    </div>
  )
}
