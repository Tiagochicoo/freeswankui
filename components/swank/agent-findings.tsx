"use client"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge, tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export type Finding = { id: string; agent: string; text: string; level: "Serious" | "Minor" | "Note" }
const levelTone = { Serious: "red", Minor: "amber", Note: "blue" } as const

export function AgentFindings({
  title,
  agents,
  findings,
  onOpen,
  className,
}: {
  title: string
  agents: { name: string; checks: string; /** 0 to 1 */ progress: number }[]
  findings: Finding[]
  onOpen?: (id: string) => void
  className?: string
}) {
  return (
    <Card
      className={className}
      title={title}
      action={
        <span className="text-xs text-muted-foreground tabular-nums">
          {findings.length} {findings.length === 1 ? "finding" : "findings"}
        </span>
      }
    >
      <ul className="space-y-2.5">
        {agents.map((agent) => (
          <li key={agent.name} className="flex items-center gap-2.5">
            <AgentMark name={agent.name} working={agent.progress < 1} />
            <span className="min-w-0 flex-1">
              <span className="flex justify-between">
                <span className="truncate">{agent.checks}</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {agent.progress >= 1 ? "Done" : `${Math.round(agent.progress * 100)}%`}
                </span>
              </span>
              <span className="mt-1 block h-1 overflow-hidden rounded-full bg-foreground/8">
                <span
                  className={cn("block h-full rounded-full transition-[width] duration-500", tones[agent.progress >= 1 ? "green" : "blue"].solid)}
                  style={{ width: `${Math.min(1, agent.progress) * 100}%` }}
                />
              </span>
            </span>
          </li>
        ))}
      </ul>
      <ul aria-live="polite" className="mt-4 h-36 space-y-1.5 overflow-hidden border-t border-border/70 pt-3">
        {findings
          .slice(-4)
          .toReversed()
          .map((finding) => (
            <li key={finding.id} className="transition-[opacity,translate] duration-400 starting:-translate-y-3 starting:opacity-0">
              <button
                type="button"
                onClick={() => onOpen?.(finding.id)}
                className="flex w-full items-center gap-2 rounded-lg px-1 py-1 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Badge tone={levelTone[finding.level]}>{finding.level}</Badge>
                <span className="truncate">{finding.text}</span>
              </button>
            </li>
          ))}
        {findings.length === 0 && <li className="flex h-full items-center justify-center pb-3 text-muted-foreground">Nothing found so far</li>}
      </ul>
    </Card>
  )
}
