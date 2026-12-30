"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, Minus, Plus } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { Card } from "@/components/swank/card"
import { IconButton } from "@/components/swank/icon-button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type RankedChunk = { id: string; text: string; source: string; /** 0 to 1 */ similarity: number; /** 0 to 1 */ relevance: number }

export function ScoreCutoff({
  query,
  chunks,
  keep: first = 3,
  className,
}: {
  query: string
  chunks: RankedChunk[]
  /** Chunks the model reads. */ keep?: number
  className?: string
}) {
  const [by, setBy] = React.useState<"Search" | "Reranked">("Reranked")
  const [keep, setKeep] = React.useState(first)
  const score = (chunk: RankedChunk) => (by === "Search" ? chunk.similarity : chunk.relevance)
  const sorted = chunks.toSorted((a, b) => score(b) - score(a))
  const old = chunks.toSorted((a, b) => b.similarity - a.similarity)
  const row = 58
  return (
    <Card
      className={className}
      title={query}
      description={`The model reads ${keep} of ${chunks.length}`}
      action={<SegmentedControl label="Order" options={["Search", "Reranked"]} value={by} onValueChange={setBy} />}
    >
      <ol className="relative" style={{ height: chunks.length * row + 28 }}>
        {chunks.map((chunk) => {
          const at = sorted.indexOf(chunk)
          const moved = old.indexOf(chunk) - at
          const read = at < keep
          return (
            <li
              key={chunk.id}
              className={cn(
                "absolute inset-x-0 flex h-[52px] items-center gap-3 rounded-xl px-3 ring-1 ring-border/70 transition-[translate,opacity] duration-450 ease-out ring-inset motion-reduce:transition-none",
                !read && "opacity-70"
              )}
              style={{ translate: `0 ${at * row + (read ? 0 : 28)}px` }}
            >
              <span className="w-3 text-xs text-muted-foreground tabular-nums">{at + 1}</span>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 leading-4">{chunk.text}</p>
                <p className="truncate text-xs leading-4 text-muted-foreground">{chunk.source}</p>
              </div>
              {by === "Reranked" && moved !== 0 && (
                <span className={cn("flex items-center text-xs tabular-nums", tones[moved > 0 ? "green" : "red"].text)}>
                  {moved > 0 ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
                  {Math.abs(moved)}
                </span>
              )}
              <span className="w-8 text-right text-xs tabular-nums">{score(chunk).toFixed(2)}</span>
            </li>
          )
        })}
        <li
          className="absolute inset-x-0 flex h-6 items-center gap-2 text-xs text-muted-foreground transition-[translate] duration-300"
          style={{ translate: `0 ${keep * row}px` }}
        >
          <span className="h-px flex-1 border-t border-dashed border-foreground/40" />
          <IconButton small label="Read one less" disabled={keep <= 1} onClick={() => setKeep(keep - 1)}>
            <Minus />
          </IconButton>
          Cut off here
          <IconButton small label="Read one more" disabled={keep >= chunks.length} onClick={() => setKeep(keep + 1)}>
            <Plus />
          </IconButton>
          <span className="h-px flex-1 border-t border-dashed border-foreground/40" />
        </li>
      </ol>
    </Card>
  )
}
