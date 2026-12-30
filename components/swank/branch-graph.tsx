"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type BranchRow = {
  id: string
  /** Column of the dot, starting at 0. */ lane?: number
  /** Ids this row follows. The first is where it forks from, the rest merge in. */ parents?: string[]
  tone?: Tone
  /** Draws the row and its line faded and dashed. */ faded?: boolean
  /** Makes the dot pulse. */ live?: boolean
}
export type BranchGraphProps<Row extends BranchRow> = {
  label: string
  rows: Row[]
  renderRow: (row: Row) => React.ReactNode
  rowHeight?: number
  laneWidth?: number
  selected?: string
  onSelect?: (id: string) => void
  className?: string
}

export function BranchGraph<Row extends BranchRow>({
  label,
  rows,
  renderRow,
  rowHeight = 40,
  laneWidth = 18,
  selected,
  onSelect,
  className,
}: BranchGraphProps<Row>) {
  const at = new Map(rows.map((row, i) => [row.id, i]))
  const x = (row: BranchRow) => 10 + (row.lane ?? 0) * laneWidth
  const y = (i: number) => i * rowHeight + rowHeight / 2
  const width = 20 + Math.max(...rows.map((row) => row.lane ?? 0), 0) * laneWidth
  const bend = Math.min(rowHeight * 0.8, 30)
  const lines = rows.flatMap((row, i) =>
    (row.parents ?? []).flatMap((id, n) => {
      const from = at.get(id)
      if (from === undefined) return []
      const parent = rows[from]
      const [x1, y1, x2, y2] = [x(parent), y(from), x(row), y(i)]
      const d =
        x1 === x2
          ? `M${x1} ${y1}V${y2}`
          : n === 0
            ? `M${x1} ${y1}C${x1} ${y1 + bend * 0.6} ${x2} ${y1 + bend * 0.4} ${x2} ${y1 + bend}V${y2}`
            : `M${x1} ${y1}V${y2 - bend}C${x1} ${y2 - bend * 0.4} ${x2} ${y2 - bend * 0.6} ${x2} ${y2}`
      const owner = n === 0 ? row : parent
      return [{ key: `${id}-${row.id}`, d, tone: owner.tone ?? "blue", faded: row.faded || parent.faded }]
    })
  )
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <div className="relative">
        <svg aria-hidden width={width} height={rows.length * rowHeight} className="pointer-events-none absolute top-0 left-0 z-10">
          {lines.map((line) => (
            <path
              key={line.key}
              d={line.d}
              fill="none"
              strokeWidth="2"
              strokeDasharray={line.faded ? "3 3" : undefined}
              className={cn(tones[line.faded ? "gray" : line.tone].stroke, "transition-[stroke]")}
            />
          ))}
          {rows.map((row, i) => (
            <g
              key={row.id}
              className={cn(tones[row.faded ? "gray" : (row.tone ?? "blue")].stroke, tones[row.faded ? "gray" : (row.tone ?? "blue")].text)}
            >
              {row.live && (
                <circle cx={x(row)} cy={y(i)} r="7" strokeWidth="2" fill="none" className="animate-pulse opacity-40 motion-reduce:animate-none" />
              )}
              <circle cx={x(row)} cy={y(i)} r="4" strokeWidth="2" className={selected === row.id ? "fill-current" : "fill-card"} />
            </g>
          ))}
        </svg>
        <ol aria-label={label}>
          {rows.map((row) => (
            <li key={row.id} style={{ height: rowHeight, paddingLeft: width + 6 }} className={cn("flex items-center", row.faded && "text-muted-foreground")}>
              {onSelect ? (
                <button
                  type="button"
                  aria-pressed={selected === row.id}
                  onClick={() => onSelect(row.id)}
                  className="flex h-[calc(100%-4px)] w-full min-w-0 items-center rounded-lg px-2 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted"
                >
                  {renderRow(row)}
                </button>
              ) : (
                <div className="flex w-full min-w-0 items-center px-2">{renderRow(row)}</div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
