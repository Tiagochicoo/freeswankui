"use client"

import { Check, Clock, Coins, Hand } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { clock, ElapsedTime } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"

export type MonitorStep = { label: string; tool?: string; seconds: number }
export type LiveStatusProps = {
  agent: string
  task: string
  done: MonitorStep[]
  current?: string
  cost: number
  /** A command waiting for the person. */ command?: string
  onAllow?: () => void
  onDeny?: () => void
  className?: string
}

export function LiveStatus({ agent, task, done, current, cost, command, onAllow, onDeny, className }: LiveStatusProps) {
  return (
    <Card
      className={className}
      title={
        <span className="flex items-center gap-2.5">
          <AgentMark tile name={agent} working={Boolean(current && !command)} />
          <span className="min-w-0">
            <span className="block">{agent}</span>
            <span className="block text-xs font-normal text-muted-foreground">{task}</span>
          </span>
        </span>
      }
      action={
        command ? (
          <Badge appearance="outline" tone="amber" dot="live">
            Needs you
          </Badge>
        ) : current ? (
          <Badge appearance="outline" tone="blue" dot="live">
            Working
          </Badge>
        ) : (
          <Badge appearance="outline" tone="green">
            Done
          </Badge>
        )
      }
      footer={
        <>
          <Coins className="size-3.5" />
          <span className="tabular-nums">${cost.toFixed(2)} so far</span>
          <span className="ml-auto flex items-center gap-1.5">
            <Clock className="size-3.5" />
            <ElapsedTime running={Boolean(current && !command)} from={done.reduce((sum, step) => sum + step.seconds, 0)} />
          </span>
        </>
      }
    >
      <ol className="space-y-2">
        {done.map((step) => (
          <li key={step.label} className="flex items-center gap-2 text-muted-foreground">
            <Check aria-hidden className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="min-w-0 flex-1 truncate">{step.label}</span>
            {step.tool && <Badge>{step.tool}</Badge>}
            <span className="w-8 text-right text-xs tabular-nums">{clock(step.seconds)}</span>
          </li>
        ))}
        {current && (
          <li className="flex items-center gap-2">
            {command ? (
              <Hand aria-hidden className="size-3.5 text-amber-700 dark:text-amber-400" />
            ) : (
              <Spinner className="size-3.5 text-brand-600 dark:text-brand-400" />
            )}
            {command ? current : <ShimmerText>{current}</ShimmerText>}
          </li>
        )}
      </ol>
      {command && (
        <div className="mt-3 rounded-xl bg-amber-500/10 p-3">
          <code className="block overflow-x-auto font-mono text-xs whitespace-nowrap">{command}</code>
          <div className="mt-3 flex justify-end gap-2">
            <SwankButton size="sm" onClick={onDeny}>
              Skip
            </SwankButton>
            <SwankButton size="sm" variant="primary" onClick={onAllow}>
              Run it
            </SwankButton>
          </div>
        </div>
      )}
    </Card>
  )
}
