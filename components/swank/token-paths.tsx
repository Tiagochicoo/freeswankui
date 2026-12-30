"use client"

import * as React from "react"

import { type Tone } from "@/components/swank/badge"
import { shortTokens } from "@/components/swank/context-window"
import { Sankey } from "@/components/swank/sankey"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type TokenPathsProps = {
  sources: { label: string; tokens: Record<string, number> }[]
  models: { name: string; /** Dollars per million tokens. */ price: number }[]
  /** Share of tokens per outcome for each model, 0 to 1. */ outcomes: { label: string; tone: Tone; share: Record<string, number> }[]
  className?: string
}

export function TokenPaths({ sources, models, outcomes, className }: TokenPathsProps) {
  const [unit, setUnit] = React.useState<"Tokens" | "Cost">("Tokens")
  const worth = (tokens: number, model: string) => (unit === "Tokens" ? tokens : (tokens * models.find((m) => m.name === model)!.price) / 1e6)
  const into = (model: string) => sources.reduce((sum, source) => sum + (source.tokens[model] ?? 0), 0)
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-semibold">Where tokens go</h3>
        <SegmentedControl label="Unit" options={["Tokens", "Cost"]} value={unit} onValueChange={setUnit} />
      </div>
      <Sankey
        label={`${unit} from source to outcome`}
        format={(value) => (unit === "Tokens" ? shortTokens(value) : `$${value.toFixed(2)}`)}
        nodes={[
          ...sources.map((source) => ({ id: `s-${source.label}`, label: source.label, column: 0, tone: "gray" as const })),
          ...models.map((model, i) => ({ id: model.name, label: model.name, column: 1, tone: (["blue", "violet", "amber"] as const)[i % 3] })),
          ...outcomes.map((outcome) => ({ id: `o-${outcome.label}`, label: outcome.label, column: 2, tone: outcome.tone })),
        ]}
        links={[
          ...sources.flatMap((source) =>
            Object.entries(source.tokens).map(([model, tokens]) => ({ from: `s-${source.label}`, to: model, value: worth(tokens, model) }))
          ),
          ...models.flatMap((model) =>
            outcomes
              .filter((outcome) => outcome.share[model.name])
              .map((outcome) => ({
                from: model.name,
                to: `o-${outcome.label}`,
                value: worth(into(model.name) * outcome.share[model.name], model.name),
              }))
          ),
        ]}
      />
    </div>
  )
}
