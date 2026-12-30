"use client"

import * as React from "react"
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
  const reach = 120
  const angle = (value - 1) * reach
  const free = value === stops.length - 1
  const turn = (event: React.PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - box.left - box.width / 2
    const y = event.clientY - box.top - 88
    if (Math.hypot(x, y) < 10) return
    const to = (Math.atan2(x, -y) * 180) / Math.PI
    const next = Math.max(0, Math.min(2, Math.round(to / reach) + 1))
    // Straight down is between both ends, so it stays where it is.
    if (Math.abs(to) < 165 && next !== value) onValueChange(next)
  }
  const alone = (action: DialAction) => !action.locked && value >= action.from
  const row = 28
  const sorted = [...actions.filter(alone), ...actions.filter((action) => !alone(action))]
  const split = actions.filter(alone).length
  return (
    <Card className={className}>
      <div role="radiogroup" aria-label="Freedom" className="flex flex-col items-center">
        <div
          aria-hidden
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            turn(event)
          }}
          onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && turn(event)}
          className="relative h-40 w-56 cursor-grab touch-none select-none active:cursor-grabbing"
        >
          <svg viewBox="0 0 224 160" className="absolute inset-0">
            {Array.from({ length: 25 }, (_, i) => {
              const at = -reach + (i * reach * 2) / 24
              const big = i % 12 === 0
              return (
                <path
                  key={i}
                  d={`M112 ${big ? 8 : 12}V20`}
                  strokeWidth={big ? 3 : 2}
                  strokeLinecap="round"
                  transform={`rotate(${at} 112 88)`}
                  className={cn("transition-[stroke] duration-300", at <= angle + 0.1 ? (free ? "stroke-amber-500" : "stroke-blue-600 dark:stroke-blue-500") : "stroke-foreground/18")}
                  style={{ transitionDelay: `${Math.abs(i - 12) * 8}ms` }}
                />
              )
            })}
          </svg>
          {/* The rim, the knob with light from above, and the mark that turns. */}
          <span className="absolute top-[34px] left-[58px] size-[108px] rounded-full bg-linear-to-b from-neutral-300 to-neutral-100 shadow-[0_1px_0_rgb(255_255_255/0.8)] dark:from-black dark:to-neutral-800 dark:shadow-[0_1px_0_rgb(255_255_255/0.08)]" />
          <span className="absolute top-[38px] left-[62px] size-[100px] rounded-full bg-linear-to-b from-white to-neutral-200 shadow-[0_1px_2px_rgb(0_0_0/0.25),0_12px_20px_-6px_rgb(0_0_0/0.30),inset_0_1px_0_#fff,inset_0_-2px_4px_rgb(0_0_0/0.08)] dark:from-neutral-600 dark:to-neutral-800 dark:shadow-[0_1px_2px_rgb(0_0_0/0.6),0_14px_24px_-6px_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.22)]" />
          <span
            style={{ rotate: `${angle}deg` }}
            className="absolute top-[46px] left-[70px] size-[84px] rounded-full bg-linear-to-b from-neutral-200 to-white transition-[rotate] duration-500 ease-[cubic-bezier(.3,1.5,.5,1)] motion-reduce:transition-none dark:from-neutral-800 dark:to-neutral-700"
          >
            <span className={cn("absolute top-2 left-1/2 h-5 w-1.5 -translate-x-1/2 rounded-full transition-colors duration-300", free ? "bg-amber-500" : "bg-blue-600 dark:bg-blue-500")} />
          </span>
        </div>
        <div className="flex gap-0.5 rounded-lg bg-muted/70 p-0.5">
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
              className="h-7 rounded-[7px] px-3 text-muted-foreground transition-[color,background-color] outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-checked:bg-card aria-checked:font-medium aria-checked:text-foreground aria-checked:shadow-xs aria-checked:ring-1 aria-checked:ring-border"
            >
              {stop}
            </button>
          ))}
        </div>
      </div>
      <div className="relative mt-5" style={{ height: actions.length * row + 54 }}>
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
