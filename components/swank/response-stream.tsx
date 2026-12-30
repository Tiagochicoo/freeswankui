"use client"

import * as React from "react"
import { Check, Play, RotateCw, Square } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { useSteps } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type StreamState = "streaming" | "stopped" | "failed" | "done"
export type ResponseStreamProps = Omit<React.ComponentProps<"div">, "children"> & {
  text: string
  /** Milliseconds per word. */ speed?: number
  /** Stop with an error at this word, once. Useful to show the retry state. */ failAt?: number
  onStateChange?: (state: StreamState) => void
}

const words = (text: string) => text.match(/\S+\s*|^\s+/g) ?? []

/**
 * Evens out text that arrives in bursts. Pass everything received so far and show the result.
 * It speeds up when it falls behind, and holds back a half-written last word until `done`.
 */
export function useSmoothStream(text: string, done = false, speed = 32) {
  const parts = words(text)
  const ready = done || /\s$/.test(text) ? parts.length : Math.max(0, parts.length - 1)
  const [shown, setShown] = React.useState(done ? ready : 0)
  const behind = ready - shown
  React.useEffect(() => {
    if (behind < 0) setShown(ready)
    if (behind <= 0) return
    const timer = setTimeout(() => setShown(shown + Math.ceil(behind / 40)), Math.max(8, speed / Math.max(1, behind / 8)))
    return () => clearTimeout(timer)
  }, [behind, ready, shown, speed])
  return parts.slice(0, shown).join("")
}

const keyframes = "@keyframes swank-word { from { opacity: 0; filter: blur(3px) } }"

/** Fades in each new word once. Give it text that grows, or a fixed text and the number of words to show. */
export function StreamedText({
  text,
  words: count,
  caret,
  className,
  ...props
}: Omit<React.ComponentProps<"p">, "children"> & {
  text: string
  /** How many words to show. Leave it out to show everything in `text`. */ words?: number
  /** A small dot after the last word while more is coming. */ caret?: boolean
}) {
  const parts = words(text)
  const shown = count ?? parts.length
  return (
    <p aria-busy={caret || shown < parts.length} className={cn("leading-6 whitespace-pre-wrap", className)} {...props}>
      <style href="swank-word" precedence="default">
        {keyframes}
      </style>
      {parts.slice(0, shown).map((part, i) => (
        <span key={i} className="motion-safe:animate-[swank-word_.45s_ease-out]">
          {part}
        </span>
      ))}
      {caret && <span aria-hidden className="-mr-3 ml-0.5 inline-block size-2 animate-pulse rounded-full bg-foreground motion-reduce:animate-none" />}
    </p>
  )
}

export function ResponseStream({ text, speed = 45, failAt, onStateChange, className, ...props }: ResponseStreamProps) {
  const total = words(text).length
  const [state, setState] = React.useState<StreamState>("streaming")
  const [failed, setFailed] = React.useState(false)
  const [shown, restart] = useSteps(total, speed, state === "streaming")
  const now: StreamState = state === "streaming" && failAt !== undefined && shown >= failAt && !failed ? "failed" : shown >= total ? "done" : state
  if (now !== state) setState(now)
  React.useEffect(() => onStateChange?.(now), [now]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={cn("text-sm", className)} {...props}>
      <StreamedText text={text} words={shown} caret={now === "streaming"} />
      <div role="status" className="mt-3 flex min-h-8 items-center gap-2.5 text-[13px]">
        {now === "streaming" && (
          <>
            <SwankButton className="rounded-full" onClick={() => setState("stopped")}>
              <Square className="size-2.5! fill-current" />
              Stop
            </SwankButton>
            <ShimmerText className="text-muted-foreground">Writing</ShimmerText>
          </>
        )}
        {now === "stopped" && (
          <>
            <SwankButton className="rounded-full" onClick={() => setState("streaming")}>
              <Play className="size-3! fill-current" />
              Continue
            </SwankButton>
            <span className="text-muted-foreground tabular-nums">Stopped after {shown} words</span>
          </>
        )}
        {now === "failed" && (
          <>
            <SwankButton
              className="rounded-full"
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
            <span className="flex items-center gap-1.5 text-muted-foreground tabular-nums">
              <Check aria-hidden className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              Done, {total} words
            </span>
            <SwankButton
              variant="ghost"
              className="rounded-full"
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
