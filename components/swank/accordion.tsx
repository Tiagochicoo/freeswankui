"use client"

import * as React from "react"


import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type AccordionItem = {
  id: string
  title: string
  /** A quiet line under the title. */
  detail?: string
  icon?: React.ReactNode
  disabled?: boolean
  children: React.ReactNode
}

export type AccordionProps = {
  items: AccordionItem[]
  /** Lets several rows stay open. */
  multiple?: boolean
  /** Ids of the rows that start open. */
  defaultOpen?: string[]
  /** Pass both to control it yourself. */
  open?: string[]
  onOpenChange?: (open: string[]) => void
  /** "lines" sits on the page, "cards" gives every row its own box. */
  look?: "lines" | "cards"
  /** The heading level of the row titles. */
  level?: 2 | 3 | 4
  className?: string
}

export function Accordion({ items, multiple, defaultOpen = [], open: given, onOpenChange, look = "lines", level = 3, className }: AccordionProps) {
  const id = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const [own, setOwn] = React.useState(defaultOpen)
  const open = given ?? own
  const Heading = `h${level}` as const
  const toggle = (item: string) => {
    const next = open.includes(item) ? open.filter((one) => one !== item) : multiple ? [...open, item] : [item]
    setOwn(next)
    onOpenChange?.(next)
  }
  const onKeyDown = (event: React.KeyboardEvent) => {
    const all = [...(root.current?.querySelectorAll<HTMLElement>("[data-row]:not(:disabled)") ?? [])].filter(
      (row) => row.closest("[data-accordion]") === root.current
    )
    const at = all.indexOf(event.currentTarget as HTMLElement)
    const to = { ArrowDown: (at + 1) % all.length, ArrowUp: (at - 1 + all.length) % all.length, Home: 0, End: all.length - 1 }[event.key]
    if (to === undefined) return
    event.preventDefault()
    all[to]?.focus()
  }
  return (
    <div ref={root} data-accordion className={cn("w-full text-[13px]", look === "cards" ? "space-y-2" : "divide-y divide-border/70", className)}>
      {items.map((item) => {
        const isOpen = open.includes(item.id)
        return (
          <div
            key={item.id}
            className={cn(
              look === "cards" && "rounded-xl bg-card ring-1 ring-border/70 transition-[box-shadow] duration-200",
              look === "cards" && isOpen && "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_20px_-8px_rgb(0_0_0/0.12)] ring-border"
            )}
          >
            <Heading>
              <button
                type="button"
                data-row
                id={`${id}-${item.id}-row`}
                aria-expanded={isOpen}
                aria-controls={`${id}-${item.id}`}
                disabled={item.disabled}
                onClick={() => toggle(item.id)}
                onKeyDown={onKeyDown}
                className={cn(
                  "group/row flex w-full cursor-pointer items-center gap-3 rounded-xl text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-45",
                  look === "cards" ? "px-4 py-3.5" : "py-4"
                )}
              >
                {item.icon && (
                  <span
                    aria-hidden
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-foreground/5 text-muted-foreground transition-colors group-aria-expanded/row:text-foreground dark:bg-white/8 [&_svg]:size-4"
                  >
                    {item.icon}
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-5 font-medium text-pretty">{item.title}</span>
                  {item.detail && <span className="block text-xs leading-5 text-muted-foreground">{item.detail}</span>}
                </span>
                {/* A plus whose upright folds flat into a minus. */}
                <span
                  aria-hidden
                  className="relative size-3 shrink-0 text-muted-foreground transition-colors before:absolute before:inset-x-0 before:top-1/2 before:h-[1.5px] before:-translate-y-1/2 before:rounded-full before:bg-current group-hover/row:text-foreground"
                >
                  <span
                    className={cn(
                      "absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-[rotate,opacity] duration-300 ease-out motion-reduce:transition-none",
                      isOpen && "rotate-90 opacity-0"
                    )}
                  />
                </span>
              </button>
            </Heading>
            <div id={`${id}-${item.id}`} role="region" aria-labelledby={`${id}-${item.id}-row`}>
              <Collapse open={isOpen}>
                <div
                  className={cn(
                    "leading-5.5 text-pretty text-muted-foreground",
                    look === "cards" ? "px-4 pb-4" : "pr-8 pb-5",
                    item.icon && (look === "cards" ? "pl-15" : "pl-11")
                  )}
                >
                  {item.children}
                </div>
              </Collapse>
            </div>
          </div>
        )
      })}
    </div>
  )
}
