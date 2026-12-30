"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { Spinner } from "@/components/swank/spinner"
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
  const cell = 160
  const width = steps.length * cell
  const x = (i: number) => i * cell + cell / 2
  return (
    <div className={cn("w-full overflow-x-auto text-[13px]", className)}>
      <div className="relative mx-auto" style={{ width, height: 112 + returns.length * 28 }}>
        {steps.map((step, i) => (
          <div
            key={step.label}
            className={cn(
              "absolute top-0.5 h-24 rounded-2xl bg-card p-3 shadow-xs ring-1 ring-border/70",
              step.state === "working" && "ring-2 ring-blue-500",
              step.state === "waiting" && "opacity-65"
            )}
            style={{ left: i * cell + 8, width: cell - 16 }}
          >
            <div className="flex items-center justify-between">
              <AgentMark name={step.agent} working={step.state === "working"} />
              {step.state === "done" ? (
                <Check aria-label="Done" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                step.state === "working" && <Spinner className="size-3.5" />
              )}
            </div>
            <p className="mt-2 font-medium">{step.label}</p>
            <p className="truncate text-xs text-muted-foreground">{step.note ?? step.agent}</p>
          </div>
        ))}
        <svg
          role="img"
          aria-label={returns.map((item) => `${steps[item.from].label} went back to ${steps[item.to].label} ${item.count} times`).join(", ")}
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
