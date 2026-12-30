"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { Spinner } from "@/components/swank/spinner"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type LoopStep = { agent: string; label: string; state: "done" | "working" | "waiting"; note?: string }

export function ReworkLoop({
  steps,
  returns,
  className,
}: {
  steps: LoopStep[]
  /** Trips back as positions, with a count. */ returns: { from: number; to: number; count: number; why?: string }[]
  className?: string
}) {
  const [over, setOver] = React.useState<number>()
  const [box, room] = useWidth<HTMLDivElement>()
  const cell = 160
  const width = steps.length * cell
  const x = (i: number) => i * cell + cell / 2
  const trips = returns.map((item) => `${steps[item.from].label} went back to ${steps[item.to].label} ${item.count} times`).join(", ")
  const mark = (step: LoopStep) =>
    step.state === "done" ? (
      <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
    ) : (
      step.state === "working" && <Spinner className="size-3.5" />
    )
  // Too narrow for a row: the steps go down the page and the trips back run up the right side.
  if (room > 0 && room < width) {
    const [row, gap] = [58, 14]
    const lane = 60 + returns.length * 16
    const right = Math.min(room, 420) - lane
    const mid = (i: number) => i * (row + gap) + row / 2 + 2
    return (
      <div ref={box} className={cn("w-full text-[13px]", className)}>
        <div className="relative mx-auto max-w-105">
          <ol className="py-0.5" style={{ display: "grid", gap, marginRight: lane }}>
            {steps.map((step) => (
              <li
                key={step.label}
                style={{ height: row }}
                className={cn(
                  "flex items-center gap-3 rounded-2xl bg-card px-3.5 shadow-xs ring-1 ring-border/70",
                  step.state === "working" && "ring-2 ring-brand-500",
                  step.state === "waiting" && "opacity-75"
                )}
              >
                <AgentMark name={step.agent} working={step.state === "working"} />
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{step.label}</p>
                  <p className="truncate text-xs text-muted-foreground">{step.note ?? step.agent}</p>
                </div>
                {mark(step)}
              </li>
            ))}
          </ol>
          <svg role="img" aria-label={trips} className="pointer-events-none absolute inset-0 size-full overflow-visible">
            {returns.map((item, i) => {
              const lands = returns.slice(0, i).filter((other) => other.to === item.to).length
              const [a, b, x] = [mid(item.from), mid(item.to) + 8 - lands * 16, right + 26 + i * 18]
              return (
                <g key={i} fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={tones.amber.stroke}>
                  <path d={`M${right + 4} ${a}H${x - 10}Q${x} ${a} ${x} ${a - 10}V${b + 10}Q${x} ${b} ${x - 10} ${b}H${right + 5}`} />
                  <path d={`M${right + 9} ${b - 4}L${right + 4} ${b}L${right + 9} ${b + 4}`} />
                </g>
              )
            })}
          </svg>
          {returns.map((item, i) => (
            <span
              key={i}
              aria-hidden
              className="absolute -translate-y-1/2 rounded-full bg-card px-2 py-0.5 text-[11px] whitespace-nowrap ring-1 ring-border"
              style={{ left: right + 14 + i * 18, top: (mid(item.from) + mid(item.to)) / 2 + 4 }}
            >
              {item.count}x {item.why}
            </span>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div ref={box} className={cn("w-full overflow-x-auto text-[13px]", className)}>
      <div className="relative mx-auto" style={{ width, height: 112 + returns.length * 28 }}>
        {steps.map((step, i) => (
          <div
            key={step.label}
            className={cn(
              "absolute top-0.5 h-24 rounded-2xl bg-card p-3 shadow-xs ring-1 ring-border/70",
              step.state === "working" && "ring-2 ring-brand-500",
              step.state === "waiting" && "opacity-75"
            )}
            style={{ left: i * cell + 8, width: cell - 16 }}
          >
            <div className="flex items-center justify-between">
              <AgentMark name={step.agent} working={step.state === "working"} />
              {mark(step)}
            </div>
            <p className="mt-2 font-medium">{step.label}</p>
            <p className="truncate text-xs text-muted-foreground">{step.note ?? step.agent}</p>
          </div>
        ))}
        <svg
          role="img"
          aria-label={trips}
          width={width}
          height={12 + returns.length * 28}
          className="absolute top-[100px] left-0 overflow-visible"
        >
          {returns.map((item, i) => {
            // Trips to the same step land side by side.
            const lands = returns.slice(0, i).filter((other) => other.to === item.to).length
            const [a, b, y] = [x(item.from), x(item.to) - 8 + lands * 22, 24 + i * 28]
            return (
              <g
                key={i}
                onMouseEnter={() => setOver(i)}
                onMouseLeave={() => setOver(undefined)}
                className={cn("transition-opacity", over !== undefined && over !== i && "opacity-30")}
              >
                <path
                  d={`M${a} 0V${y - 10}Q${a} ${y} ${a - 10} ${y}H${b + 10}Q${b} ${y} ${b} ${y - 10}V3`}
                  fill="none"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className={tones.amber.stroke}
                />
                <path d={`M${b - 4} 6L${b} 1L${b + 4} 6`} fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={tones.amber.stroke} />
                <rect x={(a + b) / 2 - 46} y={y - 10} width="92" height="20" rx="10" className="fill-card stroke-border" />
                <text x={(a + b) / 2} y={y + 4} textAnchor="middle" className="fill-foreground text-[11px]">
                  {item.count}x {item.why}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
