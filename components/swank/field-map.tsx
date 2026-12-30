"use client"

import * as React from "react"
import { CalendarDays, Droplets } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type FarmField = {
  id: string
  name: string
  crop: string
  /** Color of the crop, any CSS color. */
  color: string
  /** Size in hectares. */
  size: number
  /** Corners in a 100 by 70 box. */
  points: [x: number, y: number][]
  /** Direction of the rows, in degrees. */
  rows?: number
  /** Water in the soil, from 0 to 1. */
  water: number
  /** How far the crop is, from 0 to 1. */
  growth: number
  /** What to do next. */
  next?: string
  /** Water is being given now. */
  watering?: boolean
}
export type FieldLayer = "crop" | "water" | "growth"

export type FieldMapProps = {
  /** The fields, with their shape and state. */
  fields: FarmField[]
  /** The id of the chosen field. */
  value?: string
  onValueChange: (value: string) => void
  /** What the colors stand for. */
  layer: FieldLayer
  /** Called with the layer someone picks. */
  onLayerChange: (layer: FieldLayer) => void
  /** Adds a button that starts or stops watering. */
  onWater?: (field: FarmField) => void
  /** Drawn under the fields in the same 100 by 70 box, such as a road or a pond. */
  children?: React.ReactNode
  className?: string
}

const scales = {
  water: { from: "oklch(0.93 0.04 95)", to: "oklch(0.47 0.16 250)", low: "Dry", high: "Wet" },
  growth: { from: "oklch(0.83 0.07 95)", to: "oklch(0.55 0.15 145)", low: "Just sown", high: "Ready" },
}
const shade = (layer: "water" | "growth", part: number) =>
  `color-mix(in oklab, ${scales[layer].to} ${Math.round(part * 100)}%, ${scales[layer].from})`

export function FieldMap({ fields, value, onValueChange, layer, onLayerChange, onWater, children, className }: FieldMapProps) {
  const id = React.useId()
  const field = fields.find((one) => one.id === value)
  const middle = (points: [number, number][]) => [
    points.reduce((sum, [x]) => sum + x, 0) / points.length,
    points.reduce((sum, [, y]) => sum + y, 0) / points.length,
  ]
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl
          label="Show"
          value={layer}
          onValueChange={onLayerChange}
          options={[
            { value: "crop", label: "Crop" },
            { value: "water", label: "Water" },
            { value: "growth", label: "Growth" },
          ]}
        />
        {layer === "crop" ? (
          <p className="text-xs text-muted-foreground tabular-nums">{fields.reduce((sum, one) => sum + one.size, 0).toFixed(1)} hectares</p>
        ) : (
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            {scales[layer].low}
            <span
              aria-hidden
              className="h-2 w-24 rounded-full"
              style={{ background: `linear-gradient(to right in oklab, ${scales[layer].from}, ${scales[layer].to})` }}
            />
            {scales[layer].high}
          </p>
        )}
      </div>
      <div className="grid gap-4 @2xl:grid-cols-[minmax(0,1fr)_14.5rem]">
        <svg
          viewBox="0 0 100 70"
          role="group"
          aria-label="Fields"
          className="block w-full self-start rounded-xl bg-[oklch(0.86_0.06_125)] dark:bg-[oklch(0.33_0.04_140)]"
        >
          <defs>
            {fields.map((one) => (
              <pattern
                key={one.id}
                id={`${id}${one.id}`}
                width={1.7}
                height={1.7}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${one.rows ?? 0})`}
              >
                <rect width={1.7} height={0.55 + one.growth * 0.55} fill="#000" opacity={0.14} />
                <rect y={0.1} width={1.7} height={0.2} fill="#fff" opacity={0.22} />
              </pattern>
            ))}
          </defs>
          {children}
          {fields.map((one) => {
            const points = one.points.map((point) => point.join()).join(" ")
            const [x, y] = middle(one.points)
            const chosen = one.id === value
            return (
              <g key={one.id}>
                <polygon
                  points={points}
                  role="button"
                  tabIndex={0}
                  aria-pressed={chosen}
                  aria-label={`${one.name}, ${one.crop}, ${one.size} hectares, water ${Math.round(one.water * 100)}%, growth ${Math.round(one.growth * 100)}%`}
                  onClick={() => onValueChange(one.id)}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return
                    event.preventDefault()
                    onValueChange(one.id)
                  }}
                  style={{ fill: layer === "crop" ? one.color : shade(layer, one[layer]) }}
                  strokeWidth={chosen ? 1 : 0.5}
                  strokeLinejoin="round"
                  className={cn(
                    "cursor-pointer outline-none transition-[fill,filter] duration-500 hover:brightness-108 focus-visible:stroke-[1.2] dark:brightness-80 dark:hover:brightness-92",
                    chosen ? "stroke-white" : "stroke-black/25 focus-visible:stroke-white"
                  )}
                />
                <polygon points={points} fill={`url(#${id}${one.id})`} className="pointer-events-none dark:opacity-80" />
                {one.watering && (
                  <g className="pointer-events-none fill-sky-100">
                    {[-5, 0, 5].map((shift, i) => (
                      <circle
                        key={shift}
                        cx={x + shift}
                        cy={y - 5.5}
                        r={0.9}
                        className="motion-safe:animate-bounce"
                        style={{ animationDelay: `${i * 160}ms` }}
                      />
                    ))}
                  </g>
                )}
                <g transform={`translate(${x} ${y})`} className="pointer-events-none">
                  <rect
                    x={-one.name.length * 0.95 - 1.8}
                    y={-2.5}
                    width={one.name.length * 1.9 + 3.6}
                    height={5}
                    rx={2.5}
                    className={chosen ? "fill-white" : "fill-black/55"}
                  />
                  <text y={1.15} textAnchor="middle" className={cn("text-[3.1px] font-semibold", chosen ? "fill-black" : "fill-white")}>
                    {one.name}
                  </text>
                </g>
              </g>
            )
          })}
        </svg>
        <div className="min-w-0 rounded-xl p-3.5 ring-1 ring-border/70">
          {field ? (
            <div aria-live="polite">
              <div className="flex items-center gap-2.5">
                <span aria-hidden className="size-8 rounded-lg ring-1 ring-black/10" style={{ background: field.color }} />
                <div className="min-w-0">
                  <h4 className="truncate font-semibold">{field.name}</h4>
                  <p className="text-xs text-muted-foreground">
                    {field.crop}, {field.size} hectares
                  </p>
                </div>
              </div>
              <dl className="mt-4 space-y-3">
                {(["water", "growth"] as const).map((one) => (
                  <div key={one}>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground capitalize">{one}</dt>
                      <dd className={cn("font-medium tabular-nums", one === "water" && field.water < 0.3 && "text-amber-800 dark:text-amber-400")}>
                        {Math.round(field[one] * 100)}%{one === "water" && field.water < 0.3 && ", dry"}
                      </dd>
                    </div>
                    <div aria-hidden className="mt-1 h-1.5 overflow-hidden rounded-full bg-foreground/8">
                      <div
                        className="h-full rounded-full transition-[width] duration-500"
                        style={{ width: `${field[one] * 100}%`, background: shade(one, field[one]) }}
                      />
                    </div>
                  </div>
                ))}
              </dl>
              {field.next && (
                <p className="mt-4 flex gap-2 border-t border-border/70 pt-3">
                  <CalendarDays aria-hidden className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" /> {field.next}
                </p>
              )}
              {onWater && (
                <SwankButton className="mt-3 w-full" variant={field.watering ? "outline" : "primary"} onClick={() => onWater(field)}>
                  <Droplets /> {field.watering ? "Stop watering" : "Water this field"}
                </SwankButton>
              )}
            </div>
          ) : (
            <p className="flex h-full min-h-28 items-center justify-center text-center text-muted-foreground">
              Press a field to see how it is doing.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
