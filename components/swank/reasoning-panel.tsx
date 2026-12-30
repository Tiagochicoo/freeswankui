"use client"

import * as React from "react"
import { Brain, Check, ChevronDown } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Collapse } from "@/components/swank/collapse"
import { clock, useSeconds, useSteps } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type ThinkingStep = { label: string; detail?: string; sources?: string[]; icon?: React.ReactNode }
export type ReasoningPanelProps = Omit<React.ComponentProps<"div">, "children"> & {
  steps: ThinkingStep[]
  /** The step it is on, counted from 0. Past the last one it is finished. Plays by itself when left out. */ step?: number
  /** Milliseconds per step. */ speed?: number
  /** Start with every step shown. */ finished?: boolean
  /** Seconds shown when `finished` is set. */ took?: number
  /** Runs when the last step ends. */ onFinish?: () => void
}

export function ReasoningPanel({ steps, step: given, speed = 1500, finished = false, took = 12, onFinish, className, ...props }: ReasoningPanelProps) {
  const [played] = useSteps(steps.length, speed, !finished && given === undefined)
  const step = given ?? played
  const working = !finished && step < steps.length
  const seconds = useSeconds(working, finished ? took : 0)
  const [pick, setPick] = React.useState<boolean>()
  const open = pick ?? working
  const ended = React.useRef(!working)
  React.useEffect(() => {
    if (!working && !ended.current) onFinish?.()
    ended.current = !working
  }, [working]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={cn("w-full text-[13px]", className)} {...props}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setPick(!open)}
        className="group -mx-2 flex min-h-8 items-center gap-2 rounded-lg px-2 text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Brain aria-hidden className={cn("size-4 transition-colors", working && "text-brand-600 dark:text-brand-400")} />
        <span className="flex gap-1 font-medium tabular-nums">
          {working ? <ShimmerText>Thinking</ShimmerText> : "Thought"} <span>for {clock(Math.max(1, seconds))}</span>
        </span>
        {!working && (
          <span className="tabular-nums">
            {steps.length} {steps.length === 1 ? "step" : "steps"}
          </span>
        )}
        <ChevronDown aria-hidden className={cn("size-3.5 opacity-60 transition-[rotate] duration-200 motion-reduce:transition-none", !open && "-rotate-90")} />
      </button>
      <Collapse open={open}>
        <ol className="pt-2.5">
          {steps.slice(0, finished ? steps.length : step + 1).map((item, i, all) => (
            <li
              key={item.label}
              className="relative flex gap-3 pb-4 transition-[opacity,translate] duration-400 last:pb-1 motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0"
            >
              {i < all.length - 1 && <span aria-hidden className="absolute top-6 bottom-0.5 left-[7.5px] w-px bg-border" />}
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-3.5">
                {working && i === step ? <Spinner className="text-brand-600 dark:text-brand-400" /> : (item.icon ?? <Check />)}
              </span>
              <div className="min-w-0">
                <p className={cn("leading-5 transition-colors duration-300", working && i === step ? "font-medium" : "text-foreground/85")}>{item.label}</p>
                {item.detail && <p className="mt-0.5 leading-5 text-pretty text-muted-foreground">{item.detail}</p>}
                {item.sources && (
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {item.sources.map((source, n) => (
                      <li
                        key={source}
                        style={{ transitionDelay: `${n * 140}ms` }}
                        className="flex h-6 items-center gap-1.5 rounded-full bg-card pr-2.5 pl-1.5 text-xs shadow-xs ring-1 ring-border transition-[opacity,scale] duration-300 motion-safe:starting:scale-90 motion-safe:starting:opacity-0"
                      >
                        <SwankAvatar shape="square" name={source} className="size-4" />
                        {source}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Collapse>
    </div>
  )
}
