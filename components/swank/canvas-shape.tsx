"use client"

import * as React from "react"

import { type Tone } from "@/components/swank/badge"
import { CanvasObject, type CanvasObjectProps } from "@/components/swank/canvas-object"
import { cn } from "@/lib/utils"

export const shapeKinds = ["rectangle", "pill", "ellipse", "diamond", "triangle", "hexagon", "slant", "cylinder"] as const
export type ShapeKind = (typeof shapeKinds)[number]

export function shapePath(kind: ShapeKind, w: number, h: number) {
  const corner = (r: number) =>
    `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`
  const cut = Math.min(w / 4, h / 2.4)
  const lid = Math.min(h / 5, 16)
  return {
    rectangle: () => corner(Math.min(10, w / 2, h / 2)),
    pill: () => corner(Math.min(w, h) / 2),
    ellipse: () => `M0 ${h / 2}A${w / 2} ${h / 2} 0 1 1 ${w} ${h / 2}A${w / 2} ${h / 2} 0 1 1 0 ${h / 2}Z`,
    diamond: () => `M${w / 2} 0L${w} ${h / 2}L${w / 2} ${h}L0 ${h / 2}Z`,
    triangle: () => `M${w / 2} 0L${w} ${h}H0Z`,
    hexagon: () => `M${cut} 0H${w - cut}L${w} ${h / 2}L${w - cut} ${h}H${cut}L0 ${h / 2}Z`,
    slant: () => `M${cut} 0H${w}L${w - cut} ${h}H0Z`,
    cylinder: () =>
      `M0 ${lid}A${w / 2} ${lid} 0 0 1 ${w} ${lid}V${h - lid}A${w / 2} ${lid} 0 0 1 0 ${h - lid}ZM${w} ${lid}A${w / 2} ${lid} 0 0 1 0 ${lid}`,
  }[kind]()
}

const paints: Record<Tone, string> = {
  gray: "fill-neutral-100 stroke-neutral-400 dark:fill-neutral-800 dark:stroke-neutral-500",
  blue: "fill-blue-100 stroke-blue-400 dark:fill-blue-950 dark:stroke-blue-500",
  green: "fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950 dark:stroke-emerald-500",
  amber: "fill-amber-100 stroke-amber-500 dark:fill-amber-950 dark:stroke-amber-500",
  red: "fill-red-100 stroke-red-400 dark:fill-red-950 dark:stroke-red-500",
  violet: "fill-violet-100 stroke-violet-400 dark:fill-violet-950 dark:stroke-violet-500",
}

/** The place for text inside each shape. */
const room: Partial<Record<ShapeKind, string>> = {
  diamond: "inset-[25%]",
  ellipse: "inset-[15%]",
  triangle: "inset-x-[25%] top-[48%] bottom-[4%]",
  hexagon: "inset-x-[18%] inset-y-1",
  slant: "inset-x-[20%] inset-y-1",
  cylinder: "inset-x-2 top-[30%] bottom-1",
}

export type CanvasShapeProps = Omit<CanvasObjectProps, "label" | "children" | "width" | "height"> & {
  kind: ShapeKind
  width: number
  height: number
  text?: string
  /** Leave out for text that can't be changed. */
  onTextChange?: (text: string) => void
  tone?: Tone
  dashed?: boolean
}

export function CanvasShape({
  kind,
  width,
  height,
  text = "",
  onTextChange,
  tone = "gray",
  dashed,
  selected,
  className,
  ...props
}: CanvasShapeProps) {
  const [editing, setEditing] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)
  const edit = () => onTextChange && !props.locked && setEditing(true)
  const path = shapePath(kind, width, height)
  return (
    <CanvasObject
      ref={root}
      label={`${kind[0].toUpperCase()}${kind.slice(1)}${text ? `: ${text}` : ""}`}
      width={width}
      height={height}
      data-selected={selected || undefined}
      onDoubleClick={edit}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget || event.key !== "Enter") return
        event.preventDefault()
        edit()
      }}
      className={cn("group rounded-none focus-visible:ring-0", className)}
      {...props}
    >
      <svg aria-hidden width={width} height={height} strokeLinejoin="round" className="absolute inset-0 overflow-visible">
        <path
          d={path}
          strokeWidth="6"
          className={cn("fill-none stroke-transparent group-focus-visible:stroke-blue-500", selected && "stroke-blue-500")}
        />
        <path d={path} strokeWidth="1.5" strokeDasharray={dashed ? "5 4" : undefined} className={paints[tone]} />
      </svg>
      <div className={cn("absolute flex items-center justify-center text-center text-[13px] leading-4.5 font-medium", room[kind] ?? "inset-2")}>
        {editing ? (
          <textarea
            autoFocus
            aria-label="Shape text"
            rows={Math.min(4, Math.max(1, Math.ceil(text.length / 16)))}
            value={text}
            onChange={(event) => onTextChange?.(event.target.value)}
            onFocus={(event) => event.target.select()}
            onBlur={() => setEditing(false)}
            onKeyDown={(event) => {
              event.stopPropagation()
              if (event.key !== "Escape" && (event.key !== "Enter" || event.shiftKey)) return
              event.preventDefault()
              setEditing(false)
              root.current?.focus()
            }}
            className="w-full cursor-text resize-none bg-transparent text-center outline-none select-text"
          />
        ) : (
          <span className="max-h-full overflow-hidden break-words whitespace-pre-wrap">{text}</span>
        )}
      </div>
    </CanvasObject>
  )
}
