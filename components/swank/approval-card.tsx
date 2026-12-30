"use client"

import * as React from "react"
import { CircleCheck, CircleX, Pause, Play } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { useSeconds } from "@/components/swank/elapsed-time"
import { cn } from "@/lib/utils"

export type ApprovalCardProps = {
  agent: string
  /** What it wants to do, such as "Refund order 4817". */ action: string
  reason?: string
  risk?: "Low" | "Medium" | "High"
  /** Goes ahead by itself after this many seconds. Leave out to wait. */ autoAfter?: number
  onDecide?: (approved: boolean) => void
  children?: React.ReactNode
  className?: string
}
const riskTone = { Low: "green", Medium: "amber", High: "red" } as const

export function ApprovalCard({ agent, action, reason, risk = "Medium", autoAfter, onDecide, children, className }: ApprovalCardProps) {
  const [answer, setAnswer] = React.useState<boolean>()
  const [held, setHeld] = React.useState(false)
  const passed = useSeconds(autoAfter !== undefined && answer === undefined && !held)
  const decide = (approved: boolean) => {
    setAnswer(approved)
    onDecide?.(approved)
  }
  const left = autoAfter === undefined ? undefined : Math.max(0, autoAfter - passed)
  React.useEffect(() => {
    if (left === 0 && answer === undefined) decide(true)
  }) // eslint-disable-line react-hooks/exhaustive-deps
  if (answer !== undefined)
    return (
      <div
        role="status"
        className={cn(
          "flex items-center gap-2.5 rounded-2xl bg-muted/50 px-4 py-3 text-[13px] transition-opacity duration-300 starting:opacity-0",
          className
        )}
      >
        {answer ? (
          <CircleCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
        ) : (
          <CircleX className="size-4 text-red-600 dark:text-red-400" />
        )}
        <span className="min-w-0 flex-1 truncate">{action}</span>
        <span className="text-muted-foreground">{answer ? "Approved" : "Declined"}</span>
      </div>
    )
  return (
    <section
      aria-label={`Approval: ${action}`}
      onKeyDown={(event) => {
        if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) decide(true)
        if (event.key === "Escape") decide(false)
      }}
      className={cn("overflow-hidden rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70", className)}
    >
      <div className="p-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <AgentMark name={agent} />
          {agent} wants to
          <Badge tone={riskTone[risk]} className="ml-auto">
            {risk} risk
          </Badge>
        </div>
        <h3 className="mt-2 text-sm font-semibold">{action}</h3>
        {reason && <p className="mt-1 leading-5 text-muted-foreground">{reason}</p>}
        {children && <div className="mt-3 rounded-xl bg-muted/60 p-3">{children}</div>}
      </div>
      <div className="relative flex flex-wrap items-center gap-2 border-t border-border/70 px-4 py-3">
        {left !== undefined && (
          <span
            aria-hidden
            className={cn("absolute -top-px left-0 h-0.5 transition-[width] duration-1000 ease-linear motion-reduce:transition-none", held ? "bg-foreground/25" : "bg-blue-600 dark:bg-blue-500")}
            style={{ width: `${(left / autoAfter!) * 100}%` }}
          />
        )}
        {left !== undefined && (
          <SwankButton variant="ghost" className="mr-auto -ml-2 px-2 text-xs tabular-nums" aria-pressed={held} onClick={() => setHeld(!held)}>
            {held ? <Play /> : <Pause />}
            {held ? "On hold" : `Goes ahead in ${left}s`}
          </SwankButton>
        )}
        <SwankButton className={cn(left === undefined && "ml-auto")} onClick={() => decide(false)}>
          Decline
        </SwankButton>
        <SwankButton variant="primary" onClick={() => decide(true)}>
          Approve
        </SwankButton>
      </div>
    </section>
  )
}
