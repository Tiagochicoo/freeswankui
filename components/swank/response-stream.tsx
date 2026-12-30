"use client"

import * as React from "react"
import { Check, Play, RotateCw, Square } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { useSteps } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type StreamState = "streaming" | "stopped" | "failed" | "done"
export type ResponseStreamProps = {
  text: string
  /** Milliseconds per word. */ speed?: number
  /** Stop with an error at this word, once. Useful to show the retry state. */ failAt?: number
  onStateChange?: (state: StreamState) => void
  className?: string
}

/** Shows text word by word. The newest words fade in. */
export function StreamedText({ text, words, className }: { text: string; words: number; className?: string }) {
  const parts = text.split(/(?<=\s)/)
  return (
    <p aria-busy={words < parts.length} className={cn("leading-6 whitespace-pre-wrap", className)}>
      {parts.slice(0, words).map((part, i) => (
        <span key={i} className={cn(i > words - 5 && words < parts.length && "transition-opacity duration-500 starting:opacity-0")}>
          {part}
        </span>
      ))}
    </p>
  )
}

export function ResponseStream({ text, speed = 45, failAt, onStateChange, className }: ResponseStreamProps) {
  const total = text.split(/(?<=\s)/).length
  const [state, setState] = React.useState<StreamState>("streaming")
  const [failed, setFailed] = React.useState(false)
  const [words, restart] = useSteps(total, speed, state === "streaming")
  const now: StreamState = state === "streaming" && failAt !== undefined && words >= failAt && !failed ? "failed" : words >= total ? "done" : state
  if (now !== state) setState(now)
  React.useEffect(() => onStateChange?.(now), [now]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={cn("text-sm", className)}>
      <StreamedText text={text} words={words} />
      <div role="status" className="mt-3 flex min-h-7 items-center gap-2 text-[13px]">
        {now === "streaming" && (
          <>
            <SwankButton size="sm" onClick={() => setState("stopped")}>
              <Square className="fill-current" />
              Stop
            </SwankButton>
            <ShimmerText className="text-muted-foreground">Writing</ShimmerText>
          </>
        )}
        {now === "stopped" && (
          <>
            <SwankButton size="sm" onClick={() => setState("streaming")}>
              <Play />
              Continue
            </SwankButton>
            <span className="text-muted-foreground">Stopped after {words} words</span>
          </>
        )}
        {now === "failed" && (
          <>
            <SwankButton
              size="sm"
              onClick={() => {
                setFailed(true)
                setState("streaming")
              }}
            >
              <RotateCw />
              Try again
            </SwankButton>
            <span className="text-red-700 dark:text-red-400">The connection dropped. Nothing was lost.</span>
          </>
        )}
        {now === "done" && (
          <>
            <Check aria-hidden className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="text-muted-foreground">Done, {total} words</span>
            <SwankButton
              size="sm"
              variant="ghost"
              onClick={() => {
                restart()
                setState("streaming")
              }}
            >
              Write it again
            </SwankButton>
          </>
        )}
      </div>
    </div>
  )
}
