import * as React from "react"

import { cn } from "@/lib/utils"

type Spot = { label: string; icon: React.ReactNode }
const keyframes = "@keyframes swank-pulse-run { from { stroke-dashoffset: 1.15 } to { stroke-dashoffset: -0.15 } }"

/** Shows your product in the middle and the tools it talks to on both sides, with light traveling between them. */
export function HubFlow({ center, left, right, color = "#6366f1", className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { center: React.ReactNode; left: Spot[]; right: Spot[]; color?: string }) {
  const y = (i: number, count: number) => ((i + 0.5) / count) * 100
  const lines = [
    ...left.map((_, i) => `M 8 ${y(i, left.length)} C 32 ${y(i, left.length)}, 28 50, 50 50`),
    ...right.map((_, i) => `M 50 50 C 72 50, 68 ${y(i, right.length)}, 92 ${y(i, right.length)}`),
  ]
  const column = (spots: Spot[]) => (
    <ul className="relative flex flex-col justify-around">
      {spots.map((spot) => (
        <li key={spot.label} title={spot.label} className="flex size-12 items-center justify-center rounded-xl bg-card shadow-sm ring-1 ring-border [&>svg]:size-5">
          {spot.icon}
          <span className="sr-only">{spot.label}</span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className={cn("relative flex h-64 w-full max-w-xl justify-between", className)} {...props}>
      <style href="swank-pulse-run" precedence="default">{keyframes}</style>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
        {lines.map((line, i) => (
          <React.Fragment key={i}>
            <path d={line} className="stroke-border" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path
              d={line}
              pathLength={1}
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="[stroke-dasharray:0.14_2] [stroke-dashoffset:1.15] motion-safe:animate-[swank-pulse-run_2.8s_ease-in-out_infinite] motion-reduce:hidden"
              style={{ animationDelay: `${i < left.length ? i * 0.35 : 1.3 + (i - left.length) * 0.35}s` }}
            />
          </React.Fragment>
        ))}
      </svg>
      {column(left)}
      <div className="relative flex size-20 items-center justify-center self-center rounded-2xl bg-card shadow-lg ring-1 ring-border [&>svg]:size-8">{center}</div>
      {column(right)}
    </div>
  )
}
