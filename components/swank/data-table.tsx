"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, ChevronsUpDown } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { cn } from "@/lib/utils"

export type Column<Row> = {
  id: string
  header: string
  cell: (row: Row) => React.ReactNode
  /** Add this to make the column sortable. */
  sortValue?: (row: Row) => string | number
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
  className,
}: DataTableProps<Row>) {
  const [sort, setSort] = React.useState<{ id: string; desc: boolean } | null>(null)
  const [size, setSize] = React.useState<(typeof pageSizes)[number]>("15")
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
      <div className="overflow-x-auto rounded-xl bg-card ring-1 ring-border/70">
        <table aria-label={label} className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border/70 bg-muted/50 text-xs text-muted-foreground">
              <th scope="col" className="w-10 pl-3">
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
                  <th key={column.id} scope="col" aria-sort={direction} className={cn("h-9 px-3 font-medium whitespace-nowrap", column.className)}>
                    {column.sortValue ? (
                      <button
                        type="button"
                        onClick={() => setSort({ id: column.id, desc: direction === "ascending" })}
                        className="-mx-1 inline-flex items-center gap-1 rounded px-1 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {column.header}
                        <Icon aria-hidden className="size-3" />
                      </button>
                    ) : (
                      column.header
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
                  <td className="w-10 pl-3">
                    <Checkbox label={`Select ${getRowLabel(row)}`} checked={checked} onChange={(value) => setChecked([row], value)} />
                  </td>
                  {columns.map((column) => (
                    <td key={column.id} className={cn("h-10 px-3 whitespace-nowrap", column.className)}>
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              )
            })}
            {visible.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="h-32 text-center text-muted-foreground">
                  Nothing matches these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted-foreground">
        <p aria-live="polite" className="tabular-nums">
          {selected.size > 0
            ? `${selected.size} selected`
            : `Viewing ${rows.length ? start + 1 : 0} to ${start + visible.length} of ${rows.length} ${noun}`}
        </p>
        <div className="flex items-center gap-3">
          <nav aria-label="Pages" className="flex items-center gap-0.5">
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
          <MenuSelect label="Items per page" options={pageSizes} value={size} onValueChange={setSize} align="end" side="top" className="max-sm:hidden" />
        </div>
      </div>
    </div>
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
    <input
      type="checkbox"
      aria-label={label}
      checked={checked}
      ref={(node) => {
        if (node) node.indeterminate = indeterminate
      }}
      onChange={(event) => onChange(event.target.checked)}
      className="block size-4 cursor-pointer rounded accent-primary outline-none focus-visible:ring-2 focus-visible:ring-ring"
    />
  )
}
