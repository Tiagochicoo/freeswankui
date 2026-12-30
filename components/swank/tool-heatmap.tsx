"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export type ToolDays = { tool: string; /** Calls per day, oldest first. */ calls: number[]; tone?: Tone }

export function ToolHeatmap({ tools, title = "Tool calls today", className }: { tools: ToolDays[]; title?: string; className?: string }) {
  const [over, setOver] = React.useState<string>()
  const order: Tone[] = ["blue", "violet", "green", "amber", "red"]
  const max = Math.max(...tools.flatMap((tool) => tool.calls), 1)
  const today = tools.reduce((sum, tool) => sum + (tool.calls.at(-1) ?? 0), 0)
  return (
    <Card className={className} title={title} description={over ?? `${tools[0].calls.length} days`}>
      <p className="text-2xl font-semibold tracking-[-0.02em] tabular-nums">{today}</p>
      <ul className="mt-4 space-y-2.5" onMouseLeave={() => setOver(undefined)}>
        {tools.map((tool, i) => (
          <li key={tool.tool} className="flex items-center gap-3">
            <span className="w-20 shrink-0 truncate">{tool.tool}</span>
            <span role="img" aria-label={`${tool.calls.reduce((a, b) => a + b, 0)} calls`} className="flex flex-1 justify-between">
              {tool.calls.map((count, day) => (
                <span
                  key={day}
                  onMouseEnter={() =>
                    setOver(`${tool.tool}: ${count} calls ${day === tool.calls.length - 1 ? "today" : `${tool.calls.length - 1 - day} days ago`}`)
                  }
                  className="flex h-3 max-w-3 min-w-0 flex-1 items-center justify-center"
                >
                  <span
                    className={cn("shrink-0 rounded-full", count ? tones[tool.tone ?? order[i % 5]].solid : "bg-foreground/12")}
                    style={{
                      width: count ? 5 + (count / max) * 7 : 3,
                      height: count ? 5 + (count / max) * 7 : 3,
                      opacity: count ? 0.35 + (count / max) * 0.65 : 1,
                    }}
                  />
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
