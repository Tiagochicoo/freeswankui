"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { cn } from "@/lib/utils"

export type PaginationProps = {
  /** Starts at 1. */
  page: number
  onPageChange: (page: number) => void
  /** Number of rows in the whole list. */
  total: number
  pageSize: number
  onPageSizeChange?: (size: number) => void
  className?: string
}

export function Pagination({ page, onPageChange, total, pageSize, onPageSizeChange, className }: PaginationProps) {
  const count = Math.max(1, Math.ceil(total / pageSize))
  const near = Math.min(Math.max(page, 4), Math.max(4, count - 3))
  const pages =
    count <= 7
      ? Array.from({ length: count }, (_, i) => i + 1)
      : [1, near <= 4 ? 2 : 0, near - 1, near, near + 1, near >= count - 3 ? count - 1 : 0, count]
  return (
    <div className={cn("flex w-full flex-wrap items-center justify-between gap-3 text-[13px] text-muted-foreground tabular-nums", className)}>
      <p aria-live="polite">
        {total ? (page - 1) * pageSize + 1 : 0} to {Math.min(total, page * pageSize)} of {total.toLocaleString("en-US")}
      </p>
      <nav aria-label="Pages" className="flex items-center gap-0.5">
        <SwankButton variant="ghost" size="icon-sm" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          <ChevronLeft />
        </SwankButton>
        {pages.map((n, i) =>
          n === 0 ? (
            <span key={`gap${i}`} aria-hidden className="w-7 text-center">
              …
            </span>
          ) : (
            <SwankButton
              key={n}
              variant={n === page ? "outline" : "ghost"}
              size="icon-sm"
              aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined}
              onClick={() => onPageChange(n)}
              className="w-auto min-w-7 px-1 text-xs"
            >
              {n}
            </SwankButton>
          )
        )}
        <SwankButton variant="ghost" size="icon-sm" aria-label="Next page" disabled={page >= count} onClick={() => onPageChange(page + 1)}>
          <ChevronRight />
        </SwankButton>
      </nav>
      {onPageSizeChange && (
        <MenuSelect
          label="Rows per page"
          options={["10", "25", "50"]}
          value={String(pageSize) as "10"}
          onValueChange={(value) => {
            onPageSizeChange(Number(value))
            onPageChange(1)
          }}
          align="end"
          side="top"
        />
      )}
    </div>
  )
}
