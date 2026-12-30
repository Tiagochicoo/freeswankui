import { type Tone, tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export type InferencePhase = { label: string; /** Milliseconds. */ ms: number }

export function GenerationPhases({
  phases,
  tokens,
  /** Position of the phase where words start. */ firstWord,
  className,
}: {
  phases: InferencePhase[]
  tokens: number
  firstWord: number
  className?: string
}) {
  const total = phases.reduce((sum, phase) => sum + phase.ms, 0)
  const before = (i: number) => phases.slice(0, i).reduce((sum, phase) => sum + phase.ms, 0)
  const order: Tone[] = ["gray", "violet", "blue", "green"]
  return (
    <Card className={className} title="Request" description={`${tokens} tokens in ${(total / 1000).toFixed(2)}s`}>
      <ul className="space-y-1.5">
        {phases.map((phase, i) => (
          <li key={phase.label} className="grid grid-cols-[6rem_1fr_3.5rem] items-center gap-3">
            <span className="truncate">{phase.label}</span>
            <span className="relative h-5">
              <span
                aria-hidden
                className="absolute inset-y-0 border-l border-dashed border-foreground/30"
                style={{ left: `${(before(firstWord) / total) * 100}%` }}
              />
              <span
                className={cn("absolute inset-y-0.5 min-w-1 rounded-[min(4px,var(--radius,4px))]", tones[order[i % 4]].solid)}
                style={{ left: `${(before(i) / total) * 100}%`, width: `${(phase.ms / total) * 100}%` }}
              />
            </span>
            <span className="text-right text-xs text-muted-foreground tabular-nums">{phase.ms} ms</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-border/70 pt-3">
        {[
          ["First word after", `${before(firstWord)} ms`],
          ["Words per second", `${Math.round((tokens / (total - before(firstWord))) * 1000)} tokens`],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-base font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
