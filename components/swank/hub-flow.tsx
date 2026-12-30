import * as React from "react"

import { cn } from "@/lib/utils"

export type HubSpot = { label: string; icon: React.ReactNode; note?: string; color?: string }

const loop = 3.6
const keyframes = `
@keyframes swank-hub-run { 0% { stroke-dashoffset: 1.2 } 45%, 100% { stroke-dashoffset: -0.1 } }
@keyframes swank-hub-ring { 0% { opacity: 0.55; scale: 1 } 70%, 100% { opacity: 0; scale: 1.75 } }`

/** Shows your product in the middle and the tools it talks to on both sides, with light traveling between them. */
export function HubFlow({
  center,
  title,
  left,
  right,
  color = "#6366f1",
  labels = true,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "title"> & {
  center: React.ReactNode
  /** Shown under the middle tile. */
  title?: string
  left: HubSpot[]
  right: HubSpot[]
  color?: string
  /** Writes the name next to each icon when there is room. */
  labels?: boolean
}) {
  const id = React.useId()
  const y = (i: number, count: number) => ((i + 0.5) / count) * 100
  const column = (spots: HubSpot[], side: "left" | "right") => (
    <ul className={cn("relative flex flex-col justify-around", side === "right" && "items-end")}>
      {spots.map((spot) => (
        <li
          key={spot.label}
          className={cn(
            "relative flex items-center gap-2.5 rounded-2xl bg-card p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_14px_-6px_rgb(0_0_0/0.16)] ring-1 ring-border dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_8px_16px_-6px_black]",
            labels && "@md:w-36"
          )}
        >
          <span
            className={cn("flex size-10 shrink-0 items-center justify-center rounded-[10px] shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_0_0_1px_rgb(0_0_0/0.06)] [&>svg]:size-5", spot.color ? "text-white" : "bg-muted text-foreground dark:shadow-none")}
            style={spot.color ? { background: `linear-gradient(color-mix(in oklab, ${spot.color} 82%, white), ${spot.color})` } : undefined}
          >
            {spot.icon}
          </span>
          <span className={cn("sr-only min-w-0", labels && "@md:not-sr-only @md:pr-1.5")}>
            <span className="block truncate text-[13px] leading-tight font-medium">{spot.label}</span>
            {spot.note && <span className="block truncate text-[11px] leading-snug text-muted-foreground tabular-nums">{spot.note}</span>}
          </span>
          {/* The port its line plugs into. */}
          <span aria-hidden className={cn("absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-card ring-[1.5px] ring-muted-foreground/50", side === "left" ? "-right-1" : "-left-1")} />
        </li>
      ))}
    </ul>
  )
  const wires = (spots: HubSpot[], side: "left" | "right") => (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full min-w-6 flex-1 overflow-visible" fill="none">
      {spots.map((spot, i) => {
        const at = y(i, spots.length)
        const d = side === "left" ? `M 0 ${at} C 55 ${at}, 45 50, 100 50` : `M 0 50 C 55 50, 45 ${at}, 100 ${at}`
        return (
          <React.Fragment key={spot.label}>
            <path d={d} className="stroke-foreground/15" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            {[6, 2].map((width) => (
              <path
                key={width}
                d={d}
                pathLength={1}
                stroke={spot.color ?? color}
                strokeOpacity={width === 6 ? 0.22 : 1}
                strokeWidth={width}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="[stroke-dasharray:0.2_3] [stroke-dashoffset:1.2] motion-safe:animate-[swank-hub-run_ease-in-out_infinite_both] motion-reduce:hidden"
                style={{ animationName: `swank-hub-run`, animationDuration: `${loop}s`, animationDelay: `${i * 0.4 + (side === "left" ? 0 : loop * 0.36)}s` }}
              />
            ))}
          </React.Fragment>
        )
      })}
    </svg>
  )
  return (
    <div className={cn("@container w-full max-w-xl", className)} {...props}>
      <style href="swank-hub-flow" precedence="default">{keyframes}</style>
      <div className="flex h-68 items-stretch">
        {column(left, "left")}
        {wires(left, "left")}
        <div className="relative z-10 self-center" aria-labelledby={title ? id : undefined} role={title ? "group" : undefined}>
          {[0, 1].map((ring) => (
            <span key={ring} aria-hidden className="absolute inset-0 rounded-[22px] opacity-0 motion-safe:animate-[swank-hub-ring_ease-out_infinite]" style={{ background: `color-mix(in oklab, ${color} 28%, transparent)`, animationDuration: `${loop / 2}s`, animationDelay: `${loop * 0.3 + ring * 0.35}s` }} />
          ))}
          <div
            className="relative flex size-20 items-center justify-center rounded-[22px] text-white [&>svg]:size-9"
            style={{
              background: `radial-gradient(120% 90% at 50% 0%, color-mix(in oklab, ${color} 62%, white), ${color} 55%, color-mix(in oklab, ${color} 82%, black))`,
              boxShadow: `inset 0 1px 0 rgb(255 255 255 / 0.5), inset 0 -2px 4px rgb(0 0 0 / 0.18), 0 0 0 5px var(--card), 0 0 0 6px var(--border), 0 16px 28px -8px color-mix(in oklab, ${color} 60%, transparent)`,
            }}
          >
            {center}
          </div>
          {title && <p id={id} className="absolute top-full left-1/2 mt-3.5 -translate-x-1/2 text-sm font-semibold tracking-tight whitespace-nowrap">{title}</p>}
        </div>
        {wires(right, "right")}
        {column(right, "right")}
      </div>
    </div>
  )
}
