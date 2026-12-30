"use client"

import * as React from "react"
import { ArrowDown, ArrowUpDown } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { CodeBlock } from "@/components/swank/code-block"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type NetworkCall = {
  id: string
  name: string
  kind: "Model" | "Tool"
  status: number
  /** Milliseconds since the start. */ start: number
  ms: number
  size: string
  request: string
  response: string
  tries?: number
}

export function ToolCallsNetwork({ calls, className }: { calls: NetworkCall[]; className?: string }) {
  const [filter, setFilter] = React.useState<"All" | "Model" | "Tool" | "Failed">("All")
  const [sort, setSort] = React.useState<"start" | "ms">("start")
  const [picked, setPicked] = React.useState<string | undefined>(calls[1]?.id)
  const end = Math.max(...calls.map((call) => call.start + call.ms))
  const rows = calls
    .filter((call) => filter === "All" || (filter === "Failed" ? call.status >= 400 : call.kind === filter))
    .toSorted((a, b) => (sort === "ms" ? b.ms - a.ms : a.start - b.start))
  const call = calls.find((item) => item.id === picked)
  return (
    <div className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-border/70 p-2 pr-4">
        <SegmentedControl label="Show" options={["All", "Model", "Tool", "Failed"]} value={filter} onValueChange={setFilter} />
        <span className="text-xs text-muted-foreground tabular-nums">
          {rows.length} calls, {(end / 1000).toFixed(1)}s
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-140 table-fixed text-left">
          <thead>
            <tr className="h-8 border-b border-border/70 text-xs text-muted-foreground">
              <th className="w-40 px-4 font-medium">Name</th>
              <th className="w-16 font-medium">Status</th>
              <th className="w-16 font-medium">Size</th>
              <th className="w-20 font-medium" aria-sort={sort === "ms" ? "descending" : "none"}>
                <button
                  type="button"
                  onClick={() => setSort(sort === "ms" ? "start" : "ms")}
                  className="flex items-center gap-1 rounded outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Time{sort === "ms" ? <ArrowDown className="size-3" /> : <ArrowUpDown className="size-3 opacity-50" />}
                </button>
              </th>
              <th className="pr-4 font-medium">Waterfall</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr
                key={item.id}
                onClick={() => setPicked(picked === item.id ? undefined : item.id)}
                className={cn("h-8 cursor-pointer border-b border-border/50 hover:bg-muted/50", picked === item.id && "bg-muted/70")}
              >
                <td className="truncate px-4">
                  <button
                    type="button"
                    aria-expanded={picked === item.id}
                    className="rounded font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.name}
                  </button>
                  {item.tries && <span className="ml-1.5 text-xs text-muted-foreground">x{item.tries}</span>}
                </td>
                <td className={cn("tabular-nums", item.status >= 400 ? tones.red.text : "text-muted-foreground")}>{item.status}</td>
                <td className="text-muted-foreground tabular-nums">{item.size}</td>
                <td className="text-muted-foreground tabular-nums">{item.ms >= 1000 ? `${(item.ms / 1000).toFixed(1)} s` : `${item.ms} ms`}</td>
                <td className="pr-4">
                  <span className="relative block h-3">
                    <span
                      className={cn(
                        "absolute inset-y-0 min-w-1 rounded-[3px]",
                        item.status >= 400 ? tones.red.solid : item.kind === "Model" ? tones.blue.solid : tones.amber.solid
                      )}
                      style={{ left: `${(item.start / end) * 100}%`, width: `${(item.ms / end) * 100}%` }}
                    />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {call && (
        <div className="grid gap-3 border-t border-border/70 bg-muted/30 p-3 sm:grid-cols-2">
          <CodeBlock title="Request" lineNumbers={false} code={call.request} />
          <CodeBlock title="Response" lineNumbers={false} code={call.response} />
        </div>
      )}
    </div>
  )
}
