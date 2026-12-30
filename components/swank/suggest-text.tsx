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
    <span className={cn("inline-block", className)} {...props}>
      <span className="sr-only">{lines.map((l) => l.typed + l.suggestion).join(". ")}</span>
      <span aria-hidden>
        {still ? typed : typed.slice(0, step)}
        {taken && suggestion}
        <span className="mx-px inline-block h-[1em] w-[0.06em] translate-y-[0.14em] rounded-full bg-indigo-500 motion-reduce:hidden" />
        {!taken && step >= offer && (
          <span className="text-muted-foreground/60">
            {suggestion}
            <kbd className="ml-[0.5em] inline-block translate-y-[-0.35em] rounded-md border border-border px-1.5 py-0.5 font-mono text-[11px] leading-none font-medium tracking-normal text-muted-foreground">{accept}</kbd>
          </span>
        )}
      </span>
    </span>
  )
}
