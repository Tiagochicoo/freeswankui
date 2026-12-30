"use client"

import * as React from "react"

import { useSteps } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type ThinkingLoaderProps = Omit<React.ComponentProps<"span">, "children"> & {
  phases: string[]
  /** The phase it is in, counted from 0. Past the last one it is done. Plays by itself when left out. */ step?: number
  done?: string
  /** Milliseconds per phase. */ speed?: number
}

export function ThinkingLoader({ phases, done = "Done", step: given, speed = 1800, className, ...props }: ThinkingLoaderProps) {
  const [played] = useSteps(phases.length, speed, given === undefined)
  const step = given ?? played
  const ready = step >= phases.length
  const label = React.useRef<HTMLSpanElement>(null)
  const [width, setWidth] = React.useState<number>()
  // The pill follows the length of its words instead of jumping.
  React.useLayoutEffect(() => {
    const measure = () => label.current && setWidth(label.current.offsetWidth)
    measure()
    void document.fonts?.ready.then(measure)
  }, [step])
  return (
    <span
      role="status"
      className={cn("inline-flex h-9 items-center gap-2 rounded-full bg-card pr-4 pl-3 text-[13px] font-medium shadow-[0_1px_2px_rgb(0_0_0/0.05),0_4px_12px_-4px_rgb(0_0_0/0.10)] ring-1 ring-border", className)}
      {...props}
    >
      <svg
        viewBox="0 0 16 16"
        aria-hidden
        className={cn("size-4 shrink-0 transition-colors", ready ? "text-emerald-600 dark:text-emerald-400" : "text-blue-600 dark:text-blue-400")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ready ? (
          <path d="M3.5 8.5l3 3 6-7" pathLength="1" strokeDasharray="1" className="transition-[stroke-dashoffset] duration-300 motion-safe:starting:[stroke-dashoffset:1]" />
        ) : (
          Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d="M8 1.5v3"
              transform={`rotate(${i * 45} 8 8)`}
              className="animate-pulse motion-reduce:animate-none"
              style={{ animationDelay: `${i * 125 - 1000}ms`, animationDuration: "1s" }}
            />
          ))
        )}
      </svg>
      <span className="overflow-hidden whitespace-nowrap transition-[width] duration-300 ease-[cubic-bezier(.2,.9,.3,1)] motion-reduce:transition-none" style={{ width }}>
        <span key={step} ref={label} className="inline-block transition-[opacity,translate] duration-300 motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0">
          {ready ? done : <ShimmerText>{phases[step]}</ShimmerText>}
        </span>
      </span>
    </span>
  )
}
