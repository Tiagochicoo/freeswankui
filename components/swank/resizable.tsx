"use client"

import * as React from "react"


import { cn } from "@/lib/utils"

export type ResizableProps = {
  /** Exactly two panes. */
  children: [React.ReactNode, React.ReactNode]
  orientation?: "horizontal" | "vertical"
  /** Size of the first pane in percent. */
  defaultSize?: number
  min?: number
  max?: number
  /** Dragging well below the minimum folds the first pane away. */
  collapsible?: boolean
  label?: string
  className?: string
}

export function Resizable({
  children,
  orientation = "horizontal",
  defaultSize = 40,
  min = 20,
  max = 80,
  collapsible,
  label = "Resize panes",
  className,
}: ResizableProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const [size, setSize] = React.useState(defaultSize)
  const across = orientation === "horizontal"
  const set = (value: number) => setSize(collapsible && value < min / 2 ? 0 : Math.min(max, Math.max(min, value)))
  return (
    <div ref={root} className={cn("flex h-full w-full overflow-hidden", !across && "flex-col", className)}>
      <div className="min-h-0 min-w-0 overflow-auto" style={{ flex: `0 0 ${size}%` }}>
        {size > 0 && children[0]}
      </div>
      <div
        role="separator"
        tabIndex={0}
        aria-label={label}
        aria-orientation={across ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(size)}
        aria-valuemin={collapsible ? 0 : min}
        aria-valuemax={max}
        onDoubleClick={() => setSize(defaultSize)}
        onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
        onPointerMove={(event) => {
          if (!event.buttons) return
          const box = root.current!.getBoundingClientRect()
          set(across ? ((event.clientX - box.left) / box.width) * 100 : ((event.clientY - box.top) / box.height) * 100)
        }}
        onKeyDown={(event) => {
          const moves: Record<string, number> = {
            [across ? "ArrowLeft" : "ArrowUp"]: size - 5,
            [across ? "ArrowRight" : "ArrowDown"]: size + 5,
            Home: min,
            End: max,
          }
          if (event.key in moves) {
            event.preventDefault()
            setSize(Math.min(max, Math.max(min, moves[event.key])))
          } else if (event.key === "Enter" && collapsible) setSize(size ? 0 : defaultSize)
        }}
        className={cn(
          "group relative shrink-0 touch-none bg-border outline-none select-none after:absolute hover:bg-blue-500 focus-visible:bg-blue-500",
          across
            ? "w-px cursor-col-resize after:inset-y-0 after:-left-1.5 after:w-3"
            : "h-px cursor-row-resize after:inset-x-0 after:-top-1.5 after:h-3"
        )}
      >
        <span
          aria-hidden
          className={cn(
            "absolute top-1/2 left-1/2 z-10 -translate-1/2 rounded-full bg-background ring-1 ring-border group-hover:ring-blue-500",
            across ? "h-6 w-1.5" : "h-1.5 w-6"
          )}
        />
      </div>
      <div className="min-h-0 min-w-0 flex-1 overflow-auto">{children[1]}</div>
    </div>
  )
}
