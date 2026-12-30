"use client"

import * as React from "react"
import { Check, Gavel, Trophy } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { FlowCanvas } from "@/components/swank/flow-canvas"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type BracketMatch = { a: string; b: string; scoreA?: number; scoreB?: number; why?: string }

export function DraftKnockout({
  rounds,
  className,
}: {
  /** First round first. Every round has half as many matches. */ rounds: BracketMatch[][]
  className?: string
}) {
  const [picked, setPicked] = React.useState("0-0")
  const [r, m] = picked.split("-").map(Number)
  const match = rounds[r][m]
  const names = ["Final", "Semi-finals", "Quarter-finals"]
  const width = (rounds.length - 1) * 240 + 188
  const [box, room] = useWidth<HTMLDivElement>()
  const tight = room > 0 && room < width * 0.72
  const [col, span] = tight ? [Math.max(118, (room + 14) / rounds.length), Math.max(118, (room + 14) / rounds.length) * rounds.length - 14] : [240, width]
  const nodes = rounds.flatMap((round, x) =>
    round.map((item, i) => ({
      id: `${x}-${i}`,
      x: x * 240 + 4,
      y: (i + 0.5) * ((rounds[0].length * 92) / round.length) - 36 + 4,
      width: 180,
      height: 72,
      item,
    }))
  )
  const last = rounds.at(-1)![0]
  const winner = last.scoreA !== undefined ? (last.scoreA >= last.scoreB! ? last.a : last.b) : undefined
  return (
    <div ref={box} className={cn("w-full text-[13px]", className)}>
      <div className="relative mx-auto mb-3 h-4 text-xs text-muted-foreground" style={{ maxWidth: span }}>
        {rounds.map((_, i) => (
          <span key={i} className="absolute" style={{ left: `${((i * col + (tight ? 0 : 4)) / span) * 100}%` }}>
            {names[rounds.length - 1 - i] ?? `Round ${i + 1}`}
          </span>
        ))}
      </div>
      <FlowCanvas
        label="Bracket"
        className="w-full"
        width={width}
        height={rounds[0].length * 92 + 4}
        compact={{
          width: span,
          height: rounds[0].length * 92 + 4,
          at: Object.fromEntries(nodes.map((node) => [node.id, { x: Number(node.id.split("-")[0]) * col + 1, y: node.y, width: col - 18 }])),
        }}
        nodes={nodes}
        edges={rounds
          .slice(0, -1)
          .flatMap((round, x) => round.map((_, i) => ({ from: `${x}-${i}`, to: `${x + 1}-${Math.floor(i / 2)}`, tone: "gray" as const })))}
        renderNode={({ id, item }) => (
          <button
            type="button"
            aria-pressed={picked === id}
            onClick={() => setPicked(id)}
            className="block h-18 w-full overflow-hidden rounded-xl bg-card text-left shadow-xs ring-1 ring-border/70 outline-none hover:ring-foreground/30 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-brand-500"
          >
            {(
              [
                [item.a, item.scoreA, item.scoreB],
                [item.b, item.scoreB, item.scoreA],
              ] as const
            ).map(([name, score, other], i) => {
              const won = score !== undefined && score >= other!
              return (
                <span
                  key={i}
                  className={cn(
                    "flex h-9 items-center first:border-b first:border-border/70",
                    tight ? "gap-1 px-2 text-xs" : "gap-2 px-3",
                    won ? "font-medium" : score !== undefined && "text-muted-foreground"
                  )}
                >
                  <span className="min-w-0 flex-1 truncate">{name}</span>
                  {won && <Check aria-label="Won" className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />}
                  <span className="tabular-nums">{score ?? "–"}</span>
                </span>
              )
            })}
          </button>
        )}
      />
      <p
        key={picked}
        className="mt-4 flex min-h-11 items-center gap-2.5 rounded-xl bg-muted/60 px-3 py-2 leading-5 transition-opacity duration-300 starting:opacity-0"
      >
        <Gavel aria-hidden className="size-4 shrink-0 text-muted-foreground" />
        {match.why ?? "Still being judged"}
        {winner && picked === `${rounds.length - 1}-0` && (
          <Badge tone="green" className="ml-auto">
            <Trophy />
            {winner}
          </Badge>
        )}
      </p>
    </div>
  )
}
