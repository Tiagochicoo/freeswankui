import * as React from "react"
import { Check, Copy, RotateCcw } from "lucide-react"

import { useEvery, useSeen, useStill } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

export type TerminalLine = {
  text: string
  kind?: "command" | "output" | "success" | "error"
  /** Shown at the end of the line, such as how long the step took. */
  aside?: string
  /** For a line of output: turns a spinner for this many milliseconds before the next line. */
  wait?: number
}

const tones = { command: "text-foreground", output: "text-muted-foreground", success: "text-emerald-700 dark:text-emerald-400", error: "text-red-700 dark:text-red-400" }
const frames = "⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏"
const beat = 32

/** A terminal that types out a session when it reaches the screen. */
export function TerminalReplay({
  lines,
  title = "Terminal",
  prompt = "$",
  loop = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "title"> & {
  lines: TerminalLine[]
  title?: string
  /** What stands before each command. */
  prompt?: string
  loop?: boolean
}) {
  const [ref, seen] = useSeen<HTMLDivElement>()
  const still = useStill()
  const [step, setStep] = React.useState(0)
  const [copied, setCopied] = React.useState(false)
  // Commands take a step per letter and a pause. Output takes a short wait.
  let total = 0
  const starts = lines.map((line) => {
    const start = total
    total += line.kind === "command" ? line.text.length + 14 : Math.max(5, Math.round((line.wait ?? 280) / beat))
    return start
  })
  const done = step >= total
  useEvery(beat, seen && (loop || !done), () => setStep((now) => (now > total + 110 ? 0 : now + 1)))
  React.useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(timer)
  }, [copied])
  const tool = "flex size-8 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
  return (
    <div
      ref={ref}
      className={cn(
        "w-full overflow-hidden rounded-xl bg-card font-mono text-[13px] leading-6 shadow-[0_1px_1px_rgb(0_0_0/0.06),0_4px_8px_-2px_rgb(0_0_0/0.08),0_24px_44px_-14px_rgb(0_0_0/0.24)] ring-1 ring-black/10 dark:shadow-[0_24px_48px_-12px_black] dark:ring-white/12",
        className
      )}
      {...props}
    >
      <div className="grid h-10 grid-cols-[1fr_auto_1fr] items-center border-b border-border/70 bg-linear-to-b from-[#f7f7f8] to-[#ededf0] pr-1 pl-3.5 font-sans shadow-[inset_0_1px_0_white] dark:from-[#2b2b2e] dark:to-[#222225] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]">
        <div aria-hidden className="flex gap-2">
          {["#ff5f57", "#febc2e", "#28c840"].map((color) => <span key={color} className="size-3 rounded-full shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.2),inset_0_1px_1px_rgb(255_255_255/0.45)]" style={{ background: color }} />)}
        </div>
        <span className="truncate text-xs font-medium text-foreground/75">{title}</span>
        <div className="flex justify-end">
          {!still && !loop && done && <button type="button" aria-label="Play again" onClick={() => setStep(0)} className={tool}><RotateCcw aria-hidden className="size-3.5" /></button>}
          <button
            type="button"
            aria-label={copied ? "Copied" : "Copy the commands"}
            onClick={() => {
              const commands = lines.filter((line) => line.kind === "command").map((line) => line.text)
              navigator.clipboard?.writeText(commands.join("\n")).then(() => setCopied(true)).catch(() => {})
            }}
            className={tool}
          >
            {copied ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
          </button>
        </div>
      </div>
      <pre className="sr-only">{lines.map((line) => line.text).join("\n")}</pre>
      {/* Every line keeps its place from the start, so the window never changes size. */}
      <div aria-hidden className="px-4 py-3.5">
        {lines.map(({ text, kind = "output", aside, wait }, i) => {
          const at = still ? Infinity : step - starts[i]
          const typing = kind === "command" && at >= 0 && at < text.length + 14
          const busy = Boolean(wait) && at >= 0 && at * beat < wait!
          const last = i === lines.length - 1 && done && !still
          return (
            <div key={i} className={cn("flex min-h-6 gap-2", tones[kind], at < 0 && "invisible", kind === "command" && i > 0 && "mt-2")}>
              {kind === "command" ? <span className="shrink-0 font-semibold text-indigo-600 select-none dark:text-indigo-400">{prompt}</span> : <span className="w-[1ch] shrink-0 select-none">{busy ? frames[Math.floor(at / 2.5) % frames.length] : kind === "success" || wait ? <span className="text-emerald-700 dark:text-emerald-400">✓</span> : kind === "error" ? "✕" : ""}</span>}
              <span className="min-w-0 flex-1 break-words whitespace-pre-wrap">
                {kind === "command" ? text.slice(0, Math.max(0, at)) : text}
                {(typing || last) && <span className={cn("ml-px inline-block h-[1.15em] w-[0.58em] translate-y-[0.22em] rounded-[1px] bg-foreground/75", last && "animate-pulse")} />}
              </span>
              {aside && <span className={cn("shrink-0 text-muted-foreground tabular-nums", busy && "invisible")}>{aside}</span>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
