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
  /** Below this width in pixels, panes that sit side by side go one above the other. 0 never does. */
  stackBelow?: number
  label?: string
  /** Called while it moves, with the size of the first pane in percent. */
  onSizeChange?: (size: number) => void
  className?: string
}

export function Resizable({
  children,
  orientation = "horizontal",
  defaultSize = 40,
  min = 20,
  max = 80,
  collapsible,
  stackBelow = 440,
  label = "Resize panes",
  onSizeChange,
  className,
}: ResizableProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const [size, resize] = React.useState(defaultSize)
  const [narrow, setNarrow] = React.useState(false)
  const across = orientation === "horizontal" && !narrow
  React.useLayoutEffect(() => {
    const measure = () => root.current?.offsetWidth && setNarrow(root.current.offsetWidth < stackBelow)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root.current!)
    return () => observer.disconnect()
  }, [stackBelow])
  const setSize = (value: number) => {
    resize(value)
    onSizeChange?.(value)
  }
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
        onPointerDown={(event) => {
          event.preventDefault()
          event.currentTarget.focus({ preventScroll: true })
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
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
          "group relative z-10 shrink-0 touch-none bg-border transition-colors duration-150 outline-none select-none after:absolute hover:bg-brand-500 focus-visible:bg-brand-500 active:bg-brand-500",
          across
            ? "w-px cursor-col-resize after:inset-y-0 after:-left-2 after:w-4 pointer-coarse:after:-left-4 pointer-coarse:after:w-8"
            : "h-px cursor-row-resize after:inset-x-0 after:-top-2 after:h-4 pointer-coarse:after:-top-4 pointer-coarse:after:h-8"
        )}
      >
        <span
          aria-hidden
          className={cn(
            "absolute top-1/2 left-1/2 flex -translate-1/2 items-center justify-center gap-[2px] rounded-[min(5px,var(--radius,5px))] bg-background text-foreground/35 shadow-[0_1px_2px_rgb(0_0_0/0.1)] ring-1 ring-foreground/12 transition-[background-color,color,scale,box-shadow] duration-150 group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500 group-focus-visible:bg-brand-500 group-focus-visible:text-white group-focus-visible:ring-3 group-focus-visible:ring-brand-500/30 group-active:scale-110 motion-reduce:transition-none dark:bg-neutral-800",
            across ? "h-6 w-2.5 flex-col" : "h-2.5 w-6"
          )}
        >
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-[2px] rounded-full bg-current" />
          ))}
        </span>
      </div>
      <div className="min-h-0 min-w-0 flex-1 overflow-auto">{children[1]}</div>
    </div>
  )
}
