"use client"

import * as React from "react"
import { Check, ChevronRight, LoaderCircle, Plus, X } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { DropdownMenu, type MenuItem } from "@/components/swank/dropdown-menu"
import { cn } from "@/lib/utils"

export type Resource = {
  id: string
  label: string
  /** Quiet text after the label. */
  detail?: string
  icon?: React.ReactNode
  state?: "done" | "running" | "unused"
}
export type ResourceGroupProps = {
  title: string
  items: Resource[]
  /** Shown when the group is empty. */
  empty?: string
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Things that can be added. Leave out for a fixed group. */
  options?: MenuItem[]
  onRemove?: (id: string) => void
  /** Draws a dashed blue frame, for groups the current run touches. */
  inUse?: boolean
  className?: string
}
/** The height it takes, for placing it on a canvas. */
export const resourceGroupHeight = (count: number, open: boolean) => 38 + (open ? (count ? count * 34 + 6 : 62) : 0)

export function ResourceGroup({
  title,
  items,
  empty = "Nothing here yet.",
  open,
  onOpenChange,
  options,
  onRemove,
  inUse,
  className,
}: ResourceGroupProps) {
  return (
    <section
      aria-label={title}
      className={cn(
        "w-full rounded-2xl bg-muted/50 text-xs shadow-xs",
        inUse ? "outline-[1.5px] -outline-offset-1 outline-blue-500/60 outline-dashed" : "ring-1 ring-border",
        className
      )}
    >
      <div className="flex h-[38px] items-center pr-1.5 pl-2">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => onOpenChange(!open)}
          className="flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-md px-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronRight
            aria-hidden
            className={cn("size-3.5 text-muted-foreground transition-[rotate] motion-reduce:transition-none", open && "rotate-90")}
          />
          <span className="truncate font-medium">{title}</span>
          {items.length > 0 && <span className="text-muted-foreground tabular-nums">{items.length}</span>}
        </button>
        {options && (
          <DropdownMenu
            label={`Add to ${title.toLowerCase()}`}
            items={options}
            placement="bottom-end"
            trigger={<Plus />}
            triggerProps={{ variant: "ghost", size: "icon-sm", className: "size-6", "aria-label": `Add to ${title.toLowerCase()}` }}
          />
        )}
      </div>
      {open &&
        (items.length ? (
          <ul className="space-y-1 px-1.5 pb-1.5">
            {items.map((item) => (
              <li
                key={item.id}
                className={cn(
                  "group relative flex h-[30px] items-center gap-2 rounded-[10px] bg-card px-2 ring-1 ring-border/70 transition-colors",
                  item.state === "running" && "bg-blue-500/8 ring-blue-500/60",
                  item.state === "unused" && "text-muted-foreground"
                )}
              >
                {item.icon && (
                  <span aria-hidden className="shrink-0 [&_svg]:size-3.5">
                    {item.icon}
                  </span>
                )}
                <span className="shrink-0 truncate font-medium">{item.label}</span>
                <span className="min-w-0 flex-1 truncate text-muted-foreground">{item.detail}</span>
                {item.state === "running" ? (
                  <LoaderCircle aria-label="In use" className="size-3.5 animate-spin text-blue-600 motion-reduce:animate-none dark:text-blue-400" />
                ) : (
                  item.state === "done" && (
                    <Check
                      aria-label="Used"
                      className={cn("size-3.5", tones.green.text, onRemove && "group-focus-within:hidden group-hover:hidden")}
                    />
                  )
                )}
                {onRemove && item.state !== "running" && (
                  <button
                    type="button"
                    aria-label={`Remove ${item.label}`}
                    onClick={() => onRemove(item.id)}
                    className="absolute right-1.5 flex size-5 items-center justify-center rounded bg-card opacity-0 outline-none group-hover:opacity-100 hover:bg-muted focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="size-3" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mx-1.5 mb-1.5 flex h-14 items-center rounded-[10px] border border-dashed border-border px-2.5 leading-4 text-muted-foreground">
            {empty}
          </p>
        ))}
    </section>
  )
}
