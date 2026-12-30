import { cn } from "@/lib/utils"

export type TickPhase = { label: string; length: number; tone: keyof typeof fills }

const fills = { soft: "bg-blue-500/35", solid: "bg-blue-600 dark:bg-blue-500", quiet: "bg-foreground/25", late: "bg-red-600 dark:bg-red-500" }

export type TickTimelineProps = {
  /** Describes the bar for screen readers. */
  label: string
  /** Phases in order. What is left over stays empty. */
  phases: TickPhase[]
  /** Length of the whole bar, in the same unit as the phases. */
  total: number
  /** Draws a mark at this point. */
  marker?: number
  ticks?: number
  className?: string
}

export function TickTimeline({ label, phases, total, marker, ticks = 56, className }: TickTimelineProps) {
  const toneAt = (at: number) => {
    let passed = 0
    for (const phase of phases) {
      passed += phase.length
      if (at < passed) return fills[phase.tone]
    }
    return "bg-foreground/8"
  }
  return (
    <div
      role="img"
      aria-label={`${label}: ${phases.map((phase) => `${phase.label} ${phase.length}`).join(", ")}`}
      className={cn("relative flex h-4 w-full gap-[2px]", className)}
    >
      {Array.from({ length: ticks }, (_, i) => (
        <span
          key={i}
          className={cn("flex-1 rounded-[1px] transition-colors duration-300 motion-reduce:transition-none", toneAt(((i + 0.5) / ticks) * total))}
        />
      ))}
      {marker !== undefined && (
        <span
          className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-foreground ring-2 ring-card transition-[left] duration-300 motion-reduce:transition-none"
          style={{ left: `${Math.min(100, (marker / total) * 100)}%` }}
        />
      )}
    </div>
  )
}
