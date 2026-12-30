"use client"

import * as React from "react"
import { Plus } from "lucide-react"

import { cn } from "@/lib/utils"

export type SpreadsheetProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  columns: string[]
  rows: string[][]
  onRowsChange: (rows: string[][]) => void
  /** Return classes for a cell, for example to mark a change. */
  cellClass?: (row: number, column: number, value: string) => string | undefined
  /** Columns that line up to the right. */
  numeric?: number[]
  readOnly?: boolean
  /** Adds a button for a new row, and lets a paste run past the last one. */
  canAddRows?: boolean
}

type Spot = [row: number, column: number]
const toNumber = (value: string) => (value.trim() ? Number(value.replace(/[$€£,%\s]/g, "")) : NaN)
const round = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: 2 })

/** Arrow keys move, Shift extends, Enter or F2 edits, Tab goes on. Cmd or Ctrl with C, X, V, Z and Y work. */
export function Spreadsheet({
  label,
  columns,
  rows,
  onRowsChange,
  cellClass,
  numeric = [],
  readOnly,
  canAddRows,
  className,
  ...props
}: SpreadsheetProps) {
  const id = React.useId()
  const table = React.useRef<HTMLTableElement>(null)
  const undo = React.useRef<string[][][]>([])
  const redo = React.useRef<string[][][]>([])
  const [wantedAnchor, setAnchor] = React.useState<Spot>([0, 0])
  const [wantedHead, setHead] = React.useState<Spot>([0, 0])
  const [draft, setDraft] = React.useState<string>()
  // Closing the field also blurs it, which must not save a second time.
  const editing = React.useRef(false)
  // Rows can go away from outside, so the selection never points past the end.
  const keep = ([r, c]: Spot): Spot => [Math.max(0, Math.min(rows.length - 1, r)), Math.max(0, Math.min(columns.length - 1, c))]
  const [anchor, head] = [keep(wantedAnchor), keep(wantedHead)]
  const [[r1, r2], [c1, c2]] = [0, 1].map((i) => [Math.min(anchor[i], head[i]), Math.max(anchor[i], head[i])])
  const inside = (r: number, c: number) => r >= r1 && r <= r2 && c >= c1 && c <= c2
  const single = r1 === r2 && c1 === c2
  const at = (r: number, c: number) => rows[r]?.[c] ?? ""

  React.useEffect(() => {
    // Only when the person moves, not when the page first shows it.
    if (table.current?.contains(document.activeElement))
      table.current.querySelector(`[data-cell="${head[0]}-${head[1]}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [head[0], head[1]])

  const write = (edit: (copy: string[][]) => void) => {
    if (readOnly) return
    undo.current.push(rows)
    redo.current = []
    const copy = rows.map((row) => [...row])
    edit(copy)
    onRowsChange(copy)
  }
  const travel = (from: React.RefObject<string[][][]>, to: React.RefObject<string[][][]>) => {
    const next = from.current.pop()
    if (readOnly || !next) return
    to.current.push(rows)
    onRowsChange(next)
  }
  const go = (r: number, c: number, extend = false) => {
    const next = keep([r, c])
    setHead(next)
    if (!extend) setAnchor(next)
  }
  const edit = (value: string) => {
    if (readOnly || !rows.length) return
    setAnchor(head)
    setDraft(value)
    editing.current = true
  }
  const commit = (move?: Spot) => {
    if (!editing.current) return
    editing.current = false
    if (draft !== undefined && draft !== at(...head))
      write((copy) => {
        copy[head[0]][head[1]] = draft
      })
    setDraft(undefined)
    if (!move) return
    go(head[0] + move[0], head[1] + move[1])
    table.current?.focus()
  }
  /** The next cell in reading order, or the one before it. */
  const along = (back: boolean): Spot => {
    const n = Math.max(0, Math.min(rows.length * columns.length - 1, head[0] * columns.length + head[1] + (back ? -1 : 1)))
    return [Math.floor(n / columns.length), n % columns.length]
  }
  const addRow = () => {
    write((copy) => copy.push(columns.map(() => "")))
    setAnchor([rows.length, 0])
    setHead([rows.length, 0])
    table.current?.focus()
  }
  const clear = () =>
    write((copy) => {
      for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) copy[r][c] = ""
    })
  const chosen = rows.slice(r1, r2 + 1).map((row) => row.slice(c1, c2 + 1))
  const numbers = chosen.flat().map(toNumber).filter(Number.isFinite)

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (draft !== undefined || !rows.length) return
    const command = event.metaKey || event.ctrlKey
    const key = event.key
    const moves: Record<string, Spot> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }
    if (moves[key]) {
      // With Cmd or Ctrl, jump to the edge.
      const far = command ? 1e6 : 1
      go(head[0] + moves[key][0] * far, head[1] + moves[key][1] * far, event.shiftKey)
    } else if (key === "Home") go(command ? 0 : head[0], 0, event.shiftKey)
    else if (key === "End") go(command ? rows.length - 1 : head[0], columns.length - 1, event.shiftKey)
    else if (key === "PageDown" || key === "PageUp") go(head[0] + (key === "PageDown" ? 10 : -10), head[1], event.shiftKey)
    else if (key === "Tab") {
      // At either end Tab leaves the sheet, so the keyboard is never stuck in it.
      const next = along(event.shiftKey)
      if (next[0] === head[0] && next[1] === head[1]) return
      go(...next)
    } else if (command && key.toLowerCase() === "z") travel(...((event.shiftKey ? [redo, undo] : [undo, redo]) as [typeof undo, typeof redo]))
    else if (command && key.toLowerCase() === "y") travel(redo, undo)
    else if (command && key.toLowerCase() === "a") {
      setAnchor([0, 0])
      setHead([rows.length - 1, columns.length - 1])
    } else if (command || event.altKey) return
    else if (key === "Escape") setAnchor(head)
    else if (key === "Enter" || key === "F2") edit(at(...head))
    else if (key === "Backspace" || key === "Delete") clear()
    else if (key.length === 1) edit(key)
    else return
    event.preventDefault()
  }
  const copyOut = (event: React.ClipboardEvent) => {
    if (draft !== undefined) return false
    event.preventDefault()
    event.clipboardData.setData("text/plain", chosen.map((row) => row.join("\t")).join("\n"))
    return true
  }
  const line = "border-r border-b border-border/70"
  const title = "bg-[color-mix(in_oklab,var(--muted)_65%,var(--card))] text-muted-foreground transition-colors"
  const lit = "bg-[color-mix(in_oklab,var(--color-blue-500)_14%,var(--card))] text-foreground"

  return (
    <div className={cn("flex w-full min-w-0 flex-col text-xs", className)} {...props}>
      <div className="min-h-0 flex-1 overflow-auto [scrollbar-width:thin]">
        <table
          ref={table}
          tabIndex={0}
          role="grid"
          aria-label={label}
          aria-multiselectable
          aria-readonly={readOnly}
          aria-rowcount={rows.length + 1}
          aria-activedescendant={rows.length ? `${id}-${head[0]}-${head[1]}` : undefined}
          onKeyDown={onKeyDown}
          onCopy={copyOut}
          onCut={(event) => copyOut(event) && clear()}
          onPaste={(event) => {
            if (draft !== undefined) return
            event.preventDefault()
            const grid = event.clipboardData
              .getData("text/plain")
              .replace(/\r/g, "")
              .replace(/\n$/, "")
              .split("\n")
              .map((row) => row.split("\t"))
            write((copy) => {
              // One value fills the whole selection.
              if (grid.length === 1 && grid[0].length === 1) {
                for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) if (copy[r]) copy[r][c] = grid[0][0]
                return
              }
              if (canAddRows) while (copy.length < r1 + grid.length) copy.push(columns.map(() => ""))
              grid.forEach((row, r) =>
                row.forEach((value, c) => {
                  if (copy[r1 + r] && c1 + c < columns.length) copy[r1 + r][c1 + c] = value
                })
              )
            })
            if (grid.length > 1 || grid[0].length > 1) {
              const end = canAddRows ? Infinity : rows.length - 1
              setAnchor([r1, c1])
              setHead([Math.min(end, r1 + grid.length - 1), Math.min(columns.length - 1, c1 + grid[0].length - 1)])
            }
          }}
          className="group/sheet w-full border-separate border-spacing-0 outline-none select-none"
        >
          <thead>
            <tr>
              <td className={cn("sticky top-0 left-0 z-30 w-10 min-w-10", line, title)} />
              {columns.map((column, c) => (
                <th
                  key={c}
                  scope="col"
                  onPointerDown={(event) => {
                    setAnchor([0, event.shiftKey ? anchor[1] : c])
                    setHead([rows.length - 1, c])
                  }}
                  className={cn(
                    "sticky top-0 z-20 h-8 cursor-pointer px-2.5 text-left font-medium whitespace-nowrap",
                    line,
                    title,
                    numeric.includes(c) && "text-right",
                    rows.length > 0 && c >= c1 && c <= c2 && lit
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
                  onPointerDown={(event) => {
                    setAnchor([event.shiftKey ? anchor[0] : r, 0])
                    setHead([r, columns.length - 1])
                  }}
                  className={cn(
                    "sticky left-0 z-20 cursor-pointer text-center text-[11px] font-normal tabular-nums",
                    line,
                    title,
                    r >= r1 && r <= r2 && lit
                  )}
                >
                  {r + 1}
                </th>
                {columns.map((_, c) => {
                  const value = row[c] ?? ""
                  const active = head[0] === r && head[1] === c
                  const within = inside(r, c)
                  // A blue frame around the whole selection, drawn by the cells on its edge.
                  const edge = within && [
                    r === r1 && "inset 0 1.5px 0 var(--edge)",
                    r === r2 && "inset 0 -1.5px 0 var(--edge)",
                    c === c1 && "inset 1.5px 0 0 var(--edge)",
                    c === c2 && "inset -1.5px 0 0 var(--edge)",
                  ]
                  return (
                    <td
                      key={c}
                      id={`${id}-${r}-${c}`}
                      data-cell={`${r}-${c}`}
                      role="gridcell"
                      aria-selected={within}
                      onPointerDown={(event) => {
                        if (active && draft !== undefined) return
                        if (draft !== undefined) commit()
                        go(r, c, event.shiftKey)
                      }}
                      onPointerEnter={(event) => event.buttons === 1 && draft === undefined && event.pointerType === "mouse" && go(r, c, true)}
                      onDoubleClick={() => edit(value)}
                      className={cn(
                        "relative h-8 min-w-20 scroll-mt-9 scroll-ml-11 px-2.5 whitespace-nowrap [--edge:var(--color-blue-600)] dark:[--edge:var(--color-blue-400)]",
                        line,
                        numeric.includes(c) && "text-right tabular-nums",
                        cellClass?.(r, c, value),
                        within && !single && !active && "bg-blue-500/10"
                      )}
                      style={edge ? { boxShadow: edge.filter(Boolean).join(", ") || undefined } : undefined}
                    >
                      {active && draft !== undefined ? (
                        <input
                          autoFocus
                          aria-label={`${columns[c]}, row ${r + 1}`}
                          value={draft}
                          onChange={(event) => setDraft(event.target.value)}
                          onBlur={() => commit()}
                          onKeyDown={(event) => {
                            event.stopPropagation()
                            if (event.key === "Enter") commit([event.shiftKey ? -1 : 1, 0])
                            else if (event.key === "Tab") {
                              event.preventDefault()
                              const next = along(event.shiftKey)
                              commit([next[0] - head[0], next[1] - head[1]])
                            } else if (event.key === "Escape") {
                              editing.current = false
                              setDraft(undefined)
                              table.current?.focus()
                            }
                          }}
                          className="absolute inset-0 z-10 w-full bg-card px-2.5 text-inherit shadow-[0_4px_16px_-4px_rgb(0_0_0/0.25)] ring-[1.5px] ring-(--edge) outline-none"
                        />
                      ) : (
                        value
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={columns.length + 1} className="h-28 text-center text-muted-foreground">
                  No rows yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex min-h-9 shrink-0 items-center gap-4 px-2.5 text-muted-foreground tabular-nums">
        {canAddRows && !readOnly && (
          <button
            type="button"
            onClick={addRow}
            className="-ml-1 flex h-7 items-center gap-1.5 rounded-md px-1.5 font-medium outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Plus aria-hidden className="size-3.5" />
            Row
          </button>
        )}
        {rows.length > 0 && (
          <span className="truncate">{single ? `${columns[head[1]]}, row ${head[0] + 1}` : `${r2 - r1 + 1} by ${c2 - c1 + 1} cells`}</span>
        )}
        {numbers.length > 1 && (
          <span aria-live="polite" className="ml-auto flex gap-4 whitespace-nowrap">
            {[
              ["Average", numbers.reduce((a, b) => a + b, 0) / numbers.length],
              ["Sum", numbers.reduce((a, b) => a + b, 0)],
            ].map(([name, value]) => (
              <span key={name} className={cn(name === "Average" && "max-sm:hidden")}>
                {name} <span className="font-medium text-foreground">{round(Number(value))}</span>
              </span>
            ))}
          </span>
        )}
      </div>
    </div>
  )
}
