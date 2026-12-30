import * as React from "react"
import { RotateCcw } from "lucide-react"

import { useEvery, useSeen, useStill } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

export type TerminalLine = { text: string; kind?: "command" | "output" | "success" | "error" }

const tones = { command: "text-foreground", output: "text-muted-foreground", success: "text-emerald-600 dark:text-emerald-400", error: "text-red-600 dark:text-red-400" }

/** A terminal that types out a session when it reaches the screen. */
export function TerminalReplay({ lines, title = "Terminal", loop = false, className, ...props }: Omit<React.ComponentProps<"div">, "children" | "title"> & { lines: TerminalLine[]; title?: string; loop?: boolean }) {
  const [ref, seen] = useSeen<HTMLDivElement>()
  const still = useStill()
  const [step, setStep] = React.useState(0)
  // Commands take a step per letter and a pause. Output takes a short wait.
  let total = 0
  const starts = lines.map((line) => {
    const start = total
    total += line.kind === "command" ? line.text.length + 14 : 9
    return start
  })
  const done = step >= total
  useEvery(32, seen && (loop || !done), () => setStep((now) => (now > total + 90 ? 0 : now + 1)))
  return (
    <div ref={ref} className={cn("w-full overflow-hidden rounded-xl bg-card font-mono text-[13px] leading-6 shadow-lg ring-1 ring-border", className)} {...props}>
      <div className="flex h-9 items-center gap-1.5 border-b border-border/70 px-3 font-sans">
        {[0, 1, 2].map((dot) => <span key={dot} aria-hidden className="size-2.5 rounded-full bg-muted-foreground/25" />)}
        <span className="ml-2 text-xs text-muted-foreground">{title}</span>
        {!still && !loop && done && (
          <button type="button" aria-label="Play again" onClick={() => setStep(0)} className="ml-auto rounded p-1 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"><RotateCcw aria-hidden className="size-3.5" /></button>
        )}
      </div>
      <pre className="sr-only">{lines.map((line) => line.text).join("\n")}</pre>
      {/* Every line keeps its place from the start, so the window never changes size. */}
      <div aria-hidden className="p-4">
        {lines.map(({ text, kind = "output" }, i) => {
          const at = still ? Infinity : step - starts[i]
          const typing = kind === "command" && at >= 0 && at < text.length + 14
          return (
            <div key={i} className={cn("min-h-6 break-words whitespace-pre-wrap", tones[kind], at < 0 && "invisible")}>
              {kind === "command" && <span className="mr-2 text-indigo-500 select-none">$</span>}
              {kind === "command" ? text.slice(0, Math.max(0, at)) : text}
              {typing && <span className="ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-foreground/70" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}
