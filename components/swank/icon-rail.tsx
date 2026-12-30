"use client"

import * as React from "react"

import { Tooltip } from "@/components/swank/tooltip"
import { cn } from "@/lib/utils"

export type RailItem = { label: string; icon: React.ReactNode; /** A dot for something new. */ news?: boolean }

export type IconRailProps = {
  /** Sits at the top, usually a logo. */
  mark: React.ReactNode
  items: RailItem[]
  active: string
  onSelect: (label: string) => void
  /** Sits at the bottom, such as settings and an avatar. */
  children?: React.ReactNode
  className?: string
  /** Names the rail for screen readers. */
  label?: string
}

export function IconRail({ mark, items, active, onSelect, children, className, label = "Main" }: IconRailProps) {
  return (
    <nav
      aria-label={label}
      className={cn("flex h-full w-13 shrink-0 flex-col items-center gap-1 border-r border-border/70 bg-sidebar py-3", className)}
    >
      <span aria-hidden className="mb-3 flex size-8 items-center justify-center rounded-[10px] bg-foreground bg-linear-to-b from-white/18 to-white/0 text-background shadow-[0_1px_3px_rgb(0_0_0/0.25)] [&_svg]:size-4">
        {mark}
      </span>
      {items.map((item) => (
        <span key={item.label} className="relative">
          <Tooltip label={item.label} placement="right-center">
            <button
              type="button"
              aria-label={item.news ? `${item.label}, something new` : item.label}
              aria-current={item.label === active ? "page" : undefined}
              onClick={() => onSelect(item.label)}
              className="relative flex size-9 cursor-pointer pointer-coarse:after:absolute pointer-coarse:after:-inset-0.5 items-center justify-center rounded-[10px] text-muted-foreground transition-[background-color,color,scale] duration-150 outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring active:scale-94 motion-reduce:transition-none aria-[current]:bg-foreground/8 aria-[current]:text-foreground [&_svg]:size-4"
            >
              {item.icon}
            </button>
          </Tooltip>
          {item.news && <span aria-hidden className="pointer-events-none absolute top-1.5 right-1.5 size-2 rounded-full bg-blue-500 ring-2 ring-sidebar" />}
        </span>
      ))}
      {children && <div className="mt-auto flex flex-col items-center gap-2">{children}</div>}
    </nav>
  )
}
