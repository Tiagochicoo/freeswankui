"use client"

import * as React from "react"
import { Ellipsis } from "lucide-react"

import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { cn } from "@/lib/utils"

export type Crumb = { label: string; href?: string; icon?: React.ReactNode }

export function BreadcrumbNav({
  items,
  max = 4,
  onNavigate,
  className,
}: {
  items: Crumb[]
  /** Longer trails fold their middle into a menu. */ max?: number
  onNavigate?: (item: Crumb) => void
  className?: string
}) {
  const folded = items.length > max ? items.slice(1, items.length - max + 2) : []
  const tail = folded.length ? items.slice(items.length - max + 2) : items.slice(1)
  // A page without an address stays plain text, unless you handle the press.
  const link = (item: Crumb) =>
    !item.href && !onNavigate ? (
      <span title={item.label} className="flex min-w-0 items-center gap-1.5 text-muted-foreground [&_svg]:size-3.5">
        {item.icon}
        <span className="max-w-32 truncate">{item.label}</span>
      </span>
    ) : (
      <a
        href={item.href ?? "#"}
        title={item.label}
        onClick={(event) => {
          if (!onNavigate) return
          event.preventDefault()
          onNavigate(item)
        }}
        className="relative flex min-w-0 items-center gap-1.5 rounded-[min(4px,var(--radius,4px))] text-muted-foreground transition-colors after:absolute after:-inset-x-1 after:-inset-y-2 pointer-coarse:after:-inset-y-2.5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring [&_svg]:size-3.5"
      >
        {item.icon}
        <span className="max-w-32 truncate">{item.label}</span>
      </a>
    )
  const slash = (
    <span aria-hidden className="text-muted-foreground/50">
      /
    </span>
  )
  return (
    <nav aria-label="Breadcrumb" className={cn("text-[13px]", className)}>
      <ol className="flex min-w-0 items-center gap-2 whitespace-nowrap">
        {items.length > 1 && (
          <li className="flex min-w-0 items-center gap-2">
            {link(items[0])}
            {slash}
          </li>
        )}
        {folded.length > 0 && (
          <li className="flex items-center gap-2">
            <DropdownMenu
              label="More pages"
              trigger={<Ellipsis />}
              triggerProps={{ variant: "ghost", size: "icon-sm", className: "size-6 after:-inset-1 pointer-coarse:after:-inset-2", "aria-label": "Show more pages" }}
              items={folded.map((item) => ({
                disabled: !onNavigate && !item.href,
                label: item.label,
                onSelect: () => (onNavigate ? onNavigate(item) : item.href && location.assign(item.href)),
              }))}
            />
            {slash}
          </li>
        )}
        {(items.length > 1 ? tail : items).map((item, i, all) =>
          i === all.length - 1 ? (
            <li key={i} aria-current="page" title={item.label} className="flex min-w-0 items-center gap-1.5 font-medium [&_svg]:size-3.5">
              {item.icon}
              <span className="truncate">{item.label}</span>
            </li>
          ) : (
            <li key={i} className="flex min-w-0 items-center gap-2">
              {link(item)}
              {slash}
            </li>
          )
        )}
      </ol>
    </nav>
  )
}
