"use client"

import * as React from "react"

import { Check, X } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { BranchGraph, type BranchRow } from "@/components/swank/branch-graph"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"

export type ActivityEntry = BranchRow & {
  agent: string
  text: React.ReactNode
  time: string
  /** An open question for the person. */ question?: { yes: string; no: string }
}

export function AgentActivityLog({
  entries,
  onAnswer,
  className,
}: {
  entries: ActivityEntry[]
  onAnswer?: (id: string, yes: boolean) => void
  className?: string
}) {
  const [answers, setAnswers] = React.useState<Record<string, boolean>>({})
  const answer = (id: string, yes: boolean) => {
    setAnswers({ ...answers, [id]: yes })
    onAnswer?.(id, yes)
  }
  return (
    <Card className={className} title="Activity" action={<span className="text-xs text-muted-foreground tabular-nums">{entries.length} events</span>}>
      <BranchGraph
        label="Activity"
        rowHeight={46}
        rows={entries.map((entry) => (entry.question && !(entry.id in answers) ? { ...entry, tone: "amber", live: true } : entry))}
        renderRow={(entry) => (
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <AgentMark name={entry.agent} />
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 leading-4.5">
                <span className="font-medium">{entry.agent}</span> <span className="text-muted-foreground">{entry.text}</span>
              </p>
            </div>
            {entry.question &&
              (entry.id in answers ? (
                <Badge tone={answers[entry.id] ? "green" : "gray"}>{answers[entry.id] ? entry.question.yes : entry.question.no}</Badge>
              ) : (
                <span className="flex gap-1.5">
                  <SwankButton size="sm" aria-label={entry.question.no} className="max-sm:size-8 max-sm:px-0" onClick={() => answer(entry.id, false)}>
                    <X aria-hidden className="sm:hidden" />
                    <span className="max-sm:hidden">{entry.question.no}</span>
                  </SwankButton>
                  <SwankButton size="sm" variant="primary" aria-label={entry.question.yes} className="max-sm:size-8 max-sm:px-0" onClick={() => answer(entry.id, true)}>
                    <Check aria-hidden className="sm:hidden" />
                    <span className="max-sm:hidden">{entry.question.yes}</span>
                  </SwankButton>
                </span>
              ))}
            <time className="shrink-0 text-xs text-muted-foreground tabular-nums">{entry.time}</time>
          </div>
        )}
      />
    </Card>
  )
}
