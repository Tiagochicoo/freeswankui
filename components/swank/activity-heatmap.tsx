"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type ActivityHeatmapProps = {
  title: string
  /** One row per day, one number per column. */ rows: { label: string; values: number[] }[]
  columns: string[]
  format?: (value: number) => string
  className?: string
}

export function ActivityHeatmap({ title, rows, columns, format = String, className }: ActivityHeatmapProps) {
  const [at, setAt] = React.useState<[number, number]>()
  const max = Math.max(...rows.flatMap((row) => row.values))
  const peak = rows
    .flatMap((row) => row.values.map((value, c) => ({ row: row.label, column: columns[c], value })))
    .find((cell) => cell.value === max)!
  const cell = at ? { row: rows[at[0]].label, column: columns[at[1]], value: rows[at[0]].values[at[1]] } : peak
  return (
    <figure className={cn("w-full text-[11px]", className)}>
      <figcaption className="mb-3 flex items-baseline justify-between text-[13px]">
        <span className="font-semibold">{title}</span>
        <span aria-live="polite" className="text-muted-foreground tabular-nums">
          {!at && "Busiest: "}
          {cell.row} {cell.column}, {format(cell.value)}
        </span>
      </figcaption>
      <table className="w-full table-fixed border-separate border-spacing-0.5" onPointerLeave={() => setAt(undefined)}>
        <thead>
          <tr>
            <td className="w-9" />
            {columns.map((column, i) => (
              <th key={column} scope="col" className="overflow-visible font-normal whitespace-nowrap text-muted-foreground">
                {i % 3 === 0 ? column : <span className="sr-only">{column}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={row.label}>
              <th scope="row" className="text-left font-normal text-muted-foreground">
                {row.label}
              </th>
              {row.values.map((value, c) => (
                <td
                  key={c}
                  onPointerEnter={() => setAt([r, c])}
                  className={cn(
                    "h-6 rounded-[4px] bg-foreground/5 ring-foreground transition-shadow ring-inset",
                    at?.[0] === r && at[1] === c && "ring-1"
                  )}
                >
                  <span className="block size-full rounded-[4px] bg-blue-600 dark:bg-blue-500" style={{ opacity: (value / max) ** 1.3 }} />
                  <span className="sr-only">{format(value)}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
