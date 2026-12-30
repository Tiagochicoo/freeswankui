"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { cn } from "@/lib/utils"

export type PaginationProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Starts at 1. */
  page: number
  onPageChange: (page: number) => void
  /** Number of rows in the whole list. */
  total: number
  pageSize: number
  /** Adds the page size menu. */
  onPageSizeChange?: (size: number) => void
  pageSizes?: number[]
  /** What the rows are, such as "orders". */
  noun?: string
}

/** It fits the box it is in: in a narrow one the numbers make way for "6 of 52". */
export function Pagination({
  page: given,
  onPageChange,
  total,
  pageSize,
  onPageSizeChange,
  pageSizes = [10, 25, 50],
  noun,
  className,
  ...props
}: PaginationProps) {
  const count = Math.max(1, Math.ceil(total / pageSize))
  // A filter can leave the page past the end of a shorter list.
  const page = Math.min(count, Math.max(1, given))
  const near = Math.min(Math.max(page, 4), Math.max(4, count - 3))
  const pages =
    count <= 7
      ? Array.from({ length: count }, (_, i) => i + 1)
      : [1, near <= 4 ? 2 : 0, near - 1, near, near + 1, near >= count - 3 ? count - 1 : 0, count]
  const digits = String(count).length
  const sizes = [...new Set([...pageSizes, pageSize])].sort((a, b) => a - b)
  const arrow = (by: 1 | -1) => (
    <SwankButton
      variant="ghost"
      size="icon-sm"
      aria-label={by < 0 ? "Previous page" : "Next page"}
      // It keeps the keyboard on the button at the first and the last page.
      aria-disabled={page + by < 1 || page + by > count || undefined}
      className="aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-transparent"
      onClick={() => page + by >= 1 && page + by <= count && onPageChange(page + by)}
    >
      {by < 0 ? <ChevronLeft /> : <ChevronRight />}
    </SwankButton>
  )
  return (
    <div {...props} className={cn("@container w-full text-[13px] text-muted-foreground tabular-nums", className)}>
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p aria-live="polite" className="whitespace-nowrap @max-md:order-2">
          {total ? (
            <>
              <span className="font-medium text-foreground">
                {((page - 1) * pageSize + 1).toLocaleString("en-US")} to {Math.min(total, page * pageSize).toLocaleString("en-US")}
              </span>{" "}
              of {total.toLocaleString("en-US")}
              {noun && ` ${noun}`}
            </>
          ) : (
            `No ${noun ?? "rows"}`
          )}
        </p>
        {onPageSizeChange && (
          <div className="ml-auto flex items-center gap-2 @max-md:order-3">
            <span aria-hidden className="@max-2xl:hidden">
              Rows per page
            </span>
            <MenuSelect
              label="Rows per page"
              options={sizes.map((size) => ({ value: String(size) }))}
              value={String(pageSize)}
              onValueChange={(value) => {
                // Stay with the row that was at the top.
                onPageSizeChange(Number(value))
                onPageChange(Math.floor(((page - 1) * pageSize) / Number(value)) + 1)
              }}
              align="end"
              side="top"
            />
          </div>
        )}
        <nav aria-label="Pages" className="flex items-center gap-0.5 @max-md:basis-full @max-md:justify-between">
          {arrow(-1)}
          <span className="px-2 text-center @lg:hidden" style={{ minWidth: `${digits * 2 + 6}ch` }}>
            <span className="font-medium text-foreground">{page}</span> of {count}
          </span>
          <ol className="flex items-center gap-0.5 @max-lg:hidden">
            {pages.map((n, i) => (
              <li key={n || `gap${i}`}>
                {n === 0 ? (
                  <span aria-hidden className="block w-7 text-center">
                    …
                  </span>
                ) : (
                  <SwankButton
                    variant={n === page ? "outline" : "ghost"}
                    size="icon-sm"
                    aria-label={`Page ${n}`}
                    aria-current={n === page ? "page" : undefined}
                    onClick={() => onPageChange(n)}
                    className="w-auto min-w-7 px-1 text-xs"
                    // The same width for every number, so the arrows stay under the pointer.
                    style={{ width: `calc(${digits}ch + 0.75rem)` }}
                  >
                    {n}
                  </SwankButton>
                )}
              </li>
            ))}
          </ol>
          {arrow(1)}
        </nav>
      </div>
    </div>
  )
}
