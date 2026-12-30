"use client"

import * as React from "react"
import { Check, RotateCw, Wrench, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { CodeBlock } from "@/components/swank/code-block"
import { Disclosure } from "@/components/swank/collapse"
import { ElapsedTime } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type ToolCall = {
  id: string
  tool: string
  summary: string
  state: "running" | "done" | "failed"
  /** Seconds it took, or seconds so far. */ seconds: number
  input?: string
  output?: string
  icon?: React.ReactNode
}

export function FunctionCall({
  call,
  onRetry,
  defaultOpen = false,
  className,
}: {
  call: ToolCall
  onRetry?: () => void
  defaultOpen?: boolean
  className?: string
}) {
  return (
    <div className={cn("rounded-xl bg-card px-3 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <Disclosure
        defaultOpen={defaultOpen}
        title={
          <span className="flex items-center gap-2 py-0.5 [&_svg]:size-3.5 [&_svg]:shrink-0">
            <span className="text-muted-foreground">{call.icon ?? <Wrench />}</span>
            <code className="shrink-0 text-xs font-medium">{call.tool}</code>
            <span className="truncate text-muted-foreground">
              {call.state === "running" ? <ShimmerText className="block truncate">{call.summary}</ShimmerText> : call.summary}
            </span>
          </span>
        }
        aside={
          <span className="flex items-center gap-2 [&_svg]:size-3.5">
            {call.state === "running" ? <ElapsedTime from={call.seconds} /> : `${call.seconds}s`}
            {call.state === "running" ? (
              <Spinner label="Running" className="text-brand-600 dark:text-brand-400" />
            ) : call.state === "done" ? (
              <Check aria-label="Done" className="text-emerald-600 dark:text-emerald-400" />
            ) : (
              <X aria-label="Failed" className="text-red-600 dark:text-red-400" />
            )}
          </span>
        }
      >
        <div className="space-y-2 px-0.5 pt-1 pb-3">
          {call.input && <CodeBlock title="Sent" lineNumbers={false} code={call.input} />}
          {call.output && <CodeBlock title={call.state === "failed" ? "Error" : "Got back"} lineNumbers={false} code={call.output} />}
          {call.state === "failed" && onRetry && (
            <SwankButton size="sm" onClick={onRetry}>
              <RotateCw />
              Try again
            </SwankButton>
          )}
        </div>
      </Disclosure>
    </div>
  )
}

/** Folds several calls under one line that sums them up. */
export function ToolCallGroup({
  calls,
  onRetry,
  defaultOpen = true,
  className,
}: {
  calls: ToolCall[]
  onRetry?: (id: string) => void
  defaultOpen?: boolean
  className?: string
}) {
  const failed = calls.filter((call) => call.state === "failed").length
  const running = calls.some((call) => call.state === "running")
  const total = calls.reduce((sum, call) => sum + call.seconds, 0)
  return (
    <Disclosure
      className={className}
      defaultOpen={defaultOpen}
      title={
        <span className="text-muted-foreground">
          {running ? <ShimmerText>Using {calls.length} tools</ShimmerText> : `Used ${calls.length} tools`}
          {failed > 0 && `, ${failed} failed`}
        </span>
      }
      aside={running ? <ElapsedTime from={total} /> : `${Number(total.toFixed(1))}s`}
    >
      <ul className="space-y-2 p-0.5 pt-1.5">
        {calls.map((call) => (
          <li key={call.id}>
            <FunctionCall call={call} onRetry={onRetry && (() => onRetry(call.id))} />
          </li>
        ))}
      </ul>
    </Disclosure>
  )
}
