"use client"

import * as React from "react"

import { type CanvasRect } from "@/components/swank/canvas-object"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type SelectionAction = { label: string; icon: React.ReactNode; onSelect: () => void; keys?: string; pressed?: boolean; danger?: boolean }

export type SelectionToolbarProps = {
  /** What it floats over. */
  rect: CanvasRect
  /** Buttons in groups, with a line between the groups. */
  actions: SelectionAction[][]
  /** Swatches, each with a CSS color. */
  colors?: { name: string; value: string }[]
  color?: string
  onColorChange?: (value: string) => void
  /** Anything before the buttons, such as a font size. */
  children?: React.ReactNode
  side?: "top" | "bottom"
  /** The zoom of the canvas around it. Keeps the bar at one size. */
  zoom?: number
  className?: string
}

export function SelectionToolbar({ rect, actions, colors, color, onColorChange, children, side = "top", zoom = 1, className }: SelectionToolbarProps) {
  const line = <span aria-hidden className="mx-1 h-5 w-px bg-border" />
  return (
    <div
      className="absolute top-0 left-0 z-30 h-0 w-0"
      style={{ transform: `translate(${rect.x + rect.width / 2}px, ${side === "top" ? rect.y : rect.y + rect.height}px) scale(${1 / zoom})` }}
    >
      <div
        role="toolbar"
        aria-label="Selection"
        onPointerDown={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
          if (!move) return
          const all = [...event.currentTarget.querySelectorAll<HTMLElement>("button")]
          all[(all.indexOf(document.activeElement as HTMLElement) + move + all.length) % all.length]?.focus()
          event.preventDefault()
          event.stopPropagation()
        }}
        className={cn(
          "absolute left-0 flex w-max -translate-x-1/2 items-center gap-0.5 rounded-xl bg-popover p-1 text-popover-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.08),0_10px_28px_-8px_rgb(0_0_0/0.28)] ring-1 ring-border transition-[opacity,scale,translate] duration-200 ease-[cubic-bezier(0.3,1.4,0.5,1)] motion-reduce:transition-none starting:scale-95 starting:opacity-0",
          side === "top" ? "bottom-3.5 origin-bottom" : "top-3.5 origin-top",
          className
        )}
      >
        {children}
        {children && colors && line}
        {colors?.map((swatch) => (
          <button
            key={swatch.value}
            type="button"
            aria-label={swatch.name}
            aria-pressed={swatch.value === color}
            onClick={() => onColorChange?.(swatch.value)}
            className="group flex size-8 items-center justify-center rounded-lg outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:size-9"
          >
            <span
              className={cn(
                "size-4 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12),inset_0_1px_1px_rgb(255_255_255/0.35)] outline-2 outline-offset-0 outline-transparent transition-[scale,outline-offset,outline-color] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:scale-110 group-active:scale-95 motion-reduce:transition-none dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18)]",
                swatch.value === color && "outline-offset-2 outline-foreground"
              )}
              style={{ background: swatch.value }}
            />
          </button>
        ))}
        {actions.map((group, i) => (
          <React.Fragment key={i}>
            {(i > 0 || colors || children) && line}
            {group.map((action) => (
              <IconButton
                key={action.label}
                small
                label={action.label}
                keys={action.keys}
                pressed={action.pressed}
                onClick={action.onSelect}
                className={cn("size-8 pointer-coarse:size-9", action.danger && "hover:bg-red-500/10 hover:text-red-700 dark:hover:text-red-400")}
              >
                {action.icon}
              </IconButton>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
