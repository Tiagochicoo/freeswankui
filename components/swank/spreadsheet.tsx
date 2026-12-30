"use client"

import * as React from "react"


import { cn } from "@/lib/utils"

export type SpreadsheetProps = {
  label: string
  columns: string[]
  rows: string[][]
  onRowsChange: (rows: string[][]) => void
  /** Return classes for a cell, for example to mark a change. */
  cellClass?: (row: number, column: number, value: string) => string | undefined
  /** Columns that line up to the right. */
  numeric?: number[]
  readOnly?: boolean
  className?: string
}

/** Arrow keys move, Shift extends, Enter edits, Cmd or Ctrl C, V and Z work. */
export function Spreadsheet({ label, columns, rows, onRowsChange, cellClass, numeric = [], readOnly, className }: SpreadsheetProps) {
  const table = React.useRef<HTMLTableElement>(null)
  const history = React.useRef<string[][][]>([])
  const [anchor, setAnchor] = React.useState<[number, number]>([0, 0])
  const [head, setHead] = React.useState<[number, number]>([0, 0])
  const [draft, setDraft] = React.useState<string>()
  const [[r1, r2], [c1, c2]] = [0, 1].map((i) => [Math.min(anchor[i], head[i]), Math.max(anchor[i], head[i])])
  const inside = (r: number, c: number) => r >= r1 && r <= r2 && c >= c1 && c <= c2
  const write = (edit: (copy: string[][]) => void) => {
    if (readOnly) return
    history.current.push(rows)
    const copy = rows.map((row) => [...row])
    edit(copy)
    onRowsChange(copy)
  }
  const go = (r: number, c: number, extend = false) => {
    const next: [number, number] = [Math.max(0, Math.min(rows.length - 1, r)), Math.max(0, Math.min(columns.length - 1, c))]
    setHead(next)
    if (!extend) setAnchor(next)
  }
  const commit = (r = 0, c = 0) => {
    if (draft !== undefined && draft !== rows[head[0]][head[1]])
      write((copy) => {
        copy[head[0]][head[1]] = draft
      })
    setDraft(undefined)
    if (r || c) go(head[0] + r, head[1] + c)
    table.current?.focus()
  }
  const chosen = rows.slice(r1, r2 + 1).map((row) => row.slice(c1, c2 + 1))
  const numbers = chosen
    .flat()
    .map((value) => Number(value.replace(/[$,%]/g, "")))
    .filter((n, i) => chosen.flat()[i].trim() !== "" && Number.isFinite(n))
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (draft !== undefined) return
    const command = event.metaKey || event.ctrlKey
    const moves: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }
    if (moves[event.key]) go(head[0] + moves[event.key][0], head[1] + moves[event.key][1], event.shiftKey)
    else if (command && event.key === "z") {
      const old = history.current.pop()
      if (old) onRowsChange(old)
    } else if (command && event.key === "a") {
      setAnchor([0, 0])
      setHead([rows.length - 1, columns.length - 1])
    } else if (command) return
    else if (event.key === "Enter" && !readOnly) setDraft(rows[head[0]][head[1]])
    else if (event.key === "Backspace" || event.key === "Delete")
      write((copy) => {
        for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) copy[r][c] = ""
      })
    else if (event.key.length === 1 && !readOnly) setDraft(event.key)
    else return
    event.preventDefault()
  }
  return (
    <div className={cn("w-full min-w-0 text-xs", className)}>
      <div className="overflow-auto">
        <table
          ref={table}
          tabIndex={0}
          role="grid"
          aria-label={label}
          onKeyDown={onKeyDown}
          onCopy={(event) => {
            if (draft !== undefined) return
            event.preventDefault()
            event.clipboardData.setData("text/plain", chosen.map((row) => row.join("\t")).join("\n"))
          }}
          onPaste={(event) => {
            if (draft !== undefined) return
            event.preventDefault()
            const grid = event.clipboardData
              .getData("text/plain")
              .trimEnd()
              .split("\n")
              .map((row) => row.split("\t"))
            write((copy) =>
              grid.forEach((row, r) =>
                row.forEach((value, c) => {
                  if (copy[r1 + r]?.[c1 + c] !== undefined) copy[r1 + r][c1 + c] = value
                })
              )
            )
          }}
          className="w-full border-separate border-spacing-0 outline-none select-none"
        >
          <thead>
            <tr className="bg-muted/60 text-muted-foreground">
              <th className="w-9 border-r border-b border-border/70" />
              {columns.map((column, c) => (
                <th
                  key={column}
                  scope="col"
                  className={cn(
                    "h-7 border-r border-b border-border/70 px-2 text-left font-medium whitespace-nowrap",
                    numeric.includes(c) && "text-right",
                    c >= c1 && c <= c2 && "text-foreground"
                  )}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                <th
                  scope="row"
                  className={cn(
                    "border-r border-b border-border/70 bg-muted/60 text-center text-[11px] font-normal text-muted-foreground tabular-nums",
                    r >= r1 && r <= r2 && "text-foreground"
                  )}
                >
                  {r + 1}
                </th>
                {row.map((value, c) => {
                  const active = head[0] === r && head[1] === c
                  return (
                    <td
                      key={c}
                      aria-selected={inside(r, c)}
                      onPointerDown={(event) => {
                        if (draft !== undefined) commit()
                        go(r, c, event.shiftKey)
                      }}
                      onPointerEnter={(event) => event.buttons === 1 && go(r, c, true)}
                      onDoubleClick={() => !readOnly && setDraft(value)}
                      className={cn(
                        "relative h-7 min-w-20 border-r border-b border-border/70 px-2 whitespace-nowrap",
                        numeric.includes(c) && "text-right tabular-nums",
                        cellClass?.(r, c, value),
                        inside(r, c) && !active && "bg-blue-500/10",
                        active && "z-10 outline-2 -outline-offset-1 outline-blue-600 dark:outline-blue-400"
                      )}
                    >
                      {active && draft !== undefined ? (
                        <input
                          autoFocus
                          aria-label={`${columns[c]}, row ${r + 1}`}
                          value={draft}
                          onChange={(event) => setDraft(event.target.value)}
                          onBlur={() => commit()}
                          onKeyDown={(event) => {
                            if (event.key === "Enter") commit(1)
                            else if (event.key === "Tab") {
                              event.preventDefault()
                              commit(0, 1)
                            } else if (event.key === "Escape") {
                              setDraft(undefined)
                              table.current?.focus()
                            }
                          }}
                          className="absolute inset-0 bg-background px-2 outline-none"
                        />
                      ) : (
                        value
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p aria-live="polite" className="flex h-7 items-center justify-end gap-4 px-2 text-muted-foreground tabular-nums">
        {numbers.length > 1 && (
          <>
            <span>Sum {numbers.reduce((a, b) => a + b, 0).toLocaleString("en-US")}</span>
            <span>Average {(numbers.reduce((a, b) => a + b, 0) / numbers.length).toLocaleString("en-US", { maximumFractionDigits: 1 })}</span>
          </>
        )}
        <span>{chosen.flat().length} selected</span>
      </p>
    </div>
  )
}
