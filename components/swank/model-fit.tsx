"use client"

import * as React from "react"

import { tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type LocalModel = { name: string; /** Billions of parameters. */ size: number }
const packing = { "4-bit": 0.5, "8-bit": 1, "16-bit": 2 }

export function ModelFit({ models, memory, className }: { models: LocalModel[]; /** Memory in GB. */ memory: number; className?: string }) {
  const [bits, setBits] = React.useState<keyof typeof packing>("4-bit")
  const [ram, setRam] = React.useState(memory)
  const need = (model: LocalModel) => Math.round((model.size * packing[bits] * 1.2 + 1) * 10) / 10
  const max = Math.max(ram * 1.3, ...models.map(need).filter((value) => value < ram * 2))
  return (
    <Card
      className={className}
      title="What runs here"
      description={`${models.filter((model) => need(model) <= ram).length} of ${models.length} fit in ${ram} GB`}
      action={<SegmentedControl label="Packing" options={["4-bit", "8-bit", "16-bit"]} value={bits} onValueChange={setBits} />}
    >
      <label className="mb-4 flex items-center gap-3">
        <span className="text-muted-foreground">Memory</span>
        <input
          type="range"
          min="8"
          max="128"
          step="8"
          value={ram}
          onChange={(event) => setRam(Number(event.target.value))}
          className="flex-1 accent-blue-600"
        />
        <span className="w-12 text-right tabular-nums">{ram} GB</span>
      </label>
      <ul className="space-y-2.5">
        {models.map((model) => {
          const gb = need(model)
          const state = gb <= ram * 0.8 ? "green" : gb <= ram ? "amber" : "red"
          return (
            <li key={model.name}>
              <p className="mb-1 flex justify-between">
                <span>
                  {model.name} <span className="text-muted-foreground">{model.size}B</span>
                </span>
                <span className={cn("tabular-nums", tones[state].text)}>
                  {gb} GB, {{ green: "fits", amber: "tight", red: "too big" }[state]}
                </span>
              </p>
              <div className="relative h-1.5 rounded-full bg-foreground/8">
                <div
                  className={cn("h-full rounded-full transition-[width,background-color] duration-400", tones[state].solid)}
                  style={{ width: `${Math.min(100, (gb / max) * 100)}%` }}
                />
                <span aria-hidden className="absolute -inset-y-1 w-px bg-foreground/60" style={{ left: `${(ram / max) * 100}%` }} />
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
