"use client"

import * as React from "react"
import { Check, ShieldCheck } from "lucide-react"

import { Badge, type Tone } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type Threat = { id: string; title: string; /** 1 to 5 */ chance: number; /** 1 to 5 */ damage: number; how: string; defense: string }

export function RiskGrid({
  threats,
  handled,
  onHandledChange,
  className,
}: {
  threats: Threat[]
  handled: string[]
  onHandledChange: (ids: string[]) => void
  className?: string
}) {
  const [picked, setPicked] = React.useState(threats[0]?.id)
  const threat = threats.find((item) => item.id === picked) ?? threats[0]
  const heat = (chance: number, damage: number): Tone => (chance * damage >= 15 ? "red" : chance * damage >= 8 ? "amber" : "green")
  const words = { red: "Serious", amber: "Watch", green: "Low", gray: "", blue: "", violet: "" }
  const on = handled.includes(threat.id)
  return (
    <div className={cn("grid w-full gap-5 rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70 sm:grid-cols-[280px_1fr]", className)}>
      <div className="grid grid-cols-[16px_1fr] grid-rows-[1fr_16px] gap-1.5">
        <span className="flex items-center justify-center text-xs text-muted-foreground">
          <span className="-rotate-90 whitespace-nowrap">Damage</span>
        </span>
        <div className="grid grid-cols-5 gap-1">
          {[5, 4, 3, 2, 1].flatMap((damage) =>
            [1, 2, 3, 4, 5].map((chance) => (
              <div
                key={`${chance}${damage}`}
                className={cn(
                  "flex aspect-square flex-wrap items-center justify-center gap-0.5 rounded-lg p-1",
                  { red: "bg-red-500/18", amber: "bg-amber-500/18", green: "bg-emerald-500/14" }[heat(chance, damage) as "red" | "amber" | "green"]
                )}
              >
                {threats
                  .filter((item) => item.chance === chance && item.damage === damage)
                  .map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={item.title}
                      aria-pressed={threat.id === item.id}
                      onClick={() => setPicked(item.id)}
                      className={cn(
                        "flex size-6 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background tabular-nums transition-[opacity,scale] outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:scale-110 aria-pressed:ring-2 aria-pressed:ring-foreground/40 aria-pressed:ring-offset-2 aria-pressed:ring-offset-card",
                        handled.includes(item.id) && "bg-emerald-600 text-white"
                      )}
                    >
                      {handled.includes(item.id) ? <Check aria-hidden className="size-3.5" /> : threats.indexOf(item) + 1}
                    </button>
                  ))}
              </div>
            ))
          )}
        </div>
        <span />
        <span className="text-center text-xs text-muted-foreground">Likelihood</span>
      </div>
      <div className="flex min-w-0 flex-col">
        <div key={threat.id} className="flex-1 transition-opacity duration-300 starting:opacity-0">
          <Badge tone={heat(threat.chance, threat.damage)}>{words[heat(threat.chance, threat.damage)]}</Badge>
          <h3 className="mt-2 text-sm font-semibold">{threat.title}</h3>
          <p className="mt-1 leading-5 text-muted-foreground">{threat.how}</p>
          <p className="mt-4 flex gap-2.5 rounded-xl bg-muted/60 p-3 leading-5">
            <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            {threat.defense}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-muted-foreground tabular-nums">
            {handled.length} of {threats.length} handled
          </span>
          <SwankButton
            variant={on ? undefined : "primary"}
            onClick={() => onHandledChange(on ? handled.filter((id) => id !== threat.id) : [...handled, threat.id])}
          >
            {on ? "Reopen" : "Mark as handled"}
          </SwankButton>
        </div>
      </div>
    </div>
  )
}
