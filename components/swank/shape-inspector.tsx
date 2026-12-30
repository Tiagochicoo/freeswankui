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
  Link2,
  RotateCw,
  SquareRoundCorner,
  Unlink2,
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
    <fieldset className="px-3 pt-2.5 pb-3">
      <legend className="float-left mb-2 w-full text-xs font-medium text-muted-foreground">{label}</legend>
      <div className="clear-both grid grid-cols-2 gap-2">{children}</div>
    </fieldset>
  )
}

/** The color as text. A half-typed value stays put until it is a whole color. */
function FillField({ fill, onFill }: { fill: string; onFill: (fill: string) => void }) {
  const [draft, setDraft] = React.useState<string>()
  return (
    <div className="col-span-2 flex h-8 items-center gap-1 rounded-lg bg-muted pl-1.5 text-xs ring-1 ring-transparent transition-shadow ring-inset focus-within:ring-2 focus-within:ring-ring hover:not-focus-within:ring-foreground/10 pointer-coarse:h-10">
      <label className="relative size-5 shrink-0 cursor-pointer">
        <span
          aria-hidden
          className="absolute inset-0 rounded-md shadow-[inset_0_0_0_1px_rgb(0_0_0/0.14),inset_0_1px_1px_rgb(255_255_255/0.3)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18)]"
          style={{ background: fill }}
        />
        <input
          type="color"
          aria-label="Fill color"
          value={fill}
          onChange={(event) => onFill(event.target.value)}
          className="absolute -inset-1.5 size-8 cursor-pointer opacity-0"
        />
      </label>
      <input
        aria-label="Fill color as hex"
        spellCheck={false}
        maxLength={7}
        value={draft ?? fill.replace("#", "").toUpperCase()}
        onFocus={(event) => event.target.select()}
        onChange={(event) => {
          setDraft(event.target.value)
          const hex = event.target.value.replace("#", "")
          if (/^[\da-f]{6}$/i.test(hex)) onFill(`#${hex.toLowerCase()}`)
        }}
        onBlur={() => setDraft(undefined)}
        onKeyDown={(event) => event.stopPropagation()}
        className="h-full w-0 min-w-0 flex-1 bg-transparent px-1 font-medium uppercase tabular-nums outline-none"
      />
      <span className="pr-2.5 text-muted-foreground">Fill</span>
    </div>
  )
}

export function ShapeInspector({ title = "Shape", shape, onShapeChange, onAlign, children, className }: ShapeInspectorProps) {
  const set = (key: keyof InspectedShape) => (value: number | string) => onShapeChange({ [key]: value })
  const [linked, setLinked] = React.useState(false)
  const ratio = shape.width / shape.height || 1
  const resize = (side: "width" | "height") => (value: number) =>
    onShapeChange(
      !linked
        ? { [side]: value }
        : side === "width"
          ? { width: value, height: Math.max(1, Math.round(value / ratio)) }
          : { height: value, width: Math.max(1, Math.round(value * ratio)) }
    )
  const looks = shape.radius !== undefined || shape.opacity !== undefined || shape.fill !== undefined
  return (
    <section
      aria-label="Properties"
      className={cn("w-60 divide-y divide-border/70 rounded-2xl bg-card text-[13px] text-card-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_1px_2px_rgb(0_0_0/0.05),0_12px_28px_-14px_rgb(0_0_0/0.2)] ring-1 ring-border", className)}
    >
      <h3 className="truncate flex items-center gap-2 px-3 py-2.5 font-medium [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground">{title}</h3>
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
        <ScrubField label="Width" mark="W" value={Math.round(shape.width)} onValueChange={resize("width")} min={1} />
        <ScrubField label="Height" mark="H" value={Math.round(shape.height)} onValueChange={resize("height")} min={1} />
        {shape.angle !== undefined && (
          <ScrubField label="Angle" mark={<RotateCw />} value={shape.angle} onValueChange={set("angle")} min={-180} max={180} unit="°" />
        )}
        <button
          type="button"
          aria-pressed={linked}
          onClick={() => setLinked(!linked)}
          className={cn(
            "flex h-8 items-center gap-2 rounded-lg px-2.5 text-xs text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:h-10 [&_svg]:size-3.5",
            linked && "bg-brand-500/12 text-brand-700 hover:bg-brand-500/16 hover:text-brand-700 dark:text-brand-300 dark:hover:text-brand-300"
          )}
        >
          {linked ? <Link2 aria-hidden /> : <Unlink2 aria-hidden />}
          Keep ratio
        </button>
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
            <FillField fill={shape.fill} onFill={(fill) => onShapeChange({ fill })} />
          )}
        </Group>
      )}
      {children}
    </section>
  )
}
