"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, Check, ChevronLeft, ChevronRight, ChevronsUpDown, Minus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { cn } from "@/lib/utils"

export type Column<Row> = {
  id: string
  header: string
  cell: (row: Row) => React.ReactNode
  /** Add this to make the column sortable. */
  sortValue?: (row: Row) => string | number
  /** Shown before the header text. */
  icon?: React.ReactNode
  /** Numbers read best at the end. */
  align?: "start" | "end"
  className?: string
}

export type DataTableProps<Row> = {
  label: string
  rows: Row[]
  columns: Column<Row>[]
  getRowId: (row: Row) => string
  getRowLabel: (row: Row) => string
  noun?: string
  selected: ReadonlySet<string>
  onSelectedChange: (selected: Set<string>) => void
  /** Rows per page to start with. */
  defaultPageSize?: (typeof pageSizes)[number]
  /** Shown when there are no rows. */
  empty?: React.ReactNode
  className?: string
}

const pageSizes = ["10", "15", "25"] as const

/** Sorting, selection and paging. Filter the rows before you pass them in. */
export function DataTable<Row>({
  label,
  rows,
  columns,
  getRowId,
  getRowLabel,
  noun = "rows",
  selected,
  onSelectedChange,
  defaultPageSize = "15",
  empty = "Nothing matches these filters.",
  className,
}: DataTableProps<Row>) {
  const [sort, setSort] = React.useState<{ id: string; desc: boolean } | null>(null)
  const [size, setSize] = React.useState<(typeof pageSizes)[number]>(defaultPageSize)
  const [wantedPage, setPage] = React.useState(0)

  const sorted = React.useMemo(() => {
    const value = columns.find((column) => column.id === sort?.id)?.sortValue
    if (!sort || !value) return rows
    return [...rows].sort((a, b) => {
      const [x, y] = [value(a), value(b)]
      return (x < y ? -1 : x > y ? 1 : 0) * (sort.desc ? -1 : 1)
    })
  }, [rows, columns, sort])

  const pageCount = Math.max(1, Math.ceil(rows.length / Number(size)))
  const page = Math.min(wantedPage, pageCount - 1)
  const start = page * Number(size)
  const visible = sorted.slice(start, start + Number(size))
  const allChecked = visible.length > 0 && visible.every((row) => selected.has(getRowId(row)))
  const someChecked = !allChecked && visible.some((row) => selected.has(getRowId(row)))

  const setChecked = (targets: Row[], checked: boolean) => {
    const next = new Set(selected)
    for (const row of targets) {
      if (checked) next.add(getRowId(row))
      else next.delete(getRowId(row))
    }
    onSelectedChange(next)
  }

  const firstPage = Math.max(0, Math.min(page - 2, pageCount - 5))
  const pages = Array.from({ length: Math.min(5, pageCount) }, (_, i) => firstPage + i)

  return (
    <div className={className}>
      <div className="overflow-x-auto rounded-2xl bg-card shadow-xs ring-1 ring-border/70">
        <table aria-label={label} className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border/70 bg-muted/50 text-muted-foreground">
              <th scope="col" className="w-10 pl-4">
                <Checkbox
                  label="Select all on this page"
                  checked={allChecked}
                  indeterminate={someChecked}
                  onChange={(checked) => setChecked(visible, checked)}
                />
              </th>
              {columns.map((column) => {
                const direction = sort?.id === column.id ? (sort.desc ? "descending" : "ascending") : undefined
                const Icon = direction ? (sort?.desc ? ArrowDown : ArrowUp) : ChevronsUpDown
                return (
                  <th
                    key={column.id}
                    scope="col"
                    aria-sort={direction}
                    className={cn("h-10 px-3 font-normal whitespace-nowrap", column.align === "end" && "text-right", column.className)}
                  >
                    {column.sortValue ? (
                      <button
                        type="button"
                        onClick={() => setSort({ id: column.id, desc: direction === "ascending" })}
                        className={cn(
                          "group -mx-1 inline-flex items-center gap-1.5 rounded px-1 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                          direction && "text-foreground"
                        )}
                      >
                        <Heading column={column} />
                        <Icon aria-hidden className={cn("size-3", !direction && "opacity-50 group-hover:opacity-100")} />
                      </button>
                    ) : (
                      <Heading column={column} />
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => {
              const id = getRowId(row)
              const checked = selected.has(id)
              return (
                <tr key={id} className={cn("border-b border-border/70 transition-colors last:border-0 hover:bg-muted/40", checked && "bg-muted/60")}>
                  <td className="w-10 pl-4">
                    <Checkbox label={`Select ${getRowLabel(row)}`} checked={checked} onChange={(value) => setChecked([row], value)} />
                  </td>
                  {columns.map((column) => (
                    <td key={column.id} className={cn("h-10 px-3 whitespace-nowrap", column.align === "end" && "text-right tabular-nums", column.className)}>
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              )
            })}
            {visible.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="h-32 text-center text-muted-foreground">
                  {empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted-foreground">
        <p aria-live="polite" className="tabular-nums">
          {selected.size > 0 ? `${selected.size} selected` : rows.length === 0
              ? `0 ${noun}`
              : `Viewing ${start + 1} to ${start + visible.length} of ${rows.length} ${noun}`}
        </p>
        <div className="flex items-center gap-3">
          {pageCount > 1 && (
            <nav aria-label="Pages" className="flex items-center gap-1">
              <SwankButton variant="ghost" size="icon-sm" aria-label="Previous page" disabled={page === 0} onClick={() => setPage(page - 1)}>
                <ChevronLeft />
              </SwankButton>
              {pages.map((n) => (
                <SwankButton
                  key={n}
                  size="icon-sm"
                  variant={n === page ? "outline" : "ghost"}
                  aria-label={`Page ${n + 1}`}
                  aria-current={n === page ? "page" : undefined}
                  onClick={() => setPage(n)}
                  className="text-xs tabular-nums"
                >
                  {n + 1}
                </SwankButton>
              ))}
              <SwankButton variant="ghost" size="icon-sm" aria-label="Next page" disabled={page === pageCount - 1} onClick={() => setPage(page + 1)}>
                <ChevronRight />
              </SwankButton>
            </nav>
          )}
          {rows.length > Number(pageSizes[0]) && (
            <MenuSelect label="Items per page" options={pageSizes} value={size} onValueChange={setSize} align="end" side="top" className="max-sm:hidden" />
          )}
        </div>
      </div>
    </div>
  )
}

function Heading<Row>({ column }: { column: Column<Row> }) {
  return (
    <span className="inline-flex items-center gap-1.5 [&_svg]:size-3.5">
      {column.icon}
      {column.header}
    </span>
  )
}

function Checkbox({
  label,
  checked,
  indeterminate = false,
  onChange,
}: {
  label: string
  checked: boolean
  indeterminate?: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <span className="relative flex size-4">
      <input
        type="checkbox"
        aria-label={label}
        checked={checked}
        ref={(node) => {
          if (node) node.indeterminate = indeterminate
        }}
        onChange={(event) => onChange(event.target.checked)}
        className="peer size-4 cursor-pointer appearance-none rounded-[5px] border border-foreground/20 bg-background transition-colors outline-none checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary hover:border-foreground/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background dark:not-checked:not-indeterminate:bg-input/30"
      />
      <Check
        aria-hidden
        strokeWidth={3}
        className="pointer-events-none absolute inset-0 m-auto size-3 text-primary-foreground opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0"
      />
      <Minus
        aria-hidden
        strokeWidth={3}
        className="pointer-events-none absolute inset-0 m-auto size-3 text-primary-foreground opacity-0 peer-indeterminate:opacity-100"
      />
    </span>
  )
}
