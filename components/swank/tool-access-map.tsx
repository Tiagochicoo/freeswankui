"use client"

import * as React from "react"
import { Check, RotateCw } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type AccessTool = {
  id: string
  label: string
  icon: React.ReactNode
  state: "active" | "used" | "failed" | "unused"
  calls: { id: string; text: string; failed?: boolean }[]
}

export function ToolAccessMap({
  agent,
  tools,
  onReplay,
  className,
}: {
  agent: string
  tools: AccessTool[]
  onReplay?: (tool: string, call: string) => void
  className?: string
}) {
  const [open, setOpen] = React.useState(tools.find((tool) => tool.calls.length)?.id)
  const [replayed, setReplayed] = React.useState<string>()
  const tool = tools.find((item) => item.id === open)
  const at = (i: number) => {
    const angle = (i / tools.length) * Math.PI * 2 - Math.PI / 2
    return [50 + Math.cos(angle) * 39, 50 + Math.sin(angle) * 39]
  }
  const tone = { active: "blue", used: "green", failed: "red", unused: "gray" } as const
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <div className="relative mx-auto aspect-square w-full max-w-72">
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
          {tools.map((item, i) => {
            const [x, y] = at(i)
            return (
              <line
                key={item.id}
                x1="50"
                y1="50"
                x2={x}
                y2={y}
                strokeWidth="0.6"
                strokeDasharray={item.state === "unused" ? "1.5 1.5" : undefined}
                className={cn(tones[tone[item.state]].stroke, item.state === "active" && "animate-pulse motion-reduce:animate-none")}
              />
            )
          })}
        </svg>
        <span className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-3xl bg-card shadow-sm ring-1 ring-border">
          <AgentMark name={agent} working className="size-7" />
        </span>
        {tools.map((item, i) => {
          const [x, y] = at(i)
          return (
            <button
              key={item.id}
              type="button"
              aria-label={`${item.label}, ${item.calls.length} calls`}
              aria-pressed={open === item.id}
              onClick={() => setOpen(item.id)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className="absolute flex -translate-1/2 flex-col items-center gap-1 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  "relative flex size-10 items-center justify-center rounded-xl bg-card shadow-xs ring-1 ring-border/70 [&_svg]:size-4.5",
                  item.state === "unused" && "text-muted-foreground",
                  open === item.id && "ring-2 ring-foreground/60"
                )}
              >
                {item.icon}
                {item.state !== "unused" && (
                  <span
                    aria-hidden
                    className={cn("absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-background", tones[tone[item.state]].solid)}
                  />
                )}
              </span>
              <span className="rounded bg-background px-1 text-[11px]">{item.label}</span>
            </button>
          )
        })}
      </div>
      {tool && (
        <div className="mt-3 rounded-xl bg-muted/50 p-3">
          <p className="mb-1 font-medium">{tool.label}</p>
          {tool.calls.length ? (
            <ul>
              {tool.calls.map((call) => (
                <li key={call.id} className="flex h-8 items-center gap-2">
                  <span aria-hidden className={cn("size-1.5 rounded-full", tones[call.failed ? "red" : "green"].solid)} />
                  <span className="min-w-0 flex-1 truncate">{call.text}</span>
                  <IconButton
                    small
                    label="Run again"
                    onClick={() => {
                      setReplayed(call.id)
                      onReplay?.(tool.id, call.id)
                    }}
                  >
                    {replayed === call.id ? <Check /> : <RotateCw />}
                  </IconButton>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">Not used in this run.</p>
          )}
        </div>
      )}
    </div>
  )
}
