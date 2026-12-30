"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export function Collapse({ open, className, children }: { open: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div
      inert={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        className
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}

export type DisclosureProps = {
  title: React.ReactNode
  /** Shown at the end of the row. */ aside?: React.ReactNode
  defaultOpen?: boolean
  /** Pass both to control it yourself. */ open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  children: React.ReactNode
}

export function Disclosure({ title, aside, defaultOpen = false, open: given, onOpenChange, className, children }: DisclosureProps) {
  const [own, setOwn] = React.useState(defaultOpen)
  const open = given ?? own
  const id = React.useId()
  return (
    <div className={cn("text-[13px]", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setOwn(!open)
          onOpenChange?.(!open)
        }}
        className="group/d flex w-full cursor-pointer items-center gap-2 rounded-lg py-1.5 text-left pointer-coarse:py-2.5 focus-visible:outline-2 focus-visible:outline-ring"
      >
        <ChevronRight aria-hidden className={cn("size-3.5 shrink-0 text-muted-foreground transition-[rotate,color] duration-200 group-hover/d:text-foreground motion-reduce:transition-none", open && "rotate-90")} />
        <span className="min-w-0 flex-1">{title}</span>
        {aside && <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{aside}</span>}
      </button>
      <div id={id}>
        <Collapse open={open}>{children}</Collapse>
      </div>
    </div>
  )
}
