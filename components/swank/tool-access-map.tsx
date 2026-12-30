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

export type ToolAccessMapProps = Omit<React.ComponentProps<"div">, "children"> & {
  agent: string
  tools: AccessTool[]
  onReplay?: (tool: string, call: string) => void
}

const words = { active: "In use", used: "Used", failed: "Failed", unused: "Not used" }

export function ToolAccessMap({ agent, tools, onReplay, className, ...props }: ToolAccessMapProps) {
  const [open, setOpen] = React.useState(tools.find((tool) => tool.calls.length)?.id)
  const [replayed, setReplayed] = React.useState<string>()
  React.useEffect(() => {
    if (!replayed) return
    const timer = setTimeout(() => setReplayed(undefined), 1600)
    return () => clearTimeout(timer)
  }, [replayed])
  const tool = tools.find((item) => item.id === open)
  const at = (i: number) => {
    const angle = (i / tools.length) * Math.PI * 2 - Math.PI / 2
    return [50 + Math.cos(angle) * 38, 50 + Math.sin(angle) * 38]
  }
  const tone = { active: "blue", used: "green", failed: "red", unused: "gray" } as const
  return (
    <div className={cn("@container w-full text-[13px]", className)} {...props}>
      <div className="grid items-center gap-x-6 gap-y-3 @md:grid-cols-[minmax(0,18rem)_1fr]">
        <div className="relative mx-auto my-2 aspect-square w-full max-w-72">
          <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
            {tools.map((item, i) => {
              const [x, y] = at(i)
              return (
                <g key={item.id}>
                  <line
                    x1="50"
                    y1="50"
                    x2={x}
                    y2={y}
                    strokeWidth={open === item.id ? 0.9 : 0.55}
                    strokeLinecap="round"
                    strokeDasharray={item.state === "unused" ? "0.1 1.8" : undefined}
                    className={cn("transition-[stroke-width] duration-200", tones[tone[item.state]].stroke)}
                  />
                  {item.state === "active" && (
                    <circle r="1.2" className="fill-blue-500 motion-reduce:hidden">
                      <animateMotion dur="1.2s" repeatCount="indefinite" path={`M50 50L${x} ${y}`} />
                    </circle>
                  )}
                </g>
              )
            })}
          </svg>
          <span className="absolute top-1/2 left-1/2 flex size-18 -translate-1/2 flex-col items-center justify-center gap-1 rounded-3xl bg-card shadow-[0_1px_2px_rgb(0_0_0/0.06),0_10px_24px_-10px_rgb(0_0_0/0.18)] ring-1 ring-border">
            <AgentMark name={agent} working={tools.some((item) => item.state === "active")} className="size-7" />
            <span className="max-w-16 truncate text-[11px] leading-3.5 font-medium">{agent}</span>
          </span>
          {tools.map((item, i) => {
            const [x, y] = at(i)
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`${item.label}, ${words[item.state].toLowerCase()}, ${item.calls.length} calls`}
                aria-pressed={open === item.id}
                onClick={() => setOpen(item.id)}
                style={{ left: `${x}%`, top: `${y}%` }}
                className={cn(
                  "group absolute flex size-11 -translate-1/2 items-center justify-center rounded-[14px] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.06),0_4px_12px_-4px_rgb(0_0_0/0.10)] ring-1 ring-border transition-[box-shadow,scale] duration-150 outline-none hover:ring-foreground/30 focus-visible:ring-2 focus-visible:ring-ring active:scale-95 [&_svg]:size-4.5",
                  item.state === "unused" && "text-muted-foreground",
                  open === item.id && "ring-2 ring-foreground hover:ring-foreground"
                )}
              >
                {item.icon}
                {item.state !== "unused" && (
                  <span aria-hidden className={cn("absolute -top-1 -right-1 size-3 rounded-full border-2 border-background", tones[tone[item.state]].solid)} />
                )}
                {/* The name goes on the far side, so the line never runs through it. */}
                <span className={cn("absolute text-xs leading-4 whitespace-nowrap", y < 49 ? "bottom-full mb-1" : "top-full mt-1", open === item.id ? "font-medium text-foreground" : "text-muted-foreground")}>
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
        {tool && (
          <div key={tool.id} className="min-h-32 rounded-2xl bg-muted/50 p-2 ring-1 ring-border/60 transition-opacity duration-200 motion-safe:starting:opacity-0">
            <p className="flex items-center gap-2 px-2 pt-1.5 pb-2 font-medium [&_svg]:size-4">
              {tool.icon}
              {tool.label}
              <span className={cn("ml-auto text-xs font-normal", tones[tone[tool.state]].text)}>{words[tool.state]}</span>
            </p>
            {tool.calls.length ? (
              <ul className="overflow-hidden rounded-xl bg-card shadow-xs ring-1 ring-border/70">
                {tool.calls.map((call) => (
                  <li key={call.id} className="flex min-h-10 items-center gap-2.5 border-border/70 py-1 pr-1 pl-3 not-first:border-t">
                    <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", tones[call.failed ? "red" : "green"].solid)} />
                    <span className="min-w-0 flex-1 leading-4.5">
                      {call.text}
                      {call.failed && <span className="sr-only">, failed</span>}
                    </span>
                    {onReplay && (
                      <IconButton
                        label={replayed === call.id ? "Started" : "Run again"}
                        onClick={() => {
                          setReplayed(call.id)
                          onReplay(tool.id, call.id)
                        }}
                      >
                        {replayed === call.id ? <Check className="text-emerald-600 dark:text-emerald-400" /> : <RotateCw />}
                      </IconButton>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-2 pb-2 text-muted-foreground">Not used in this run.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
