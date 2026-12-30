"use client"

import * as React from "react"
import { Check, ChevronLeft, ChevronRight, Copy, RefreshCw, ThumbsDown, ThumbsUp, Volume2 } from "lucide-react"

import { Collapse } from "@/components/swank/collapse"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type MessageActionsProps = Omit<React.ComponentProps<"div">, "children"> & {
  text: string
  /** Which answer is showing, starting at 1. */ version?: number
  versions?: number
  onVersionChange?: (version: number) => void
  onRegenerate?: () => void
  onFeedback?: (good: boolean, reason?: string) => void
  reasons?: string[]
  /** More buttons at the end of the row. */ children?: React.ReactNode
}

const pop = "transition-[scale,opacity] duration-200 ease-[cubic-bezier(.34,1.56,.64,1)] starting:scale-50 starting:opacity-0 motion-reduce:transition-none"

/** Copies plain text and shows a check for a moment. */
export function CopyAction({ text, label = "Copy", className }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = React.useState(0)
  React.useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(0), 1600)
    return () => clearTimeout(timer)
  }, [copied])
  return (
    <IconButton
      label={copied ? "Copied" : label}
      className={className}
      onClick={() =>
        navigator.clipboard.writeText(text).then(
          () => setCopied(copied + 1),
          () => {}
        )
      }
    >
      {copied ? <Check key="check" className={cn(pop, "text-emerald-600 dark:text-emerald-400")} /> : <Copy key="copy" className={pop} />}
    </IconButton>
  )
}

export function MessageActions({
  text,
  version = 1,
  versions = 1,
  onVersionChange,
  onRegenerate,
  onFeedback,
  reasons = ["Wrong facts", "Too long", "Not what I asked"],
  children,
  className,
  ...props
}: MessageActionsProps) {
  const [reading, setReading] = React.useState(false)
  const [vote, setVote] = React.useState<"up" | "down">()
  const [reason, setReason] = React.useState<string>()
  React.useEffect(() => {
    if (!reading) return
    const speech = new SpeechSynthesisUtterance(text)
    speech.onend = speech.onerror = () => setReading(false)
    speechSynthesis.cancel()
    speechSynthesis.speak(speech)
    return () => {
      speech.onend = speech.onerror = null
      speechSynthesis.cancel()
    }
  }, [reading, text])
  return (
    <div className={cn("text-[13px] text-muted-foreground", className)} {...props}>
      <div role="toolbar" aria-label="Message actions" className="flex flex-wrap items-center">
        <CopyAction text={text} />
        <IconButton label={reading ? "Stop reading" : "Read aloud"} pressed={reading} onClick={() => setReading(!reading)}>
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
          label="Good answer"
          pressed={vote === "up"}
          onClick={() => {
            setVote(vote === "up" ? undefined : "up")
            if (vote !== "up") onFeedback?.(true)
          }}
        >
          <ThumbsUp key={String(vote === "up")} className={cn(vote === "up" && [pop, "fill-current"])} />
        </IconButton>
        <IconButton
          label="Bad answer"
          pressed={vote === "down"}
          onClick={() => {
            setVote(vote === "down" ? undefined : "down")
            setReason(undefined)
          }}
        >
          <ThumbsDown key={String(vote === "down")} className={cn(vote === "down" && [pop, "fill-current"])} />
        </IconButton>
        {onRegenerate && (
          <IconButton label="Write again" className="[&_svg]:transition-[rotate] [&_svg]:duration-300 hover:[&_svg]:rotate-45 motion-reduce:[&_svg]:transition-none" onClick={onRegenerate}>
            <RefreshCw />
          </IconButton>
        )}
        {children}
        {versions > 1 && (
          <span role="group" aria-label="Versions" className="relative ml-1.5 flex items-center pl-1.5 text-xs before:absolute before:left-0 before:h-4 before:w-px before:bg-border font-medium tabular-nums">
            <IconButton label="Previous version" className="w-7" disabled={version <= 1} onClick={() => onVersionChange?.(version - 1)}>
              <ChevronLeft />
            </IconButton>
            <span aria-live="polite" aria-label={`Version ${version} of ${versions}`} className="min-w-7 text-center">
              {version} / {versions}
            </span>
            <IconButton label="Next version" className="w-7" disabled={version >= versions} onClick={() => onVersionChange?.(version + 1)}>
              <ChevronRight />
            </IconButton>
          </span>
        )}
      </div>
      <Collapse open={vote === "down"}>
        <div role="group" aria-label="What went wrong?" className="flex min-h-10 flex-wrap items-center gap-1.5 px-2 pt-2 pb-1">
          {reason ? (
            <span role="status">Thanks, noted: {reason.toLowerCase()}.</span>
          ) : (
            reasons.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setReason(item)
                  onFeedback?.(false, item)
                }}
                className="h-8 rounded-full bg-card px-3 text-[13px] text-foreground shadow-xs ring-1 ring-border transition-[background-color,scale] outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97]"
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
