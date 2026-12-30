"use client"

import { Check, X } from "lucide-react"

import { Badge, type Tone } from "@/components/swank/badge"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type RuleColumn = { key: string; label: string; options: string[] }
export type RuleRow = { id: string; when: Record<string, string | undefined>; then: string; tone?: Tone }

export function RuleTable({
  columns,
  rows,
  test,
  onTestChange,
  onRowsChange,
  className,
}: {
  columns: RuleColumn[]
  rows: RuleRow[]
  test: Record<string, string>
  onTestChange: (test: Record<string, string>) => void
  onRowsChange?: (rows: RuleRow[]) => void
  className?: string
}) {
  const fits = (row: RuleRow, key: string) => !row.when[key] || row.when[key] === test[key]
  const hit = rows.find((row) => columns.every((column) => fits(row, column.key)))
  const pick =
    "field-sizing-content h-7 min-w-0 cursor-pointer rounded-md bg-transparent px-1.5 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
  const [box, room] = useWidth<HTMLDivElement>()
  const tight = room > 0 && room < 480
  const choice = (row: RuleRow, i: number, column: RuleColumn) => (
    <select
      aria-label={`${column.label} in rule ${i + 1}`}
      disabled={!onRowsChange}
      value={row.when[column.key] ?? ""}
      onChange={(event) =>
        onRowsChange?.(
          rows.map((other) => (other === row ? { ...row, when: { ...row.when, [column.key]: event.target.value || undefined } } : other))
        )
      }
      className={cn(pick, !row.when[column.key] && "text-muted-foreground")}
    >
      <option value="">Any</option>
      {column.options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  )
  const mark = (row: RuleRow, column: RuleColumn) =>
    row.when[column.key] &&
    (fits(row, column.key) ? (
      <Check aria-label="fits" className="size-3 text-emerald-600 dark:text-emerald-400" />
    ) : (
      <X aria-label="does not fit" className="size-3 text-muted-foreground/70" />
    ))
  return (
    <div ref={box} className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border/70 bg-muted/40 px-4 py-3">
        <span className="font-medium">Try a case</span>
        {columns.map((column) => (
          <label key={column.key} className="flex items-center gap-1.5 text-muted-foreground">
            {column.label}
            <select
              value={test[column.key]}
              onChange={(event) => onTestChange({ ...test, [column.key]: event.target.value })}
              className="field-sizing-content h-7 rounded-lg bg-background px-2 text-foreground ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {column.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ))}
        <span aria-live="polite" className="ml-auto">
          {hit ? <Badge tone={hit.tone ?? "blue"}>{hit.then}</Badge> : <Badge>No rule fits</Badge>}
        </span>
      </div>
      {tight ? (
        <ol>
          {rows.map((row, i) => (
            <li
              key={row.id}
              aria-current={row === hit || undefined}
              className={cn("border-t border-border/70 px-4 py-3 transition-colors first:border-t-0", row === hit && "bg-brand-500/8")}
            >
              <p className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground tabular-nums">Rule {i + 1}</span>
                <Badge tone={row.tone ?? "blue"}>{row.then}</Badge>
              </p>
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                {columns.map((column) => (
                  <label key={column.key} className="min-w-0">
                    <span className="block text-[11px] text-muted-foreground">{column.label}</span>
                    <span className="-ml-1.5 flex items-center gap-0.5">
                      {choice(row, i, column)}
                      {mark(row, column)}
                    </span>
                  </label>
                ))}
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-muted-foreground">
              <th className="w-10 py-2.5 pl-4 font-normal">#</th>
              {columns.map((column) => (
                <th key={column.key} className="px-2.5 font-normal">
                  {column.label}
                </th>
              ))}
              <th className="px-2.5 font-normal">Then</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.id}
                aria-current={row === hit || undefined}
                className={cn("border-t border-border/70 transition-colors", row === hit && "bg-brand-500/8")}
              >
                <td className="h-11 pl-4 text-muted-foreground tabular-nums">{i + 1}</td>
                {columns.map((column) => (
                  <td key={column.key} className="px-1">
                    <span className="flex items-center gap-1">
                      {choice(row, i, column)}
                      {mark(row, column)}
                    </span>
                  </td>
                ))}
                <td className="px-2.5">
                  <Badge tone={row.tone ?? "blue"}>{row.then}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
