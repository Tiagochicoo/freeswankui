"use client"

import { Hand, Lock, Zap } from "lucide-react"

import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export type DialAction = {
  id: string
  label: string
  /** Lowest stop at which it runs by itself, 0 to 2. */ from: number
  /** Always asks. */ locked?: boolean
}
const stops = ["Careful", "Balanced", "Free"]

export function AutonomyDial({
  actions,
  value,
  onValueChange,
  className,
}: {
  actions: DialAction[]
  /** 0, 1 or 2. */ value: number
  onValueChange: (value: number) => void
  className?: string
}) {
  const angle = -60 + value * 60
  const alone = (action: DialAction) => !action.locked && value >= action.from
  const row = 34
  const sorted = [...actions.filter(alone), ...actions.filter((action) => !alone(action))]
  const split = actions.filter(alone).length
  return (
    <Card className={className}>
      <div role="radiogroup" aria-label="Freedom" className="flex flex-col items-center">
        <div className="relative h-24 w-48">
          <svg aria-hidden viewBox="0 0 192 96" className="absolute inset-0">
            <path d="M28.500 57A78 78 0 0 1 163.500 57" fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-foreground/10" />
            {[-60, 0, 60].map((deg) => (
              <circle
                key={deg}
                cx={96 + 78 * Math.sin((deg * Math.PI) / 180)}
                cy={96 - 78 * Math.cos((deg * Math.PI) / 180)}
                r="3"
                className="fill-foreground/35"
              />
            ))}
            <g
              style={{ rotate: `${angle}deg`, transformOrigin: "96px 96px" }}
              className="transition-[rotate] duration-400 ease-[cubic-bezier(.3,1.4,.5,1)] motion-reduce:transition-none"
            >
              <rect x="94" y="30" width="4" height="58" rx="2" className={value === 2 ? "fill-amber-500" : "fill-blue-600 dark:fill-blue-500"} />
              <circle
                cx="96"
                cy="18"
                r="8"
                className={cn("stroke-card", value === 2 ? "fill-amber-500" : "fill-blue-600 dark:fill-blue-500")}
                strokeWidth="3"
              />
            </g>
          </svg>
        </div>
        <div className="mt-2 flex gap-1">
          {stops.map((stop, i) => (
            <button
              key={stop}
              type="button"
              role="radio"
              aria-checked={value === i}
              tabIndex={value === i ? 0 : -1}
              onClick={() => onValueChange(i)}
              onKeyDown={(event) => {
                const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
                if (by && stops[i + by]) {
                  onValueChange(i + by)
                  ;(event.currentTarget.parentElement!.children[i + by] as HTMLElement).focus()
                }
              }}
              className="h-7 rounded-lg px-3 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-checked:bg-muted aria-checked:font-medium aria-checked:text-foreground"
            >
              {stop}
            </button>
          ))}
        </div>
      </div>
      <div className="relative mt-4" style={{ height: actions.length * row + 56 }}>
        <h4 className="absolute top-0 text-xs font-medium text-muted-foreground">Runs by itself</h4>
        <h4 className="absolute text-xs font-medium text-muted-foreground transition-[top] duration-400" style={{ top: split * row + 32 }}>
          Asks you first
        </h4>
        {actions.map((action) => {
          const i = sorted.indexOf(action)
          return (
            <p
              key={action.id}
              className="absolute inset-x-0 flex h-7 items-center gap-2 transition-[top] duration-400 ease-out motion-reduce:transition-none"
              style={{ top: i * row + (alone(action) ? 22 : 54) }}
            >
              {action.locked ? (
                <Lock aria-label="Always asks" className="size-3.5 text-muted-foreground" />
              ) : alone(action) ? (
                <Zap aria-hidden className="size-3.5 text-blue-600 dark:text-blue-400" />
              ) : (
                <Hand aria-hidden className="size-3.5 text-amber-700 dark:text-amber-400" />
              )}
              {action.label}
            </p>
          )
        })}
      </div>
    </Card>
  )
}
