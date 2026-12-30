"use client"

import * as React from "react"
import { Timer } from "lucide-react"

import { cn } from "@/lib/utils"

export function StepsPath({
  heading,
  steps,
  className,
}: {
  heading?: React.ReactNode
  steps: { title: string; text: string; picture?: React.ReactNode; time?: string }[]
  className?: string
}) {
  const list = React.useRef<HTMLOListElement>(null)
  const [part, setPart] = React.useState(0)
  React.useEffect(() => {
    const run = () => {
      const box = list.current!.getBoundingClientRect()
      setPart(Math.min(1, Math.max(0, (innerHeight * 0.6 - box.top) / box.height)))
    }
    run()
    addEventListener("scroll", run, { passive: true, capture: true })
    addEventListener("resize", run)
    return () => {
      removeEventListener("scroll", run, { capture: true })
      removeEventListener("resize", run)
    }
  }, [])
  return (
    <section className={cn("mx-auto w-full max-w-4xl px-5 py-16", className)}>
      {heading && <div className="mb-14">{heading}</div>}
      <ol ref={list} className="relative space-y-12">
        <span aria-hidden className="absolute top-2 bottom-2 left-5 w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-border">
          <span className="block h-full origin-top bg-brand-600 dark:bg-brand-500" style={{ scale: `1 ${part}` }} />
        </span>
        {steps.map((step, i) => {
          const on = part >= i / steps.length + 0.02
          return (
            <li key={step.title} className="relative grid gap-5 pl-16 sm:grid-cols-[1fr_240px] sm:gap-10">
              <span
                aria-hidden
                className={cn(
                  "absolute top-0 left-0 flex size-10 items-center justify-center rounded-full text-sm font-semibold tabular-nums ring-4 ring-background transition-colors duration-500",
                  on ? "bg-brand-600 text-white dark:bg-brand-500" : "bg-muted text-muted-foreground"
                )}
              >
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="text-xl font-semibold tracking-[-0.025em]">{step.title}</h3>
                <p className="mt-2 leading-7 text-pretty text-muted-foreground">{step.text}</p>
                {step.time && (
                  <p className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
                    <Timer aria-hidden className="size-3.5" />
                    {step.time}
                  </p>
                )}
              </div>
              {step.picture && <div className="h-40 overflow-hidden rounded-2xl ring-1 ring-border/70">{step.picture}</div>}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
