"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type RouterModel = { name: string; /** Cents per thousand requests. */ price: number; /** 0 to 100 */ quality: number; ms: number }
type Goal = "Cost" | "Balanced" | "Quality"

export function ModelRouter({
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
  const height = models.length * 58
  const order: Tone[] = ["blue", "violet", "green", "amber"]
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold">Router</h3>
        <SegmentedControl label="What matters" options={["Cost", "Balanced", "Quality"]} value={goal} onValueChange={setGoal} />
      </div>
      <div className="mt-4 grid grid-cols-[110px_1fr_190px] items-center">
        <div className="rounded-xl bg-muted/60 p-3">
          <p className="text-lg font-semibold tabular-nums">{requests}</p>
          <p className="text-xs text-muted-foreground">requests a minute</p>
        </div>
        <svg aria-hidden viewBox={`0 0 200 ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }}>
          {models.map((model, i) => {
            const d = `M0 ${height / 2}C100 ${height / 2} 90 ${i * 58 + 29} 200 ${i * 58 + 29}`
            return (
              <g key={model.name} fill="none" className={tones[order[i % 4]].stroke}>
                <path d={d} strokeWidth={Math.max(1.5, share(model) * 44)} opacity="0.22" className="transition-[stroke-width] duration-500" />
                <path
                  d={d}
                  pathLength="100"
                  strokeWidth={Math.max(1.5, share(model) * 10)}
                  strokeLinecap="round"
                  strokeDasharray="5 28"
                  vectorEffect="non-scaling-stroke"
                  className="motion-safe:animate-[swank-run_1.8s_linear_infinite]"
                />
              </g>
            )
          })}
          <style href="swank-run" precedence="default">
            {"@keyframes swank-run{from{stroke-dashoffset:33}to{stroke-dashoffset:0}}"}
          </style>
        </svg>
        <ul>
          {models.map((model, i) => (
            <li key={model.name} className="flex h-[58px] items-center">
              <div className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 ring-1 ring-border/70 ring-inset">
                <span aria-hidden className={cn("size-2 rounded-full", tones[order[i % 4]].solid)} />
                <span className="flex-1">{model.name}</span>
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
            <dd className="font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
