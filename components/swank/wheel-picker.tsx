"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type WheelColumn = {
  id: string
  /** The accessible name. */ label: string
  options: { value: string; label: string }[]
  /** Shown beside the chosen row, such as "min". */ unit?: string
}

export type WheelPickerProps = {
  columns: WheelColumn[]
  /** The chosen value of each column, by its id. */
  value: Record<string, string>
  onValueChange: (value: Record<string, string>) => void
  /** The accessible name of the whole field. */
  label: string
  className?: string
}

const height = 36

function Wheel({ column, value, onPick }: { column: WheelColumn; value: string; onPick: (value: string) => void }) {
  const id = React.useId()
  const list = React.useRef<HTMLUListElement>(null)
  const rest = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const drag = React.useRef<{ y: number; top: number; moved: boolean } | undefined>(undefined)
  const at = Math.max(
    0,
    column.options.findIndex((option) => option.value === value)
  )
  /** Bends the rows around the wheel, by how far each is from the middle. */
  const curve = React.useCallback(() => {
    const node = list.current
    if (!node) return
    const middle = node.scrollTop / height
    for (const [i, row] of [...node.children].entries()) {
      const off = Math.max(-3.2, Math.min(3.2, i - middle))
      const style = (row as HTMLElement).style
      style.transform = `translateY(${-off * Math.abs(off) * 2.6}px) rotateX(${-off * 23}deg)`
      style.opacity = String(Math.max(0, 1 - Math.abs(off) * 0.34))
    }
  }, [])
  React.useLayoutEffect(() => {
    const node = list.current!
    if (Math.round(node.scrollTop / height) !== at) node.scrollTop = at * height
    curve()
  }, [at, curve])
  React.useEffect(() => () => clearTimeout(rest.current), [])
  const settle = () => {
    const node = list.current!
    const i = Math.min(column.options.length - 1, Math.max(0, Math.round(node.scrollTop / height)))
    // A smooth scroll can stop a few pixels short.
    if (Math.abs(node.scrollTop - i * height) > 0.5) node.scrollTop = i * height
    if (i !== at) onPick(column.options[i].value)
  }
  const go = (i: number) =>
    list.current!.scrollTo({
      top: Math.min(column.options.length - 1, Math.max(0, i)) * height,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    })
  return (
    <div className="relative flex-1">
      <ul
        ref={list}
        role="listbox"
        tabIndex={0}
        aria-label={column.label}
        aria-activedescendant={`${id}-${at}`}
        onScroll={() => {
          curve()
          clearTimeout(rest.current)
          rest.current = setTimeout(() => !drag.current && settle(), 110)
        }}
        onKeyDown={(event) => {
          const next = { ArrowUp: at - 1, ArrowDown: at + 1, PageUp: at - 5, PageDown: at + 5, Home: 0, End: column.options.length - 1 }[event.key]
          if (next === undefined) return
          event.preventDefault()
          onPick(column.options[Math.min(column.options.length - 1, Math.max(0, next))].value)
        }}
        // Touch scrolls by itself. A mouse has to be helped.
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button) return
          drag.current = { y: event.clientY, top: event.currentTarget.scrollTop, moved: false }
        }}
        onPointerMove={(event) => {
          const start = drag.current
          if (!start) return
          if (!start.moved && Math.abs(event.clientY - start.y) < 4) return
          if (!start.moved) event.currentTarget.setPointerCapture(event.pointerId)
          start.moved = true
          event.currentTarget.style.scrollSnapType = "none"
          event.currentTarget.scrollTop = start.top - (event.clientY - start.y)
        }}
        onPointerUp={(event) => {
          const start = drag.current
          drag.current = undefined
          if (!start) return
          event.currentTarget.style.scrollSnapType = ""
          if (start.moved) return go(Math.round(event.currentTarget.scrollTop / height))
          const row = (event.target as HTMLElement).closest("li")
          if (row) go([...event.currentTarget.children].indexOf(row))
        }}
        onPointerCancel={() => (drag.current = undefined)}
        className="peer relative h-45 cursor-grab snap-y snap-mandatory overflow-y-auto overscroll-contain py-18 [perspective:600px] outline-none [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
      >
        {column.options.map((option, i) => (
          <li
            key={option.value}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === at}
            style={{ height }}
            className={cn(
              "flex snap-center items-center justify-center text-lg tracking-[-0.01em] tabular-nums select-none",
              i === at ? "font-semibold" : "font-normal"
            )}
          >
            <span className="relative">
              {option.label}
              {column.unit && i === at && (
                <span className="absolute top-1/2 left-full ml-1.5 -translate-y-1/2 text-xs font-normal whitespace-nowrap text-muted-foreground">
                  {column.unit}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-1 top-1/2 h-9 -translate-y-1/2 rounded-lg ring-2 ring-transparent transition-shadow peer-focus-visible:ring-ring"
      />
    </div>
  )
}

export function WheelPicker({ columns, value, onValueChange, label, className }: WheelPickerProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("relative flex w-full overflow-hidden rounded-2xl bg-card px-2 shadow-xs ring-1 ring-border/70", className)}
    >
      <span aria-hidden className="absolute inset-x-2 top-1/2 h-9 -translate-y-1/2 rounded-lg bg-foreground/6 dark:bg-white/9" />
      {columns.map((column) => (
        <Wheel key={column.id} column={column} value={value[column.id]} onPick={(next) => onValueChange({ ...value, [column.id]: next })} />
      ))}
    </div>
  )
}
