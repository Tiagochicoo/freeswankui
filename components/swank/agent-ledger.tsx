"use client"

import * as React from "react"
import { Lock, Undo2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export type LedgerEntry = {
  id: string
  text: string
  system: string
  time: string
  /** Entries that must be undone too. */ needs?: string[]
  /** Cannot be taken back. */ final?: boolean
}

export function AgentLedger({ entries, onUndo, className }: { entries: LedgerEntry[]; onUndo?: (ids: string[]) => void; className?: string }) {
  const [undone, setUndone] = React.useState<string[]>([])
  const [over, setOver] = React.useState<string>()
  const chain = (id: string): string[] => [id, ...entries.filter((entry) => entry.needs?.includes(id)).flatMap((entry) => chain(entry.id))]
  const marked = over ? chain(over).filter((id) => !undone.includes(id)) : []
  const blocked = (id: string) => chain(id).some((other) => entries.find((entry) => entry.id === other)?.final && !undone.includes(other))
  return (
    <Card
      className={className}
      title="Changes"
      description={
        marked.length > 1 ? `Undoing this takes back ${marked.length} changes` : `${entries.length - undone.length} changes still in place`
      }
    >
      <ul onMouseLeave={() => setOver(undefined)}>
        {entries.map((entry) => {
          const gone = undone.includes(entry.id)
          const stuck = blocked(entry.id)
          return (
            <li
              key={entry.id}
              className={cn(
                "-mx-2 flex min-h-11 items-center gap-3 rounded-lg px-2 transition-colors",
                marked.includes(entry.id) && (entry.final ? "bg-amber-500/12" : "bg-red-500/8")
              )}
            >
              <time className="w-9 text-xs text-muted-foreground tabular-nums">{entry.time}</time>
              <span className="min-w-0 flex-1">
                <span className={cn("block truncate", gone && "text-muted-foreground line-through")}>{entry.text}</span>
                <span className="block text-xs text-muted-foreground">
                  {entry.system}
                  {entry.final && ", cannot be undone"}
                </span>
              </span>
              {gone ? (
                <span className="text-xs text-muted-foreground">Undone</span>
              ) : entry.final ? (
                <Lock aria-label="Cannot be undone" className="size-3.5 text-muted-foreground" />
              ) : (
                <SwankButton
                  size="sm"
                  variant="ghost"
                  disabled={stuck}
                  title={stuck ? "Something final builds on this" : undefined}
                  onMouseEnter={() => setOver(entry.id)}
                  onFocus={() => setOver(entry.id)}
                  onBlur={() => setOver(undefined)}
                  onClick={() => {
                    const ids = chain(entry.id)
                    setUndone([...undone, ...ids])
                    setOver(undefined)
                    onUndo?.(ids)
                  }}
                >
                  <Undo2 />
                  Undo
                </SwankButton>
              )}
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
