"use client"

import * as React from "react"
import { Check, Lightbulb } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type Recommendation = { id: string; title: string; reason: string; /** 0 to 100 */ confidence: number }

export function SmartRecommendation({
  label,
  options,
  onAccept,
  onUndo,
  className,
}: {
  label: string
  /** Best first. */ options: Recommendation[]
  onAccept: (option: Recommendation) => void
  onUndo?: () => void
  className?: string
}) {
  const [at, setAt] = React.useState(0)
  const [accepted, setAccepted] = React.useState(false)
  const option = options[at]
  const level = option.confidence >= 80 ? 3 : option.confidence >= 55 ? 2 : 1
  return (
    <section className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Lightbulb aria-hidden className="size-3.5" />
        {label}
        <span className="ml-auto flex items-center gap-1.5 text-xs">
          {["", "Low", "Medium", "High"][level]} confidence
          <span aria-hidden className="flex items-end gap-0.5">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={cn("w-1 rounded-full", n <= level ? "bg-emerald-600 dark:bg-emerald-400" : "bg-foreground/15")}
                style={{ height: 3 + n * 3 }}
              />
            ))}
          </span>
        </span>
      </div>
      <h3 className="mt-3 text-[15px] font-semibold tracking-[-0.01em]">{option.title}</h3>
      <p className="mt-1 text-pretty text-muted-foreground">{option.reason}</p>
      {accepted ? (
        <div role="status" className="mt-4 flex h-8 items-center gap-2 font-medium text-emerald-700 dark:text-emerald-400">
          <Check aria-hidden className="size-4" />
          Applied
          <SwankButton
            variant="ghost"
            size="sm"
            className="ml-auto"
            onClick={() => {
              setAccepted(false)
              onUndo?.()
            }}
          >
            Undo
          </SwankButton>
        </div>
      ) : (
        <div className="mt-4 flex items-center gap-2">
          <SwankButton
            variant="primary"
            onClick={() => {
              setAccepted(true)
              onAccept(option)
            }}
          >
            Apply
          </SwankButton>
          {options.length > 1 && (
            <>
              <SwankButton onClick={() => setAt((at + 1) % options.length)}>Show another</SwankButton>
              <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                {at + 1} of {options.length}
              </span>
            </>
          )}
        </div>
      )}
    </section>
  )
}
