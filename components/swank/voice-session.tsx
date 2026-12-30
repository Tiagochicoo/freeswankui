"use client"

import * as React from "react"
import { Mic, MicOff, PhoneOff } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { ElapsedTime, useSteps } from "@/components/swank/elapsed-time"
import { cn } from "@/lib/utils"

export type VoiceLine = { from: "you" | "agent"; text: string; /** Milliseconds before the agent answered. */ delay?: number }
export type VoiceSessionProps = {
  agent: string
  lines: VoiceLine[]
  /** Highest delay that still feels natural, in milliseconds. */ target?: number
  /** Milliseconds per word. */ speed?: number
  onEnd?: () => void
  className?: string
}

export function VoiceSession({ agent, lines, target = 800, speed = 170, onEnd, className }: VoiceSessionProps) {
  const [muted, setMuted] = React.useState(false)
  const [ended, setEnded] = React.useState(false)
  const counts = lines.map((line) => line.text.split(" ").length + 4)
  const total = counts.reduce((a, b) => a + b, 0)
  const [step] = useSteps(total, speed, !ended)
  let at = 0
  let left = step
  while (at < lines.length - 1 && left >= counts[at]) left -= counts[at++]
  const talking = step < total && !ended && left < counts[at] - 4 ? lines[at].from : undefined
  const delay = lines.slice(0, at + 1).findLast((line) => line.delay)?.delay
  const box = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight })
  }, [at])
  const wave = (who: "you" | "agent") => (
    <span aria-hidden className="flex h-9 items-center justify-center gap-[3px]">
      {Array.from({ length: 22 }, (_, i) => (
        <span
          key={i}
          className={cn("w-[3px] rounded-full transition-[height] duration-150", who === "you" ? "bg-foreground/60" : "bg-blue-600 dark:bg-blue-500")}
          style={{
            height:
              talking === who && !(who === "you" && muted)
                ? `${18 + Math.abs(Math.sin(i * 1.7 + step * 1.3) * Math.cos(i * 0.6 - step)) * 82}%`
                : "10%",
          }}
        />
      ))}
    </span>
  )
  return (
    <section aria-label={`Call with ${agent}`} className={cn("w-full rounded-2xl bg-card text-[13px] shadow-sm ring-1 ring-border/70", className)}>
      <div className="flex items-center gap-2.5 border-b border-border/70 px-4 py-3">
        <AgentMark tile name={agent} working={talking === "agent"} />
        <div className="flex-1">
          <p className="font-medium">{agent}</p>
          <p role="status" className="text-xs text-muted-foreground">
            {ended ? "Call ended" : talking === "agent" ? "Speaking" : talking === "you" ? "Listening" : "On the line"}
          </p>
        </div>
        <ElapsedTime running={!ended} className="text-muted-foreground" />
      </div>
      <div className="grid grid-cols-2 gap-4 px-4 pt-4 text-center text-xs text-muted-foreground">
        <div className="flex flex-col gap-1.5">{wave("you")}You</div>
        <div className="flex flex-col gap-1.5">
          {wave("agent")}
          {agent}
        </div>
      </div>
      <div ref={box} aria-live="polite" className="mt-3 h-36 space-y-2.5 overflow-y-auto px-4">
        {lines.slice(0, at + 1).map((line, i) => (
          <p key={i} className={cn("max-w-[85%] leading-5", line.from === "you" ? "ml-auto text-right text-muted-foreground" : "")}>
            {i < at ? line.text : line.text.split(" ").slice(0, left).join(" ")}
          </p>
        ))}
      </div>
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="min-w-0 flex-1 text-xs">
          <p className="flex justify-between text-muted-foreground">
            Reply delay<span className="text-foreground tabular-nums">{delay ? `${delay} ms` : "Not yet"}</span>
          </p>
          <div className="relative mt-1.5 h-1.5 rounded-full bg-foreground/8">
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-500",
                delay && delay > target ? "bg-amber-500" : "bg-emerald-600 dark:bg-emerald-500"
              )}
              style={{ width: `${Math.min(100, ((delay ?? 0) / (target * 1.5)) * 100)}%` }}
            />
            <span title={`Target ${target} ms`} className="absolute -inset-y-0.5 left-2/3 w-px bg-foreground/50" />
          </div>
        </div>
        <SwankButton size="icon" aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted} disabled={ended} onClick={() => setMuted(!muted)}>
          {muted ? <MicOff /> : <Mic />}
        </SwankButton>
        <SwankButton
          size="icon"
          variant="danger"
          aria-label="End call"
          disabled={ended}
          onClick={() => {
            setEnded(true)
            onEnd?.()
          }}
        >
          <PhoneOff />
        </SwankButton>
      </div>
    </section>
  )
}
