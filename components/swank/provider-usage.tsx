"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { shortTokens } from "@/components/swank/context-window"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type ProviderUsage = { provider: string; models: { name: string; Tokens: number; Cost: number; Requests: number }[] }

export function ProviderUsage({ usage, className }: { usage: ProviderUsage[]; className?: string }) {
  const [unit, setUnit] = React.useState<"Tokens" | "Cost" | "Requests">("Tokens")
  const [over, setOver] = React.useState<string>()
  const sum = (item: ProviderUsage) => item.models.reduce((total, model) => total + model[unit], 0)
  const max = Math.max(...usage.map(sum))
  const show = (value: number) => (unit === "Cost" ? `$${value.toLocaleString("en-US")}` : shortTokens(value))
  const order: Tone[] = ["blue", "violet", "green", "amber"]
  return (
    <Card
      className={className}
      title={<span className="tabular-nums">{show(usage.reduce((total, item) => total + sum(item), 0))}</span>}
      description={over ?? "all models, this month"}
      action={<SegmentedControl label="Unit" options={["Tokens", "Cost", "Requests"]} value={unit} onValueChange={setUnit} />}
    >
      <ul className="space-y-4">
        {usage
          .toSorted((a, b) => sum(b) - sum(a))
          .map((item) => {
            const tone = order[usage.indexOf(item) % 4]
            return (
              <li key={item.provider}>
                <p className="mb-1.5 flex justify-between">
                  <span className="font-medium">{item.provider}</span>
                  <span className="text-muted-foreground tabular-nums">{show(sum(item))}</span>
                </p>
                <div className="flex h-5 gap-0.5 rounded-md bg-foreground/5" onMouseLeave={() => setOver(undefined)}>
                  {item.models.map((model, i) => (
                    <span
                      key={model.name}
                      onMouseEnter={() => setOver(`${model.name}: ${show(model[unit])}`)}
                      title={model.name}
                      className={cn("rounded-[min(5px,var(--radius,5px))] transition-[width] duration-500 hover:brightness-110 motion-reduce:transition-none", tones[tone].solid)}
                      style={{ width: `${(model[unit] / max) * 100}%`, opacity: 1 - i * 0.28 }}
                    />
                  ))}
                </div>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  {item.models.map((model, i) => (
                    <li key={model.name} className="flex items-center gap-1.5">
                      <span aria-hidden className={cn("size-2 rounded-[3px]", tones[tone].solid)} style={{ opacity: 1 - i * 0.28 }} />
                      {model.name}
                      <span className="text-foreground tabular-nums">{show(model[unit])}</span>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
      </ul>
    </Card>
  )
}
