import * as React from "react"

import { useEvery, useStill } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

/** A line that types itself, gets a grey suggestion and accepts it. */
export function SuggestText({
  lines,
  pace = 55,
  accept = "Tab",
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { lines: { typed: string; suggestion: string }[]; pace?: number; accept?: string }) {
  const still = useStill()
  const [{ line, step }, setAt] = React.useState({ line: 0, step: 0 })
  const { typed, suggestion } = lines[line % lines.length]
  const [offer, take, end] = [typed.length + 6, typed.length + 26, typed.length + 66]
  useEvery(pace, true, () => setAt((at) => (at.step >= end ? { line: (at.line + 1) % lines.length, step: 0 } : { ...at, step: at.step + 1 })))
  const taken = still || step >= take
  return (
    <span className={cn("inline-grid items-start", className)} {...props}>
      <span className="sr-only">{lines.map((l) => l.typed + l.suggestion).join(". ")}</span>
      {/* Every line takes its room up front, so nothing below moves while it types. */}
      {lines.map((l, i) => <span key={i} aria-hidden className="invisible [grid-area:1/1]">{l.typed + l.suggestion}<span className="ml-[0.5em] inline-block w-10" /></span>)}
      <span aria-hidden className="[grid-area:1/1]">
        {still ? typed : typed.slice(0, step)}
        {taken && suggestion}
        <span className="mx-px inline-block h-[1em] w-[0.065em] translate-y-[0.16em] rounded-full bg-indigo-500 motion-reduce:hidden" />
        {!taken && step >= offer && (
          <span className="text-muted-foreground/70">
            {suggestion}
            <kbd className="ml-[0.5em] inline-block translate-y-[-0.35em] rounded-md bg-card px-1.5 py-1 shadow-[0_1px_0_1px_var(--border)] ring-1 ring-border font-mono text-[11px] leading-none font-medium tracking-normal text-muted-foreground">{accept}</kbd>
          </span>
        )}
      </span>
    </span>
  )
}
