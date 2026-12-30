"use client"

import * as React from "react"

import { type Tone } from "@/components/swank/badge"
import { CanvasObject, type CanvasObjectProps } from "@/components/swank/canvas-object"
import { cn } from "@/lib/utils"

export const shapeKinds = ["rectangle", "pill", "ellipse", "diamond", "triangle", "hexagon", "slant", "cylinder"] as const
export type ShapeKind = (typeof shapeKinds)[number]

/** A closed shape whose corners are rounded by `radius`, or less where a side is short. */
function rounded(points: [number, number][], radius: number) {
  return (
    points
      .map(([x, y], i) => {
        const [ax, ay] = points.at(i - 1)!
        const [bx, by] = points[(i + 1) % points.length]
        const [before, after] = [Math.hypot(ax - x, ay - y) || 1, Math.hypot(bx - x, by - y) || 1]
        const r = Math.min(radius, before / 2.5, after / 2.5)
        const at = (px: number, py: number, far: number) => `${+(x + ((px - x) * r) / far).toFixed(2)} ${+(y + ((py - y) * r) / far).toFixed(2)}`
        return `${i ? "L" : "M"}${at(ax, ay, before)}Q${x} ${y} ${at(bx, by, after)}`
      })
      .join("") + "Z"
  )
}

export function shapePath(kind: ShapeKind, w: number, h: number) {
  const corner = (r: number) =>
    `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`
  const cut = Math.min(w / 4, h / 2.4)
  const lid = Math.min(h / 5, 16)
  return {
    rectangle: () => corner(Math.min(12, w / 2, h / 2)),
    pill: () => corner(Math.min(w, h) / 2),
    ellipse: () => `M0 ${h / 2}A${w / 2} ${h / 2} 0 1 1 ${w} ${h / 2}A${w / 2} ${h / 2} 0 1 1 0 ${h / 2}Z`,
    diamond: () => rounded([[w / 2, 0], [w, h / 2], [w / 2, h], [0, h / 2]], 9),
    triangle: () => rounded([[w / 2, 0], [w, h], [0, h]], 11),
    hexagon: () => rounded([[cut, 0], [w - cut, 0], [w, h / 2], [w - cut, h], [cut, h], [0, h / 2]], 9),
    slant: () => rounded([[cut, 0], [w, 0], [w - cut, h], [0, h]], 9),
    cylinder: () =>
      `M0 ${lid}A${w / 2} ${lid} 0 0 1 ${w} ${lid}V${h - lid}A${w / 2} ${lid} 0 0 1 0 ${h - lid}ZM${w} ${lid}A${w / 2} ${lid} 0 0 1 0 ${lid}`,
  }[kind]()
}

const paints: Record<Tone, string> = {
  gray:
    "fill-[color-mix(in_oklab,var(--foreground)_4%,var(--card))] stroke-[color-mix(in_oklab,var(--foreground)_28%,var(--card))] dark:fill-[color-mix(in_oklab,var(--foreground)_9%,var(--card))] dark:stroke-[color-mix(in_oklab,var(--foreground)_34%,var(--card))]",
  blue:
    "fill-[color-mix(in_oklab,var(--color-blue-500)_16%,var(--card))] stroke-[color-mix(in_oklab,var(--color-blue-500)_65%,var(--card))] dark:fill-[color-mix(in_oklab,var(--color-blue-500)_22%,var(--card))] dark:stroke-[color-mix(in_oklab,var(--color-blue-500)_60%,var(--card))]",
  green:
    "fill-[color-mix(in_oklab,var(--color-emerald-500)_18%,var(--card))] stroke-[color-mix(in_oklab,var(--color-emerald-500)_62%,var(--card))] dark:fill-[color-mix(in_oklab,var(--color-emerald-500)_22%,var(--card))] dark:stroke-[color-mix(in_oklab,var(--color-emerald-500)_60%,var(--card))]",
  amber:
    "fill-[color-mix(in_oklab,var(--color-amber-400)_26%,var(--card))] stroke-[color-mix(in_oklab,var(--color-amber-400)_100%,var(--card))] dark:fill-[color-mix(in_oklab,var(--color-amber-400)_22%,var(--card))] dark:stroke-[color-mix(in_oklab,var(--color-amber-400)_60%,var(--card))]",
  red:
    "fill-[color-mix(in_oklab,var(--color-red-500)_14%,var(--card))] stroke-[color-mix(in_oklab,var(--color-red-500)_65%,var(--card))] dark:fill-[color-mix(in_oklab,var(--color-red-500)_22%,var(--card))] dark:stroke-[color-mix(in_oklab,var(--color-red-500)_60%,var(--card))]",
  violet:
    "fill-[color-mix(in_oklab,var(--color-violet-500)_16%,var(--card))] stroke-[color-mix(in_oklab,var(--color-violet-500)_65%,var(--card))] dark:fill-[color-mix(in_oklab,var(--color-violet-500)_22%,var(--card))] dark:stroke-[color-mix(in_oklab,var(--color-violet-500)_60%,var(--card))]",
}

/** The place for text inside each shape. */
const room: Partial<Record<ShapeKind, string>> = {
  diamond: "inset-x-[17%] inset-y-[27%]",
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
  const light = React.useId()
  return (
    <CanvasObject
      ref={root}
      label={`${kind[0].toUpperCase()}${kind.slice(1)}${text ? `: ${text}` : ""}`}
      width={width}
      height={height}
      selected={selected}
      onDoubleClick={edit}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget || event.key !== "Enter") return
        event.preventDefault()
        edit()
      }}
      className={cn("group rounded-none outline-none", className)}
      {...props}
    >
      <svg
        aria-hidden
        width={width}
        height={height}
        strokeLinejoin="round"
        className="absolute inset-0 overflow-visible drop-shadow-[0_1px_1px_rgb(0_0_0/0.06)] transition-[filter] duration-200 group-active:drop-shadow-[0_8px_10px_rgb(0_0_0/0.16)] dark:drop-shadow-[0_1px_2px_rgb(0_0_0/0.4)]"
      >
        <linearGradient id={light} x1="0" y1="0" x2="0" y2="1" className="text-white">
          <stop offset="0" stopColor="currentColor" className="[stop-opacity:0.65] dark:[stop-opacity:0.09]" />
          <stop offset="0.6" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <path
          d={path}
          className={cn(
            "fill-none stroke-transparent stroke-[14] transition-[stroke,stroke-width] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-focus-visible:stroke-brand-500 group-focus-visible:stroke-[5.5] motion-reduce:transition-none",
            props.onMove && !props.locked && !selected && "group-hover:stroke-brand-500/30 group-hover:stroke-[5.5]",
            selected && "stroke-brand-500 stroke-[5.5]"
          )}
        />
        <path d={path} strokeWidth="1.5" strokeDasharray={dashed ? "5 4" : undefined} className={paints[tone]} />
        <path d={path} fill={`url(#${light})`} className="pointer-events-none" />
      </svg>
      <div className={cn("absolute flex items-center justify-center text-center text-[13px] leading-4.5 font-medium tracking-[-0.005em]", room[kind] ?? "inset-2")}>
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
