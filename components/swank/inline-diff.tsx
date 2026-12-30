"use client"

import * as React from "react"
import { Check, Undo2 } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

/** Plain text, or a change from `old` to `next`. Leave one empty to add or remove words. */
export type DiffPart = string | { old: string; next: string; why?: string }
export type InlineDiffProps = {
  parts: DiffPart[]
  /** Called with the text once every change is settled. */ onDone?: (text: string) => void
  className?: string
}

export function InlineDiff({ parts, onDone, className }: InlineDiffProps) {
  const [picked, setPicked] = React.useState<Record<number, boolean>>({})
  const [at, setAt] = React.useState<number>()
  const changes = parts.flatMap((part, i) => (typeof part === "string" ? [] : [i]))
  const open = changes.filter((i) => !(i in picked))
  const settle = (next: Record<number, boolean>) => {
    setPicked(next)
    const rest = changes.filter((i) => !(i in next))
    setAt(rest.find((i) => i > (at ?? -1)) ?? rest[0])
    if (rest.length === 0) onDone?.(parts.map((part, i) => (typeof part === "string" ? part : next[i] ? part.next : part.old)).join(""))
  }
  const all = (accept: boolean) => settle({ ...picked, ...Object.fromEntries(open.map((i) => [i, accept])) })
  const current = at === undefined ? undefined : (parts[at] as Exclude<DiffPart, string>)
  return (
    <div className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <p className="p-5 text-sm leading-7">
        {parts.map((part, i) => {
          if (typeof part === "string") return part
          if (i in picked) return <span key={i}>{picked[i] ? part.next : part.old}</span>
          return (
            // A button would drop the spaces at its ends and could not wrap, so this is a span.
            <span
              key={i}
              role="button"
              tabIndex={0}
              aria-pressed={at === i}
              aria-label={`Change "${part.old}" to "${part.next}"`}
              onClick={() => setAt(at === i ? undefined : i)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return
                event.preventDefault()
                setAt(at === i ? undefined : i)
              }}
              className={cn(
                "cursor-pointer rounded-sm box-decoration-clone outline-none hover:brightness-95 focus-visible:ring-2 focus-visible:ring-ring dark:hover:brightness-125",
                at === i && "ring-2 ring-foreground/25"
              )}
            >
              {part.old && <del className={cn("rounded-sm box-decoration-clone px-0.5 decoration-current/50", tones.red.soft)}>{part.old}</del>}
              {part.next && <ins className={cn("rounded-sm box-decoration-clone px-0.5 no-underline", tones.green.soft)}>{part.next}</ins>}
            </span>
          )
        })}
      </p>
      <div className="flex min-h-12 flex-wrap items-center gap-2 border-t border-border/70 px-4 py-2">
        {open.length === 0 ? (
          <>
            <span className="flex items-center gap-2">
              <Check aria-hidden className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              All settled
            </span>
            <SwankButton size="sm" variant="ghost" className="ml-auto" onClick={() => setPicked({})}>
              <Undo2 />
              Undo
            </SwankButton>
          </>
        ) : current && at !== undefined ? (
          <>
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{current.why ?? "Suggested change"}</span>
            <SwankButton size="sm" onClick={() => settle({ ...picked, [at]: false })}>
              Keep mine
            </SwankButton>
            <SwankButton size="sm" variant="primary" onClick={() => settle({ ...picked, [at]: true })}>
              Accept
            </SwankButton>
          </>
        ) : (
          <>
            <span className="mr-auto text-muted-foreground tabular-nums">{open.length} suggestions</span>
            <SwankButton size="sm" variant="ghost" onClick={() => all(false)}>
              Reject all
            </SwankButton>
            <SwankButton size="sm" onClick={() => all(true)}>
              Accept all
            </SwankButton>
          </>
        )}
      </div>
    </div>
  )
}
