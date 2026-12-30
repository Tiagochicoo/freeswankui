"use client"

import * as React from "react"
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignStartHorizontal,
  AlignStartVertical,
  Blend,
  RotateCw,
  SquareRoundCorner,
} from "lucide-react"

import { type CanvasRect } from "@/components/swank/canvas-object"
import { IconButton } from "@/components/swank/icon-button"
import { ScrubField } from "@/components/swank/scrub-field"
import { cn } from "@/lib/utils"

export type InspectedShape = CanvasRect & {
  angle?: number
  radius?: number
  /** From 0 to 100. */ opacity?: number
  /** A hex color. */ fill?: string
}
export type AlignTo = "left" | "center" | "right" | "top" | "middle" | "bottom"

export type ShapeInspectorProps = {
  title?: React.ReactNode
  /** Only the fields that have a value are shown. */
  shape: InspectedShape
  onShapeChange: (change: Partial<InspectedShape>) => void
  /** Adds the row of alignment buttons. */
  onAlign?: (to: AlignTo) => void
  children?: React.ReactNode
  className?: string
}

const aligns: { to: AlignTo; label: string; icon: React.ReactNode }[] = [
  { to: "left", label: "Align left", icon: <AlignStartVertical /> },
  { to: "center", label: "Align center", icon: <AlignCenterVertical /> },
  { to: "right", label: "Align right", icon: <AlignEndVertical /> },
  { to: "top", label: "Align top", icon: <AlignStartHorizontal /> },
  { to: "middle", label: "Align middle", icon: <AlignCenterHorizontal /> },
  { to: "bottom", label: "Align bottom", icon: <AlignEndHorizontal /> },
]

/** Moves a box to one side or the middle of another. */
export function alignRect(rect: CanvasRect, inside: CanvasRect, to: AlignTo): { x: number; y: number } {
  return {
    x:
      to === "left"
        ? inside.x
        : to === "center"
          ? inside.x + (inside.width - rect.width) / 2
          : to === "right"
            ? inside.x + inside.width - rect.width
            : rect.x,
    y:
      to === "top"
        ? inside.y
        : to === "middle"
          ? inside.y + (inside.height - rect.height) / 2
          : to === "bottom"
            ? inside.y + inside.height - rect.height
            : rect.y,
  }
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-2 px-3 py-3">
      <legend className="float-left mb-2 w-full text-xs text-muted-foreground">{label}</legend>
      <div className="clear-both grid grid-cols-2 gap-2">{children}</div>
    </fieldset>
  )
}

export function ShapeInspector({ title = "Shape", shape, onShapeChange, onAlign, children, className }: ShapeInspectorProps) {
  const set = (key: keyof InspectedShape) => (value: number | string) => onShapeChange({ [key]: value })
  const looks = shape.radius !== undefined || shape.opacity !== undefined || shape.fill !== undefined
  return (
    <section
      aria-label="Properties"
      className={cn("w-60 divide-y divide-border/70 rounded-2xl bg-card text-[13px] text-card-foreground shadow-xs ring-1 ring-border/70", className)}
    >
      <h3 className="truncate px-3 py-2.5 font-medium">{title}</h3>
      {onAlign && (
        <div role="group" aria-label="Align" className="flex justify-between px-2 py-1.5">
          {aligns.map((align) => (
            <IconButton key={align.to} small label={align.label} onClick={() => onAlign(align.to)}>
              {align.icon}
            </IconButton>
          ))}
        </div>
      )}
      <Group label="Position and size">
        <ScrubField label="X position" mark="X" value={Math.round(shape.x)} onValueChange={set("x")} />
        <ScrubField label="Y position" mark="Y" value={Math.round(shape.y)} onValueChange={set("y")} />
        <ScrubField label="Width" mark="W" value={Math.round(shape.width)} onValueChange={set("width")} min={1} />
        <ScrubField label="Height" mark="H" value={Math.round(shape.height)} onValueChange={set("height")} min={1} />
        {shape.angle !== undefined && (
          <ScrubField label="Angle" mark={<RotateCw />} value={shape.angle} onValueChange={set("angle")} min={-180} max={180} unit="°" />
        )}
      </Group>
      {looks && (
        <Group label="Look">
          {shape.radius !== undefined && (
            <ScrubField label="Corner radius" mark={<SquareRoundCorner />} value={shape.radius} onValueChange={set("radius")} min={0} />
          )}
          {shape.opacity !== undefined && (
            <ScrubField label="Opacity" mark={<Blend />} value={shape.opacity} onValueChange={set("opacity")} min={0} max={100} unit="%" />
          )}
          {shape.fill !== undefined && (
            <label className="relative col-span-2 flex h-7.5 items-center gap-2 rounded-lg bg-muted px-1.5 text-xs ring-ring focus-within:ring-2">
              <span aria-hidden className="size-4.5 rounded-md ring-1 ring-foreground/15 ring-inset" style={{ background: shape.fill }} />
              <span className="uppercase tabular-nums">{shape.fill.replace("#", "")}</span>
              <span className="ml-auto pr-1 text-muted-foreground">Fill</span>
              <input
                type="color"
                aria-label="Fill color"
                value={shape.fill}
                onChange={(event) => onShapeChange({ fill: event.target.value })}
                className="absolute inset-0 size-full cursor-pointer opacity-0"
              />
            </label>
          )}
        </Group>
      )}
      {children}
    </section>
  )
}
