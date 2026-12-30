"use client"

import * as React from "react"

import { type Tone, tones } from "@/components/swank/badge"
import { arrowStep, useCanvasDrag } from "@/components/swank/canvas-object"
import { cn } from "@/lib/utils"

export type CanvasFrameProps = {
  name: string
  /** Leave out for a name that can't be changed. */
  onNameChange?: (name: string) => void
  x: number
  y: number
  width: number
  height: number
  onMove?: (x: number, y: number) => void
  selected?: boolean
  onSelect?: (add: boolean) => void
  tone?: Tone
  /** The zoom of the canvas around it. Keeps the name at one size. */
  zoom?: number
  /** Placed inside the frame, from its top left corner. */
  children?: React.ReactNode
  className?: string
}

const fills: Record<Tone, string> = {
  gray: "bg-foreground/3 ring-foreground/15",
  blue: "bg-blue-500/6 ring-blue-500/35",
  green: "bg-emerald-500/6 ring-emerald-500/35",
  amber: "bg-amber-500/7 ring-amber-500/40",
  red: "bg-red-500/6 ring-red-500/35",
  violet: "bg-violet-500/6 ring-violet-500/35",
}

export function CanvasFrame({
  name,
  onNameChange,
  x,
  y,
  width,
  height,
  onMove,
  selected,
  onSelect,
  tone = "gray",
  zoom = 1,
  children,
  className,
}: CanvasFrameProps) {
  const [draft, setDraft] = React.useState<string>()
  const from = React.useRef({ x, y })
  const drag = useCanvasDrag({
    ownScale: 1 / zoom,
    onStart: (event) => {
      from.current = { x, y }
      onSelect?.(event.shiftKey)
    },
    onMove: (dx, dy) => onMove?.(Math.round(from.current.x + dx), Math.round(from.current.y + dy)),
  })
  const save = () => {
    if (draft?.trim()) onNameChange?.(draft.trim())
    setDraft(undefined)
  }
  const label = "h-6 max-w-full rounded-md px-1.5 text-xs font-medium tracking-[-0.005em] pointer-coarse:h-9"
  return (
    <section
      aria-label={name}
      className="pointer-events-none absolute top-0 left-0"
      style={{ width, height, transform: `translate(${x}px, ${y}px)` }}
    >
      <div className="absolute bottom-full left-0 flex origin-bottom-left pb-1" style={{ width: width * zoom, transform: `scale(${1 / zoom})` }}>
        {draft === undefined ? (
          <button
            type="button"
            {...drag}
            onDoubleClick={() => onNameChange && setDraft(name)}
            onKeyDown={(event) => {
              const step = arrowStep(event)
              if (event.key === "F2" && onNameChange) setDraft(name)
              else if (step && onMove) onMove(x + step[0], y + step[1])
              else return
              event.preventDefault()
              event.stopPropagation()
            }}
            onClick={(event) => event.detail === 0 && onSelect?.(event.shiftKey)}
            className={cn(
              label,
              tones[tone].text,
              "pointer-events-auto truncate outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-brand-500",
              onMove && "cursor-grab touch-none active:cursor-grabbing",
              selected && "text-brand-700 dark:text-brand-400"
            )}
            title={onNameChange && "Double-click to rename"}
          >
            {name}
          </button>
        ) : (
          <input
            autoFocus
            aria-label="Frame name"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onFocus={(event) => event.target.select()}
            onBlur={save}
            onKeyDown={(event) => {
              event.stopPropagation()
              if (event.key === "Enter") save()
              if (event.key === "Escape") setDraft(undefined)
            }}
            className={cn(label, "pointer-events-auto w-40 bg-background ring-2 ring-brand-500 outline-none")}
          />
        )}
      </div>
      <div className={cn("size-full rounded-2xl shadow-[inset_0_1px_0_rgb(255_255_255/0.5)] ring-1 ring-inset outline-2 outline-offset-6 outline-transparent transition-[outline-color,outline-offset] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] motion-reduce:transition-none dark:shadow-none", fills[tone], selected && "outline-offset-0 outline-brand-500", className)}>
        <div className="pointer-events-auto absolute top-0 left-0">{children}</div>
      </div>
    </section>
  )
}
