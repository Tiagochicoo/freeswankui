"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, Check, ChevronLeft, ChevronRight, ChevronsUpDown, Minus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { Skeleton } from "@/components/swank/skeleton"
import { cn } from "@/lib/utils"

export type Column<Row> = {
  id: string
  header: string
  cell: (row: Row) => React.ReactNode
  /** Add this to make the column sortable. Empty values go last. */
  sortValue?: (row: Row) => string | number | null | undefined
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
  /** The order to start with. */
  defaultSort?: { id: string; desc?: boolean }
  /** Shown when there are no rows. */
  empty?: React.ReactNode
  /** Draws placeholder rows while the first page is on its way. */
  loading?: boolean
  /** Buttons for the chosen rows. They show under the table while something is selected. */
  actions?: React.ReactNode
  /** Most height in pixels before the rows scroll under the header. */
  maxHeight?: number
  /** Keeps the first column in view while the others scroll sideways. */
  pinFirst?: boolean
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
  defaultSort,
  loading,
  actions,
  maxHeight,
  pinFirst,
  empty = "Nothing matches these filters.",
  className,
}: DataTableProps<Row>) {
  const [sort, setSort] = React.useState<{ id: string; desc?: boolean } | null>(defaultSort ?? null)
  const [size, setSize] = React.useState<(typeof pageSizes)[number]>(defaultPageSize)
  const [wantedPage, setPage] = React.useState(0)

  const last = React.useRef<string>(undefined)
  const shift = React.useRef(false)

  const sorted = React.useMemo(() => {
    const value = columns.find((column) => column.id === sort?.id)?.sortValue
    if (!sort || !value) return rows
    return [...rows].sort((a, b) => {
      const [x, y] = [value(a), value(b)]
      if (x === null || x === undefined || x === "") return y === null || y === undefined || y === "" ? 0 : 1
      if (y === null || y === undefined || y === "") return -1
      const order = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true })
      return sort.desc ? -order : order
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

  // Shift and a click take every row in between.
  const pick = (row: Row, checked: boolean) => {
    const ids = visible.map(getRowId)
    const [from, to] = [last.current === undefined ? -1 : ids.indexOf(last.current), ids.indexOf(getRowId(row))]
    setChecked(shift.current && from >= 0 ? visible.slice(Math.min(from, to), Math.max(from, to) + 1) : [row], checked)
    last.current = getRowId(row)
    shift.current = false
  }
  const nextSort = (id: string) => {
    setSort(sort?.id !== id ? { id } : sort.desc ? null : { id, desc: true })
    setPage(0)
  }
  // The arrow keys walk up and down the checkboxes.
  const walk = (event: React.KeyboardEvent<HTMLTableElement>) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (!step || !(event.target instanceof HTMLInputElement) || event.target.type !== "checkbox") return
    const boxes = [...event.currentTarget.querySelectorAll<HTMLInputElement>("[data-pick] input")]
    const next = boxes[boxes.indexOf(event.target) + step]
    if (!next) return
    event.preventDefault()
    next.focus()
  }
  const pin = "sticky left-10 z-10 shadow-[1px_0_0_var(--border)]"

  const firstPage = Math.max(0, Math.min(page - 2, pageCount - 5))
  const pages = Array.from({ length: Math.min(5, pageCount) }, (_, i) => firstPage + i)

  return (
    <div className={className}>
      <div
        className="overflow-auto overscroll-x-contain rounded-2xl bg-card shadow-xs ring-1 ring-border/70 [scrollbar-width:thin]"
        style={{ maxHeight }}
      >
        <table
          aria-label={label}
          aria-busy={loading}
          onKeyDown={walk}
          onClickCapture={(event) => {
            shift.current = event.shiftKey
          }}
          className="w-full border-separate border-spacing-0 text-left text-[13px]"
        >
          <thead>
            <tr className="text-muted-foreground *:sticky *:top-0 *:z-20 *:border-b *:border-border/70 *:bg-[color-mix(in_oklab,var(--muted)_55%,var(--card))]">
              <th scope="col" className="left-0 z-30! w-10 min-w-10 pl-4">
                <Checkbox
                  label="Select all on this page"
                  disabled={!visible.length || loading}
                  checked={allChecked}
                  indeterminate={someChecked}
                  onChange={(checked) => setChecked(visible, checked)}
                />
              </th>
              {columns.map((column, i) => {
                const direction = sort?.id === column.id ? (sort.desc ? "descending" : "ascending") : undefined
                const Icon = direction ? (sort?.desc ? ArrowDown : ArrowUp) : ChevronsUpDown
                return (
                  <th
                    key={column.id}
                    scope="col"
                    aria-sort={direction}
                    className={cn(
                      "h-10 px-3 font-normal whitespace-nowrap",
                      column.align === "end" && "text-right",
                      column.className,
                      pinFirst && i === 0 && "left-10 z-30! shadow-[1px_0_0_var(--border)]"
                    )}
                  >
                    {column.sortValue ? (
                      <button
                        type="button"
                        onClick={() => nextSort(column.id)}
                        className={cn(
                          "group -mx-1.5 inline-flex h-8 items-center align-middle gap-1.5 rounded-md px-1.5 transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                          direction && "font-medium text-foreground"
                        )}
                      >
                        <Heading column={column} />
                        <Icon
                          aria-hidden
                          className={cn("size-3", direction ? "text-brand-600 dark:text-brand-400" : "opacity-40 group-hover:opacity-100")}
                        />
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
            {loading &&
              Array.from({ length: Math.min(Number(size), visible.length || 6) }, (_, r) => (
                <tr key={r} aria-hidden>
                  <td className="w-10 border-b border-border/70 pl-4">
                    <Skeleton className="size-4 rounded-[min(5px,var(--radius,5px))]" />
                  </td>
                  {columns.map((column, c) => (
                    <td key={column.id} className={cn("h-11 border-b border-border/70 px-3", column.className)}>
                      <Skeleton
                        className={cn("h-3", column.align === "end" && "ml-auto")}
                        style={{ width: `${[72, 48, 60, 40][(r + c * 2) % 4]}%` }}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            {(loading ? [] : visible).map((row) => {
              const id = getRowId(row)
              const checked = selected.has(id)
              return (
                <tr
                  key={id}
                  aria-selected={checked}
                  className={cn(
                    "[--row:var(--card)] *:border-b *:border-border/70 *:bg-(--row) *:transition-colors last:*:border-b-0 hover:[--row:color-mix(in_oklab,var(--muted)_45%,var(--card))]",
                    checked &&
                      "[--row:color-mix(in_oklab,var(--brand-500)_7%,var(--card))] hover:[--row:color-mix(in_oklab,var(--brand-500)_11%,var(--card))]"
                  )}
                >
                  <td data-pick className="sticky left-0 z-10 w-10 min-w-10 pl-4">
                    <Checkbox label={`Select ${getRowLabel(row)}`} checked={checked} onChange={(value) => pick(row, value)} />
                  </td>
                  {columns.map((column, i) => (
                    <td
                      key={column.id}
                      className={cn(
                        "h-11 px-3 whitespace-nowrap",
                        column.align === "end" && "text-right tabular-nums",
                        column.className,
                        pinFirst && i === 0 && pin
                      )}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              )
            })}
            {!loading && visible.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="h-40 px-6 text-center text-muted-foreground">
                  {empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted-foreground">
        <div className="flex min-h-8 flex-wrap items-center gap-x-2 gap-y-1">
          <p aria-live="polite" className="tabular-nums">
            {loading
              ? `Loading ${noun}`
              : selected.size > 0
                ? `${selected.size} selected`
                : rows.length === 0
                  ? `0 ${noun}`
                  : `Viewing ${start + 1} to ${start + visible.length} of ${rows.length} ${noun}`}
          </p>
          {selected.size > 0 && (
            <>
              {allChecked && selected.size < rows.length && (
                <SwankButton variant="ghost" size="sm" onClick={() => setChecked(rows, true)}>
                  Select all {rows.length}
                </SwankButton>
              )}
              <SwankButton variant="ghost" size="sm" onClick={() => onSelectedChange(new Set())}>
                Clear
              </SwankButton>
              {actions}
            </>
          )}
        </div>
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
            <MenuSelect
              label="Items per page"
              options={pageSizes}
              value={size}
              onValueChange={(value) => {
                setSize(value)
                setPage(0)
              }}
              align="end"
              side="top"
              className="max-sm:hidden"
            />
          )}
        </div>
      </div>
    </div>
  )
}

function Heading<Row>({ column }: { column: Column<Row> }) {
  return (
    <span className="inline-flex items-center gap-1.5 align-middle [&_svg]:size-3.5">
      {column.icon}
      {column.header}
    </span>
  )
}

function Checkbox({
  label,
  checked,
  indeterminate = false,
  disabled,
  onChange,
}: {
  label: string
  checked: boolean
  indeterminate?: boolean
  disabled?: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <label className="relative flex size-4 cursor-pointer before:absolute before:-inset-2.5">
      <input
        type="checkbox"
        aria-label={label}
        checked={checked}
        disabled={disabled}
        ref={(node) => {
          if (node) node.indeterminate = indeterminate
        }}
        onChange={(event) => onChange(event.target.checked)}
        className="peer relative size-4 disabled:cursor-default disabled:opacity-50 cursor-pointer appearance-none rounded-[min(5px,var(--radius,5px))] border border-foreground/20 bg-background transition-colors outline-none checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary hover:border-foreground/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background dark:not-checked:not-indeterminate:bg-input/30"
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
    </label>
  )
}
