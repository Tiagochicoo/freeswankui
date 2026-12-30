"use client"

import * as React from "react"
import { Check, ListEnd, Pause, TriangleAlert, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type RunState = "running" | "stopped" | "failed" | "done"
export type AnswerControlsProps = {
  state: RunState
  onStop: () => void
  onResume: () => void
  onRetry: () => void
  /** `now` is true when the message should change the current run. */ onSend: (text: string, now: boolean) => void
  queued?: string[]
  onUnqueue?: (index: number) => void
  className?: string
}

export function AnswerControls({ state, onStop, onResume, onRetry, onSend, queued = [], onUnqueue, className }: AnswerControlsProps) {
  const [when, setWhen] = React.useState<"Now" | "Next">("Now")
  const running = state === "running"
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <div className="mx-3 rounded-t-2xl bg-muted/60 px-3 ring-1 ring-border/70">
        <div role="status" className="flex h-10 items-center gap-2">
          {running ? (
            <>
              <Spinner className="size-3.5 text-brand-600 dark:text-brand-400" />
              <ShimmerText>Working</ShimmerText>
            </>
          ) : state === "failed" ? (
            <>
              <TriangleAlert className="size-3.5 text-red-600 dark:text-red-400" />
              Something broke
            </>
          ) : state === "stopped" ? (
            <>
              <Pause className="size-3.5" />
              Stopped
            </>
          ) : (
            <>
              <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              Finished
            </>
          )}
          <span className="ml-auto flex gap-1">
            {running && (
              <SwankButton size="sm" onClick={onStop}>
                Stop
              </SwankButton>
            )}
            {state === "stopped" && (
              <SwankButton size="sm" onClick={onResume}>
                Resume
              </SwankButton>
            )}
            {(state === "failed" || state === "done") && (
              <SwankButton size="sm" onClick={onRetry}>
                {state === "done" ? "Run again" : "Retry"}
              </SwankButton>
            )}
          </span>
        </div>
        {queued.length > 0 && (
          <ol aria-label="Queued messages" className="border-t border-border/70 py-1.5">
            {queued.map((text, i) => (
              <li key={i} className="flex items-center gap-2 py-1 text-muted-foreground">
                <ListEnd aria-hidden className="size-3.5" />
                <span className="min-w-0 flex-1 truncate text-foreground">{text}</span>
                {onUnqueue && (
                  <IconButton small label={`Remove ${text}`} onClick={() => onUnqueue(i)}>
                    <X />
                  </IconButton>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
      <PromptComposer
        placeholder={running ? (when === "Now" ? "Change what it is doing" : "Say what to do next") : "Ask for more"}
        onSend={(text) => onSend(text, running && when === "Now")}
        tools={running ? <SegmentedControl label="Send" options={["Now", "Next"]} value={when} onValueChange={setWhen} /> : undefined}
      />
    </div>
  )
}
