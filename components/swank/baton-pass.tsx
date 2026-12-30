import { Check, Circle, FileText } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Card } from "@/components/swank/card"
import { Badge } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type BatonRunner = { agent: string; job: string; /** What it adds. */ adds: string }

export function BatonPass({
  task,
  runners,
  at,
  className,
}: {
  task: string
  runners: BatonRunner[]
  /** Position of the active agent. Equal to the length when all are done. */ at: number
  className?: string
}) {
  const step = 100 / runners.length
  const now = Math.min(at, runners.length - 1)
  const finished = at >= runners.length
  return (
    <Card
      className={className}
      title={task}
      action={
        <Badge appearance="outline" tone={finished ? "green" : "blue"} dot={!finished ? "live" : true}>
          {finished ? "Finished" : `Leg ${at + 1} of ${runners.length}`}
        </Badge>
      }
    >
      <div className="relative pt-9">
        <span
          aria-hidden
          className="absolute top-0 flex -translate-x-1/2 flex-col items-center transition-[left] duration-700 ease-[cubic-bezier(.5,0,.2,1)] motion-reduce:transition-none"
          style={{ left: `${(now + 0.5) * step}%` }}
        >
          <span
            className={cn(
              "flex size-7 items-center justify-center rounded-lg text-white shadow-md transition-colors",
              finished ? "bg-emerald-600" : "bg-brand-600 dark:bg-brand-500"
            )}
          >
            {finished ? <Check className="size-4" /> : <FileText className="size-4" />}
          </span>
        </span>
        <ol className="flex">
          {runners.map((runner, i) => (
            <li key={runner.agent} className="relative flex flex-1 flex-col items-center text-center" aria-current={i === at ? "step" : undefined}>
              {i < runners.length - 1 && (
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-3.5 right-[calc(-50%+22px)] left-[calc(50%+22px)] h-0.5 rounded-full transition-colors duration-500",
                    i < at ? "bg-brand-600 dark:bg-brand-500" : "bg-border"
                  )}
                />
              )}
              <AgentMark tile name={runner.agent} working={i === at} className={cn("transition-opacity", i > at && "opacity-60")} />
              <span className={cn("mt-2 font-medium", i > at && "text-muted-foreground")}>{runner.agent}</span>
              <span className="text-xs text-muted-foreground">{runner.job}</span>
            </li>
          ))}
        </ol>
      </div>
      <ul className="mt-5 space-y-2 border-t border-border/70 pt-4">
        {runners.map((runner, i) => (
          <li key={runner.agent} className={cn("flex items-center gap-2 transition-opacity duration-500", i >= at && "text-muted-foreground")}>
            {i < at ? (
              <Check aria-label="Added" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Circle aria-label="Not yet" className="size-3.5 text-muted-foreground" />
            )}
            {runner.adds}
          </li>
        ))}
      </ul>
    </Card>
  )
}
