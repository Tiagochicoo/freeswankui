import { ArrowDown, Check, X } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type HandoffStop = { agent: string; did: string; /** Facts it passed on. */ passed?: string[]; lost?: string[] }

export function AgentHandoff({ stops, className }: { stops: HandoffStop[]; className?: string }) {
  return (
    <ol className={cn("w-full text-[13px]", className)}>
      {stops.map((stop, i) => (
        <li key={stop.agent}>
          <div className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-xs ring-1 ring-border/70">
            <AgentMark tile name={stop.agent} />
            <div className="min-w-0">
              <p className="font-medium">{stop.agent}</p>
              <p className="truncate text-muted-foreground">{stop.did}</p>
            </div>
          </div>
          {i < stops.length - 1 && (
            <div className="relative ml-6.5 border-l border-dashed border-foreground/25 py-3 pl-6">
              <ArrowDown aria-hidden className="absolute -bottom-1 -left-[6.5px] size-3 text-muted-foreground" />
              <ul className="flex flex-wrap gap-1.5">
                {stop.passed?.map((fact) => (
                  <li key={fact}>
                    <Badge tone="green">
                      <Check />
                      {fact}
                    </Badge>
                  </li>
                ))}
                {stop.lost?.map((fact) => (
                  <li key={fact}>
                    <Badge tone="red" className="line-through decoration-current/50">
                      <X />
                      {fact}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}
