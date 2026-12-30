import * as React from "react"

import { cn } from "@/lib/utils"

const tones = {
  neutral: "text-foreground",
  blue: "text-brand-600 dark:text-brand-400",
  green: "text-emerald-600 dark:text-emerald-400",
  amber: "text-amber-500 dark:text-amber-400",
  red: "text-red-600 dark:text-red-400",
  violet: "text-violet-600 dark:text-violet-400",
}

export type RingTone = keyof typeof tones

export type ProgressRingProps = {
  label: string
  /** Leave it out while the end is unknown, and the ring spins. */
  value?: number
  max?: number
  tone?: RingTone
  /** Width and height in pixels. */
  size?: number
  /** Width of the line in pixels. */
  thickness?: number
  /** What to show in the middle. Rings of 40px and up show the percentage by default. */
  children?: React.ReactNode
  className?: string
}

function Arc({ share, size, thickness, inset = 0, tone }: { share: number; size: number; thickness: number; inset?: number; tone: RingTone }) {
  const circle = {
    cx: size / 2,
    cy: size / 2,
    r: Math.max(0, (size - thickness) / 2 - inset),
    fill: "none",
    stroke: "currentColor",
    strokeWidth: thickness,
    pathLength: 100,
  }
  return (
    <g className={tones[tone]}>
      <circle {...circle} className="opacity-12 dark:opacity-18" />
      <circle
        {...circle}
        strokeLinecap="round"
        strokeDasharray="100 100"
        strokeDashoffset={100 - share * 100}
        className={cn(
          "transition-[stroke-dashoffset,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:[stroke-dashoffset:100] motion-reduce:transition-none",
          share <= 0 && "opacity-0"
        )}
      />
    </g>
  )
}

export function ProgressRing({
  label,
  value,
  max = 100,
  tone = "neutral",
  size = 64,
  thickness = Math.max(2, Math.round(size / 12)),
  children,
  className,
}: ProgressRingProps) {
  const share = value === undefined ? undefined : Math.min(1, Math.max(0, max ? value / max : 0))
  const percent = share === undefined ? undefined : share < 1 ? Math.floor(share * 100) : 100
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={share === undefined ? undefined : Math.min(max, Math.max(0, value!))}
      aria-valuetext={percent === undefined ? undefined : `${percent}%`}
      className={cn("relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg
        aria-hidden
        viewBox={`0 0 ${size} ${size}`}
        className={cn(
          "absolute inset-0 size-full -rotate-90",
          share === undefined && "animate-spin [animation-duration:1.1s] motion-reduce:[animation-duration:4s]"
        )}
      >
        <Arc share={share ?? 0.28} size={size} thickness={thickness} tone={tone} />
      </svg>
      <span className="relative text-center">
        {children ??
          (percent !== undefined && size >= 40 && (
            <span className="font-semibold tracking-[-0.02em] tabular-nums" style={{ fontSize: Math.max(11, size / 4.4) }}>
              {percent}
              <span className="text-[0.6em] font-medium text-muted-foreground">%</span>
            </span>
          ))}
      </span>
    </div>
  )
}

export type RingGoal = { label: string; value: number; max: number; unit?: string; tone: RingTone }

export type GoalRingsProps = {
  label: string
  /** Outermost first. Three is the most that stays readable. */
  goals: RingGoal[]
  size?: number
  thickness?: number
  children?: React.ReactNode
  className?: string
}

/** Several goals as rings inside each other, with a legend that gives the numbers. */
export function GoalRings({ label, goals, size = 132, thickness = 11, children, className }: GoalRingsProps) {
  return (
    <figure aria-label={label} className={cn("flex flex-wrap items-center gap-x-6 gap-y-4 text-[13px]", className)}>
      <div aria-hidden className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 size-full -rotate-90">
          {goals.map((goal, i) => (
            <Arc
              key={goal.label}
              share={Math.min(1, goal.max ? goal.value / goal.max : 0)}
              size={size}
              thickness={thickness}
              inset={i * (thickness + 3)}
              tone={goal.tone}
            />
          ))}
        </svg>
        <span className="relative">{children}</span>
      </div>
      <ul className="space-y-2.5">
        {goals.map((goal) => (
          <li key={goal.label}>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <span aria-hidden className={cn("size-2 rounded-full bg-current", tones[goal.tone])} />
              {goal.label}
            </span>
            <span className="ml-4 font-medium tabular-nums">
              {goal.value.toLocaleString("en-US")}
              <span className="font-normal text-muted-foreground">
                {" "}
                / {goal.max.toLocaleString("en-US")} {goal.unit}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
