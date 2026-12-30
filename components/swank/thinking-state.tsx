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
export type ThinkingStateProps = {
  steps: ThinkingStep[]
  /** Milliseconds per step. */ speed?: number
  /** Start with every step shown. */ finished?: boolean
  /** Seconds shown when `finished` is set. */ took?: number
  className?: string
}

export function ThinkingState({ steps, speed = 1500, finished = false, took = 12, className }: ThinkingStateProps) {
  const [step] = useSteps(steps.length, speed, !finished)
  const working = !finished && step < steps.length
  const seconds = useSeconds(working, finished ? took : 0)
  const [pick, setPick] = React.useState<boolean>()
  const open = pick ?? working
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setPick(!open)}
        className="flex items-center gap-2 rounded-lg py-1 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Brain aria-hidden className="size-4" />
        {working ? <ShimmerText>Thinking</ShimmerText> : "Thought"}
        <span className="tabular-nums">for {clock(Math.max(1, seconds))}</span>
        <ChevronDown aria-hidden className={cn("size-3.5 transition-[rotate]", !open && "-rotate-90")} />
      </button>
      <Collapse open={open}>
        <ol className="pt-2">
          {steps.slice(0, finished ? steps.length : step + 1).map((item, i, all) => (
            <li
              key={item.label}
              className="relative flex gap-3 pb-4 transition-[opacity,translate] duration-400 last:pb-1 starting:translate-y-1 starting:opacity-0"
            >
              {i < all.length - 1 && <span aria-hidden className="absolute top-5 bottom-0 left-[7.5px] w-px bg-border" />}
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-3.5">
                {working && i === step ? <Spinner /> : (item.icon ?? <Check />)}
              </span>
              <div className="min-w-0">
                <p>{item.label}</p>
                {item.detail && <p className="mt-0.5 leading-5 text-muted-foreground">{item.detail}</p>}
                {item.sources && (
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {item.sources.map((source, n) => (
                      <li
                        key={source}
                        style={{ transitionDelay: `${n * 140}ms` }}
                        className="flex h-6 items-center gap-1.5 rounded-full bg-muted px-2 text-xs transition-[opacity,scale] duration-300 starting:scale-90 starting:opacity-0"
                      >
                        <SwankAvatar shape="square" name={source} className="size-3.5 text-[6px]" />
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
