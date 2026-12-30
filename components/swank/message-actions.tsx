"use client"

import * as React from "react"
import { Check, ChevronLeft, ChevronRight, Copy, RefreshCw, ThumbsDown, ThumbsUp, Volume2 } from "lucide-react"

import { Collapse } from "@/components/swank/collapse"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type MessageActionsProps = {
  text: string
  /** Which answer is showing, starting at 1. */ version?: number
  versions?: number
  onVersionChange?: (version: number) => void
  onRegenerate?: () => void
  onFeedback?: (good: boolean, reason?: string) => void
  reasons?: string[]
  className?: string
}

export function MessageActions({
  text,
  version = 1,
  versions = 1,
  onVersionChange,
  onRegenerate,
  onFeedback,
  reasons = ["Wrong facts", "Too long", "Not what I asked"],
  className,
}: MessageActionsProps) {
  const [copied, setCopied] = React.useState(false)
  const [reading, setReading] = React.useState(false)
  const [vote, setVote] = React.useState<"up" | "down">()
  const [reason, setReason] = React.useState<string>()
  React.useEffect(
    () => () => {
      if (reading) speechSynthesis.cancel()
    },
    [reading]
  )
  const read = () => {
    if (reading) return setReading(false)
    const speech = new SpeechSynthesisUtterance(text)
    speech.onend = () => setReading(false)
    speechSynthesis.speak(speech)
    setReading(true)
  }
  return (
    <div className={cn("text-[13px] text-muted-foreground", className)}>
      <div role="toolbar" aria-label="Message actions" className="flex items-center gap-0.5">
        <IconButton
          small
          label={copied ? "Copied" : "Copy"}
          onClick={() => {
            void navigator.clipboard.writeText(text)
            setCopied(true)
            setTimeout(() => setCopied(false), 1600)
          }}
        >
          {copied ? <Check className="text-emerald-600 dark:text-emerald-400" /> : <Copy />}
        </IconButton>
        <IconButton small label={reading ? "Stop reading" : "Read aloud"} pressed={reading} onClick={read}>
          {reading ? (
            <span className="flex h-3.5 items-center gap-0.5">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="h-full w-0.5 animate-pulse rounded-full bg-blue-600 motion-reduce:animate-none dark:bg-blue-400"
                  style={{ animationDelay: `${i * 160}ms`, animationDuration: "0.8s" }}
                />
              ))}
            </span>
          ) : (
            <Volume2 />
          )}
        </IconButton>
        <IconButton
          small
          label="Good answer"
          pressed={vote === "up"}
          onClick={() => {
            setVote(vote === "up" ? undefined : "up")
            onFeedback?.(true)
          }}
        >
          <ThumbsUp className={cn(vote === "up" && "fill-current")} />
        </IconButton>
        <IconButton
          small
          label="Bad answer"
          pressed={vote === "down"}
          onClick={() => {
            setVote(vote === "down" ? undefined : "down")
            setReason(undefined)
          }}
        >
          <ThumbsDown className={cn(vote === "down" && "fill-current")} />
        </IconButton>
        {onRegenerate && (
          <IconButton small label="Write again" onClick={onRegenerate}>
            <RefreshCw />
          </IconButton>
        )}
        {versions > 1 && (
          <span className="ml-1 flex items-center tabular-nums">
            <IconButton small label="Previous version" disabled={version <= 1} onClick={() => onVersionChange?.(version - 1)}>
              <ChevronLeft />
            </IconButton>
            {version} / {versions}
            <IconButton small label="Next version" disabled={version >= versions} onClick={() => onVersionChange?.(version + 1)}>
              <ChevronRight />
            </IconButton>
          </span>
        )}
      </div>
      <Collapse open={vote === "down"}>
        <div role="group" aria-label="What went wrong?" className="flex flex-wrap items-center gap-1.5 px-1 pt-2 pb-1">
          {reason ? (
            <span>Thanks, noted: {reason.toLowerCase()}.</span>
          ) : (
            reasons.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setReason(item)
                  onFeedback?.(false, item)
                }}
                className="h-6 rounded-full px-2.5 text-xs text-foreground ring-1 ring-border outline-none ring-inset hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item}
              </button>
            ))
          )}
        </div>
      </Collapse>
    </div>
  )
}
