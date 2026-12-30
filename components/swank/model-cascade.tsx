import { ArrowDown } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export type CascadeLevel = { name: string; /** Requests that stopped here. */ handled: number; /** Dollars per request. */ cost: number; tone?: Tone }

export function ModelCascade({ levels, className }: { levels: CascadeLevel[]; className?: string }) {
  const total = levels.reduce((sum, level) => sum + level.handled, 0)
  const each = Math.max(1, Math.ceil(total / 160))
  const order: Tone[] = ["green", "blue", "amber"]
  const modelLevels = levels.filter((level) => level.cost < 1)
  const top = modelLevels.at(-1)?.cost ?? 0
  const spent = levels.reduce((sum, level) => sum + level.handled * level.cost, 0)
  const saved = modelLevels.reduce((sum, level) => sum + level.handled * (top - level.cost), 0)
  return (
    <Card
      className={className}
      title={<span className="tabular-nums">${saved.toFixed(2)} saved</span>}
      description={`${total.toLocaleString("en-US")} requests cost $${spent.toFixed(2)}`}
      footer={each > 1 && `One square is ${each} requests`}
    >
      <ol className="space-y-4">
        {levels.map((level, i) => (
          <li key={level.name}>
            <p className="mb-1.5 flex justify-between">
              <span className="font-medium">{level.name}</span>
              <span className="text-muted-foreground tabular-nums">{Math.round((level.handled / total) * 100)}% stop here</span>
            </p>
            <div aria-hidden className="flex flex-wrap gap-[3px]">
              {Array.from({ length: Math.max(1, Math.round(level.handled / each)) }, (_, n) => (
                <span key={n} className={cn("size-2.5 rounded-[3px]", tones[level.tone ?? order[i % 3]].solid)} />
              ))}
            </div>
            {i < levels.length - 1 && (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                <ArrowDown aria-hidden className="size-3" />
                {levels.slice(i + 1).reduce((sum, next) => sum + next.handled, 0)} passed on
              </p>
            )}
          </li>
        ))}
      </ol>
    </Card>
  )
}
