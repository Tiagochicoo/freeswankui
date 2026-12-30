import * as React from "react"

import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export type CycleStage = { id: string; label: string; icon: React.ReactNode }

export function DecisionCycle({
  stages,
  at,
  rounds,
  className,
}: {
  stages: CycleStage[]
  /** Position of the current stage. */ at: number
  /** One result per finished round. */ rounds: string[]
  className?: string
}) {
  const [size, r] = [220, 84]
  const angle = (i: number) => (i / stages.length) * Math.PI * 2 - Math.PI / 2
  const length = 2 * Math.PI * r
  return (
    <Card className={className}>
      <div className="relative mx-auto" style={{ width: size, height: size }}>
        <svg aria-hidden viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="2" className="stroke-border" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={length}
            strokeDashoffset={length * (1 - at / stages.length)}
            className="stroke-brand-600 transition-[stroke-dashoffset] duration-600 ease-in-out motion-reduce:transition-none dark:stroke-brand-500"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs text-muted-foreground">Round</span>
          <span className="text-3xl font-semibold tracking-[-0.03em] tabular-nums">{rounds.length + 1}</span>
          <span key={at} className="mt-0.5 font-medium transition-opacity duration-300 starting:opacity-0">
            {stages[at].label}
          </span>
        </div>
        {stages.map((stage, i) => (
          <span
            key={stage.id}
            role="img"
            aria-label={stage.label}
            aria-current={i === at ? "step" : undefined}
            className={cn(
              "absolute flex size-11 -translate-1/2 items-center justify-center rounded-full bg-card ring-1 transition-[background-color,color,scale] duration-300 [&_svg]:size-4.5",
              i === at
                ? "scale-110 bg-brand-600 text-white ring-brand-600 dark:bg-brand-500 dark:ring-brand-500"
                : i < at
                  ? "text-brand-600 ring-brand-500/50 dark:text-brand-400"
                  : "text-muted-foreground ring-border"
            )}
            style={{ left: size / 2 + r * Math.cos(angle(i)), top: size / 2 + r * Math.sin(angle(i)) }}
          >
            {stage.icon}
          </span>
        ))}
      </div>
      <ol className="mt-5 h-24 space-y-2 overflow-hidden border-t border-border/70 pt-3">
        {rounds.slice(-3).map((text, i) => (
          <li key={`${text}${rounds.length - i}`} className="flex gap-2.5 text-muted-foreground last:text-foreground">
            <span className="w-4 text-right tabular-nums">{Math.max(0, rounds.length - 3) + i + 1}</span>
            <span className="truncate">{text}</span>
          </li>
        ))}
      </ol>
    </Card>
  )
}
