"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type RouterModel = { name: string; /** Cents per thousand requests. */ price: number; /** 0 to 100 */ quality: number; ms: number }
const ink = ["text-brand-600 dark:text-brand-400", "text-violet-600 dark:text-violet-400", "text-emerald-600 dark:text-emerald-400", "text-amber-600 dark:text-amber-400"]

type Goal = "Cost" | "Balanced" | "Quality"

export function TrafficMixer({
  models,
  requests,
  className,
}: {
  models: RouterModel[]
  /** Requests per minute. */ requests: number
  className?: string
}) {
  const [goal, setGoal] = React.useState<Goal>("Balanced")
  const cheap = Math.min(...models.map((model) => model.price))
  const score = (model: RouterModel) => {
    const low = cheap / model.price
    const good = (model.quality / 100) ** 6
    return goal === "Cost" ? low ** 1.4 : goal === "Quality" ? good * 1.5 : Math.sqrt(low) * good
  }
  const sum = models.reduce((total, model) => total + score(model), 0)
  const share = (model: RouterModel) => score(model) / sum
  const mean = (key: "price" | "quality" | "ms") => models.reduce((total, model) => total + share(model) * model[key], 0)
  const order: Tone[] = ["blue", "violet", "green", "amber"]
  // The bands add up to the height of the box they leave, and each one lands in the middle of its model.
  const row = 56
  const height = models.length * row
  const stack = Math.min(96, height - 24)
  const [width, setWidth] = React.useState(200)
  const field = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    const read = () => setWidth(field.current!.clientWidth)
    read()
    const observer = new ResizeObserver(read)
    observer.observe(field.current!)
    return () => observer.disconnect()
  }, [])
  let used = 0
  const bands = models.map((model, i) => {
    const size = share(model) * stack
    const from = (height - stack) / 2 + used
    used += size
    const to = i * row + row / 2 - Math.min(size, 34) / 2
    const end = to + Math.min(size, 34)
    const [m, a, b] = [width / 2, from + size / 2, (to + end) / 2]
    return {
      fill: `M0 ${from}C${m} ${from} ${m} ${to} ${width} ${to}V${end}C${m} ${end} ${m} ${from + size} 0 ${from + size}Z`,
      line: `M0 ${a}C${m} ${a} ${m} ${b} ${width} ${b}`,
    }
  })
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold tracking-[-0.01em]">Router</h3>
        <SegmentedControl label="What matters" options={["Cost", "Balanced", "Quality"]} value={goal} onValueChange={setGoal} />
      </div>
      <div className="mt-4 grid grid-cols-[78px_1fr_140px] items-center sm:grid-cols-[120px_1fr_200px]">
        <div className="flex flex-col justify-center rounded-xl bg-muted/70 px-3 ring-1 ring-border/60 sm:px-4" style={{ height: stack }}>
          <p className="text-xl leading-6 font-semibold tracking-[-0.02em] tabular-nums">{requests.toLocaleString("en-US")}</p>
          <p className="mt-0.5 text-xs leading-4 text-muted-foreground">requests a minute</p>
        </div>
        <div ref={field} className="min-w-0 self-stretch">
          <svg aria-hidden width={width} height={height} className="block">
            {models.map((model, i) => (
              <g key={model.name} className={ink[i % 4]}>
                <path d={bands[i].fill} fill="currentColor" opacity="0.16" className="transition-[d] duration-500 ease-out motion-reduce:transition-none" />
                {/* One dot for each request in a sample, so a busy model gets more of them. */}
                {Array.from({ length: Math.round(share(model) * 12) }, (_, n, all = Math.round(share(model) * 12)) => (
                  <circle key={`${goal}-${n}`} r="2.5" fill="currentColor" className="motion-reduce:hidden">
                    <animateMotion dur="2.4s" begin={`${-(2.4 * (n + i / 3)) / all}s`} repeatCount="indefinite" path={bands[i].line} />
                  </circle>
                ))}
              </g>
            ))}
          </svg>
        </div>
        <ul>
          {models.map((model, i) => (
            <li key={model.name} className="flex items-center" style={{ height: row }}>
              <div className="flex h-11 w-full items-center gap-2.5 rounded-xl bg-card px-3 shadow-xs ring-1 ring-border">
                <span aria-hidden className={cn("size-2 shrink-0 rounded-full", tones[order[i % 4]].solid)} />
                <span className="min-w-0 flex-1 truncate">{model.name}</span>
                <span className="font-medium tabular-nums">{Math.round(share(model) * 100)}%</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-border/70 pt-3">
        {[
          ["Price per 1,000", `$${(mean("price") / 100).toFixed(2)}`],
          ["Quality", `${mean("quality").toFixed(0)} / 100`],
          ["First word", `${Math.round(mean("ms"))} ms`],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 text-[15px] font-semibold tracking-[-0.01em] tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
