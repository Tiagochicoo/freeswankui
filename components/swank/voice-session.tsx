"use client"

import * as React from "react"
import { Mic, MicOff, PhoneOff } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { ElapsedTime, useSteps } from "@/components/swank/elapsed-time"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type VoiceLine = { from: "you" | "agent"; text: string; /** Milliseconds before the agent answered. */ delay?: number }
export type VoiceSessionProps = Omit<React.ComponentProps<"section">, "children"> & {
  agent: string
  lines: VoiceLine[]
  /** Who is talking. Pass it for a real call, and every line shows in full. The call plays by itself when left out. */
  talking?: "you" | "agent" | "none"
  /** Highest delay that still feels natural, in milliseconds. */ target?: number
  /** Milliseconds per word. */ speed?: number
  onMute?: (muted: boolean) => void
  onEnd?: () => void
}

const keyframes = "@keyframes swank-voice { 0%, 100% { scale: 1 .3 } 35% { scale: 1 1 } 70% { scale: 1 .55 } }"

export function VoiceSession({ agent, lines, talking: live, target = 800, speed = 170, onMute, onEnd, className, ...props }: VoiceSessionProps) {
  const [muted, setMuted] = React.useState(false)
  const [ended, setEnded] = React.useState(false)
  const counts = lines.map((line) => line.text.split(" ").length + 4)
  const total = counts.reduce((a, b) => a + b, 0)
  const [step] = useSteps(total, speed, !ended && live === undefined)
  let at = 0
  let left = live === undefined ? step : total
  while (at < lines.length - 1 && left >= counts[at]) left -= counts[at++]
  const speaking = ended || live === "none" ? undefined : (live ?? (step < total && left < counts[at] - 4 ? lines[at].from : undefined))
  const delay = lines.slice(0, at + 1).findLast((line) => line.delay)?.delay
  const slow = delay !== undefined && delay > target
  const box = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }, [at, left])
  const meter = (who: "you" | "agent", name: string) => {
    const on = speaking === who && !(who === "you" && muted)
    return (
      <div className={cn("rounded-xl px-3 pt-3 pb-2 transition-colors duration-300", on ? (who === "you" ? "bg-foreground/5" : "bg-blue-500/10") : "bg-transparent")}>
        <span aria-hidden className="flex h-8 items-center justify-center gap-[3px]">
          {Array.from({ length: 21 }, (_, i) => {
            // Taller in the middle, like a voice.
            const tall = 0.35 + 0.65 * Math.sin(((i + 1) / 22) * Math.PI)
            return (
              <span key={i} className="flex h-full w-[3px] items-center transition-[scale] duration-300 ease-out motion-reduce:transition-none" style={{ scale: on ? "1 1" : "1 .1" }}>
                <span
                  className={cn("w-full rounded-full transition-colors duration-300", who === "you" ? "bg-foreground/70" : "bg-blue-600 dark:bg-blue-400", !on && "bg-foreground/35 dark:bg-foreground/35", on && "motion-safe:animate-[swank-voice_var(--time)_ease-in-out_infinite]")}
                  style={{ height: `${tall * (38 + ((i * 53) % 63))}%`, "--time": `${0.6 + ((i * 29) % 10) / 16}s`, animationDelay: `${-((i * 43) % 13) / 10}s` } as React.CSSProperties}
                />
              </span>
            )
          })}
        </span>
        <p className={cn("mt-1.5 text-center text-xs transition-colors", on ? "font-medium" : "text-muted-foreground")}>{who === "you" && muted ? "Muted" : name}</p>
      </div>
    )
  }
  return (
    <section
      aria-label={`Call with ${agent}`}
      className={cn("w-full overflow-hidden rounded-3xl bg-card text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.05),0_16px_40px_-16px_rgb(0_0_0/0.16)] ring-1 ring-border", className)}
      {...props}
    >
      <style href="swank-voice" precedence="default">
        {keyframes}
      </style>
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <AgentMark tile name={agent} working={speaking === "agent"} className="size-9 rounded-xl" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold tracking-[-0.01em]">{agent}</p>
          <p role="status" className="text-xs text-muted-foreground">
            {ended ? "Call ended" : speaking === "agent" ? "Speaking" : speaking === "you" ? "Listening" : "On the line"}
          </p>
        </div>
        <span className="flex h-6 items-center gap-1.5 rounded-full bg-muted px-2.5 text-xs font-medium">
          <span aria-hidden className={cn("size-1.5 rounded-full", ended ? "bg-foreground/35" : "animate-pulse bg-emerald-500 motion-reduce:animate-none")} />
          <ElapsedTime running={!ended} />
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1 px-3">
        {meter("you", "You")}
        {meter("agent", agent)}
      </div>
      <div
        ref={box}
        role="log"
        aria-label="Transcript"
        tabIndex={0}
        className="mt-2 flex h-40 flex-col overflow-y-auto px-4 outline-none [mask-image:linear-gradient(transparent,#000_28px)] [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <div className="mt-auto space-y-1.5 pt-7 pb-2">
          {lines.slice(0, at + 1).map((line, i) => {
            const said = i < at ? line.text : line.text.split(" ").slice(0, left).join(" ")
            return (
              said && (
                <p
                  key={i}
                  className={cn(
                    "w-fit max-w-[85%] rounded-2xl px-3 py-2 leading-5 transition-[opacity,translate] duration-300 motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0",
                    line.from === "you" ? "ml-auto rounded-br-md bg-muted" : "rounded-bl-md bg-blue-600 text-white"
                  )}
                >
                  {said}
                </p>
              )
            )
          })}
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-border/70 px-4 py-3">
        <div className="mr-2 min-w-0 flex-1 text-xs">
          <p className="flex justify-between text-muted-foreground">
            Reply delay
            <span className={cn("font-medium tabular-nums", slow ? "text-amber-800 dark:text-amber-400" : "text-foreground")}>{delay ? `${delay} ms` : "Not yet"}</span>
          </p>
          <div className="relative mt-2 h-1 rounded-full bg-foreground/8">
            <div
              className={cn("h-full rounded-full transition-[width,background-color] duration-500", slow ? "bg-amber-500" : "bg-emerald-600 dark:bg-emerald-500")}
              style={{ width: `${Math.min(100, ((delay ?? 0) / (target * 1.5)) * 100)}%` }}
            />
            <span title={`Target ${target} ms`} className="absolute -inset-y-1 left-2/3 w-0.5 rounded-full bg-foreground/40 ring-2 ring-card" />
          </div>
        </div>
        <IconButton
          label={muted ? "Unmute" : "Mute"}
          variant={muted ? "danger" : "secondary"}
          disabled={ended}
          className="size-10 rounded-full [&_svg]:size-4"
          onClick={() => {
            setMuted(!muted)
            onMute?.(!muted)
          }}
        >
          {muted ? <MicOff /> : <Mic />}
        </IconButton>
        <IconButton
          label="End call"
          disabled={ended}
          className="size-10 rounded-full bg-red-600 text-white hover:bg-red-700 hover:text-white [&_svg]:size-4"
          onClick={() => {
            setEnded(true)
            onEnd?.()
          }}
        >
          <PhoneOff />
        </IconButton>
      </div>
    </section>
  )
}
