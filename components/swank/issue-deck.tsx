"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, GitPullRequest, Users } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type DeckIssue = {
  id: string
  title: string
  kind: "Bug" | "Idea" | "Question"
  priority: "High" | "Medium" | "Low"
  users: number
  agent?: string
  link?: string
}
const issueTone = { Bug: "red", Idea: "violet", Question: "blue" } as const

export function IssueDeck({ issues, onAssign, className }: { issues: DeckIssue[]; onAssign?: (id: string) => void; className?: string }) {
  const [at, setAt] = React.useState(0)
  const [taken, setTaken] = React.useState<string[]>([])
  const step = (by: number) => setAt((at + by + issues.length) % issues.length)
  return (
    <section aria-label="Issues" className={cn("w-full text-[13px]", className)}>
      <div className="relative h-44">
        {issues.map((issue, i) => {
          const depth = (i - at + issues.length) % issues.length
          return (
            <article
              key={issue.id}
              inert={depth !== 0}
              className="absolute inset-x-0 top-0 flex h-40 flex-col rounded-2xl bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_10px_24px_-12px_rgb(0_0_0/0.16)] ring-1 ring-border transition-[translate,scale,opacity] duration-350 ease-out motion-reduce:transition-none"
              style={{
                zIndex: issues.length - depth,
                translate: `0 ${Math.min(depth, 3) * 9}px`,
                scale: `${1 - Math.min(depth, 3) * 0.045}`,
                opacity: depth < 3 ? 1 : 0,
              }}
            >
              <div className="flex items-center gap-2">
                <Badge tone={issueTone[issue.kind]}>{issue.kind}</Badge>
                <span className="text-xs text-muted-foreground">{issue.priority} priority</span>
                {issue.link && (
                  <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
                    <GitPullRequest aria-hidden className="size-3" />
                    {issue.link}
                  </span>
                )}
              </div>
              <h3 className="mt-2.5 line-clamp-2 flex-1 text-[15px] leading-5.5 font-semibold tracking-[-0.01em] text-balance">{issue.title}</h3>
              <div className="flex items-center gap-3 text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Users aria-hidden className="size-3.5" />
                  {issue.users} people
                </span>
                <span className="ml-auto">
                  {issue.agent || taken.includes(issue.id) ? (
                    <span className="flex items-center gap-1.5 text-foreground">
                      <AgentMark name={issue.agent ?? "Finch"} working />
                      {issue.agent ?? "Finch"} is on it
                    </span>
                  ) : (
                    <SwankButton
                      size="sm"
                      onClick={() => {
                        setTaken([...taken, issue.id])
                        onAssign?.(issue.id)
                      }}
                    >
                      Give to an agent
                    </SwankButton>
                  )}
                </span>
              </div>
            </article>
          )
        })}
      </div>
      <div className="mt-3 flex items-center justify-center gap-2 text-muted-foreground">
        <IconButton small label="Previous issue" onClick={() => step(-1)}>
          <ChevronLeft />
        </IconButton>
        <span className="tabular-nums">
          {at + 1} of {issues.length}
        </span>
        <IconButton small label="Next issue" onClick={() => step(1)}>
          <ChevronRight />
        </IconButton>
      </div>
    </section>
  )
}
