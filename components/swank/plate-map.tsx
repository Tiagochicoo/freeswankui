"use client"

import * as React from "react"
import { Check, Copy, Droplets, Eraser } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { NumberInput } from "@/components/swank/number-input"
import { cn } from "@/lib/utils"

export type PlateWell = {
  /** The id of the sample. */
  sample: string
  /** Strength in the unit of the plate. */
  strength?: number
}
export type PlateSample = { id: string; name: string; /** A sample to compare with, such as a blank. */ control?: boolean }

export type PlateMapProps = {
  /** What can go in a well. */
  samples: PlateSample[]
  /** What is in each well, by name, such as { A1: { sample: "x", strength: 10 } }. */
  value: Record<string, PlateWell>
  onValueChange: (value: Record<string, PlateWell>) => void
  rows?: number
  columns?: number
  /** The unit of the strength, such as "µM". */
  unit?: string
  className?: string
}

const paints = ["var(--brand-600)", "var(--color-violet-600)", "var(--color-teal-600)", "var(--color-orange-600)", "var(--color-pink-600)"]
const gray = "var(--color-neutral-500)"
const nameOf = (row: number, column: number) => `${String.fromCharCode(65 + row)}${column + 1}`

export function PlateMap({ samples, value, onValueChange, rows = 8, columns = 12, unit = "µM", className }: PlateMapProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const [[from, to], setRange] = React.useState<[[number, number], [number, number]]>([
    [0, 0],
    [0, 0],
  ])
  const [sample, setSample] = React.useState(samples[0]?.id)
  const [strength, setStrength] = React.useState(100)
  const [part, setPart] = React.useState(2)
  const [copied, setCopied] = React.useState(false)
  const dragging = React.useRef(false)
  const [top, bottom] = [Math.min(from[0], to[0]), Math.max(from[0], to[0])]
  const [left, right] = [Math.min(from[1], to[1]), Math.max(from[1], to[1])]
  const inside = (row: number, column: number) => row >= top && row <= bottom && column >= left && column <= right
  const picked = Array.from({ length: bottom - top + 1 }, (_, r) =>
    Array.from({ length: right - left + 1 }, (_, c) => nameOf(top + r, left + c))
  ).flat()
  const colors = samples.filter((one) => !one.control)
  const paint = (id: string) =>
    samples.find((one) => one.id === id)?.control ? gray : paints[colors.findIndex((one) => one.id === id) % paints.length]
  const high = Math.max(1e-9, ...Object.values(value).map((well) => well.strength ?? 0))
  /** Weak wells look pale. The scale is by powers of ten, because strengths often are. */
  const depth = (well: PlateWell) =>
    well.strength === undefined ? 1 : 0.2 + 0.8 * Math.max(0, 1 + Math.log10(Math.max(1e-9, well.strength) / high) / 3)
  const show = (amount: number) =>
    amount >= 100 ? amount.toFixed(0) : amount >= 1 ? String(Number(amount.toFixed(1))) : String(Number(amount.toPrecision(2)))
  const fill = (well?: (row: number, column: number) => PlateWell) => {
    const next = { ...value }
    for (let row = top; row <= bottom; row++)
      for (let column = left; column <= right; column++) {
        if (well) next[nameOf(row, column)] = well(row, column)
        else delete next[nameOf(row, column)]
      }
    onValueChange(next)
  }
  const control = samples.find((one) => one.id === sample)?.control
  const one = value[nameOf(top, left)]
  const pick = (event: React.PointerEvent | React.MouseEvent, start: [number, number], end: [number, number]) =>
    setRange(event.shiftKey ? [from, end] : [start, end])
  const onKey = (event: React.KeyboardEvent) => {
    if (event.key === "Delete" || event.key === "Backspace") return fill()
    const by = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key]
    if (!by) return
    event.preventDefault()
    const next: [number, number] = [Math.max(0, Math.min(rows - 1, to[0] + by[0])), Math.max(0, Math.min(columns - 1, to[1] + by[1]))]
    setRange(event.shiftKey ? [from, next] : [next, next])
    root.current?.querySelector<HTMLElement>(`[data-well="${next.join()}"]`)?.focus()
  }
  const copy = async () => {
    const lines = Array.from({ length: rows }, (_, row) =>
      Array.from({ length: columns }, (_, column) => {
        const well = value[nameOf(row, column)]
        return well
          ? `${samples.find((item) => item.id === well.sample)?.name ?? well.sample}${well.strength === undefined ? "" : ` ${show(well.strength)} ${unit}`}`
          : ""
      }).join("\t")
    )
    await navigator.clipboard?.writeText(lines.join("\n")).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <div className="grid gap-5 @2xl:grid-cols-[minmax(0,1fr)_13.5rem]">
        <div
          ref={root}
          role="grid"
          aria-label={`Plate with ${rows * columns} wells`}
          aria-multiselectable
          onPointerMove={(event) => {
            if (!dragging.current) return
            const under = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>("[data-well]")
            if (under && root.current?.contains(under)) setRange([from, under.dataset.well!.split(",").map(Number) as [number, number]])
          }}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
          className="touch-none self-start rounded-2xl rounded-tl-4xl bg-muted/50 p-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_1px_3px_rgb(0_0_0/0.1)] ring-1 ring-border select-none @md:p-3 dark:shadow-none"
        >
          <div role="row" className="grid" style={{ gridTemplateColumns: `1.25rem repeat(${columns}, minmax(0, 1fr))` }}>
            <button
              type="button"
              aria-label="Select the whole plate"
              onClick={() =>
                setRange([
                  [0, 0],
                  [rows - 1, columns - 1],
                ])
              }
              className="rounded-md text-[11px] text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              ◢
            </button>
            {Array.from({ length: columns }, (_, column) => (
              <button
                key={column}
                type="button"
                aria-label={`Select column ${column + 1}`}
                onClick={(event) => pick(event, [0, column], [rows - 1, column])}
                className={cn(
                  "h-6 rounded-md text-[11px] tabular-nums outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                  column >= left && column <= right ? "font-semibold text-foreground" : "text-muted-foreground"
                )}
              >
                {column + 1}
              </button>
            ))}
          </div>
          {Array.from({ length: rows }, (_, row) => (
            <div key={row} role="row" className="grid" style={{ gridTemplateColumns: `1.25rem repeat(${columns}, minmax(0, 1fr))` }}>
              <button
                type="button"
                aria-label={`Select row ${String.fromCharCode(65 + row)}`}
                onClick={(event) => pick(event, [row, 0], [row, columns - 1])}
                className={cn(
                  "rounded-md text-[11px] outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                  row >= top && row <= bottom ? "font-semibold text-foreground" : "text-muted-foreground"
                )}
              >
                {String.fromCharCode(65 + row)}
              </button>
              {Array.from({ length: columns }, (_, column) => {
                const name = nameOf(row, column)
                const well = value[name]
                const on = inside(row, column)
                return (
                  <div
                    key={column}
                    role="gridcell"
                    data-well={`${row},${column}`}
                    tabIndex={row === to[0] && column === to[1] ? 0 : -1}
                    aria-selected={on}
                    aria-label={`${name}, ${well ? `${samples.find((item) => item.id === well.sample)?.name}${well.strength === undefined ? "" : `, ${show(well.strength)} ${unit}`}` : "empty"}`}
                    onKeyDown={onKey}
                    onPointerDown={(event) => {
                      if (event.button) return
                      dragging.current = true
                      // Touch keeps the pointer on the first well otherwise.
                      event.currentTarget.releasePointerCapture?.(event.pointerId)
                      pick(event, [row, column], [row, column])
                    }}
                    className={cn(
                      "group aspect-square cursor-cell p-[8%] outline-none",
                      on && "bg-brand-500/18",
                      on && row === top && column === left && "rounded-tl-lg",
                      on && row === top && column === right && "rounded-tr-lg",
                      on && row === bottom && column === left && "rounded-bl-lg",
                      on && row === bottom && column === right && "rounded-br-lg"
                    )}
                  >
                    <span className="block size-full overflow-hidden rounded-full bg-background shadow-[inset_0_1px_3px_rgb(0_0_0/0.22)] ring-1 ring-foreground/12 group-focus-visible:ring-2 group-focus-visible:ring-ring dark:bg-black/30">
                      {well && (
                        <span
                          className="block size-full shadow-[inset_0_2px_4px_rgb(0_0_0/0.25)] transition-[background-color,opacity] duration-300"
                          style={{ background: paint(well.sample), opacity: depth(well) }}
                        />
                      )}
                    </span>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
        <div className="min-w-0 space-y-4">
          <div aria-live="polite">
            <p className="font-semibold tabular-nums">
              {picked.length === 1 ? `Well ${picked[0]}` : `${picked[0]} to ${picked.at(-1)}, ${picked.length} wells`}
            </p>
            <p className="text-muted-foreground tabular-nums">
              {picked.length === 1
                ? one
                  ? `${samples.find((item) => item.id === one.sample)?.name}${one.strength === undefined ? "" : `, ${show(one.strength)} ${unit}`}`
                  : "Empty"
                : `${picked.filter((name) => value[name]).length} filled`}
            </p>
          </div>
          <div role="radiogroup" aria-label="Sample" className="space-y-1">
            {samples.map((item) => (
              <label
                key={item.id}
                className="flex h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 ring-1 ring-border/70 transition-colors hover:bg-muted/50 has-checked:bg-foreground/6 has-checked:ring-foreground/30 has-focus-visible:ring-2 has-focus-visible:ring-ring"
              >
                <input type="radio" className="sr-only" checked={sample === item.id} onChange={() => setSample(item.id)} />
                <span aria-hidden className="size-3 rounded-full" style={{ background: paint(item.id) }} />
                <span className="truncate font-medium">{item.name}</span>
                <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                  {Object.values(value).filter((well) => well.sample === item.id).length}
                </span>
              </label>
            ))}
          </div>
          {!control && (
            <div className="grid grid-cols-2 gap-2">
              <NumberInput label="Strength" value={strength} min={0} step={10} onValueChange={setStrength} />
              <NumberInput label="Thin by" value={part} min={2} max={10} onValueChange={setPart} />
            </div>
          )}
          <div className="grid gap-1.5">
            <SwankButton variant="primary" onClick={() => fill(() => ({ sample, ...(!control && { strength }) }))}>
              Fill {picked.length === 1 ? "this well" : `${picked.length} wells`}
            </SwankButton>
            {!control && (
              <SwankButton disabled={left === right} onClick={() => fill((_, column) => ({ sample, strength: strength / part ** (column - left) }))}>
                <Droplets /> Thin out to the right
              </SwankButton>
            )}
            <div className="grid grid-cols-2 gap-1.5">
              <SwankButton variant="ghost" onClick={() => fill()}>
                <Eraser /> Empty
              </SwankButton>
              <SwankButton variant="ghost" onClick={copy}>
                {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy"}
              </SwankButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
