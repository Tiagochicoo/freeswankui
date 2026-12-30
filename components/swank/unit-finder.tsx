"use client"

import * as React from "react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Slider } from "@/components/swank/slider"
import { cn } from "@/lib/utils"

export type BuildingUnit = {
  id: string
  /** Counted from the ground, which is 0. */
  floor: number
  /** Its place on the floor, from left to right, starting at 0. */
  place: number
  rooms: number
  /** In square meters. */
  area: number
  price: number
  state?: "free" | "held" | "sold"
  /** The side it looks out on, such as "South". */
  facing?: string
}

export type UnitFinderProps = {
  /** Every home in the building. */
  units: BuildingUnit[]
  /** The id of the chosen home. */
  value?: string
  onValueChange: (value: string) => void
  /** Called from the button on a free home. */
  onAsk?: (unit: BuildingUnit) => void
  /** Turns a price into text. */
  formatPrice?: (price: number) => string
  className?: string
}

/** A simple plan made from the number of rooms, to give an idea of the size. */
function RoomSketch({ rooms, area }: { rooms: number; area: number }) {
  const beds = Math.max(1, rooms - 1)
  const wall = "fill-background stroke-foreground/55"
  const cell = 152 / beds
  return (
    <svg
      viewBox="0 0 160 112"
      role="img"
      aria-label={`Sketch of a home with ${rooms} rooms, ${area} square meters`}
      className="w-full"
      strokeWidth={2.5}
    >
      {Array.from({ length: beds }, (_, i) => (
        <g key={i}>
          <rect x={4 + i * cell} y={4} width={cell} height={46} className={wall} />
          <rect
            x={4 + i * cell + cell / 2 - 12}
            y={8}
            width={24}
            height={26}
            rx={3}
            strokeWidth={1.2}
            className="fill-foreground/6 stroke-foreground/30"
          />
          <path d={`M${4 + i * cell + cell / 2 - 12} 17 h24`} strokeWidth={1.2} className="stroke-foreground/30" />
          <path d={`M${4 + i * cell + 8} 50 h12`} strokeWidth={4} className="stroke-background" />
          <path d={`M${4 + i * cell + 8} 50 v-12 a12 12 0 0 1 12 12`} strokeWidth={1} className="fill-none stroke-foreground/35" />
        </g>
      ))}
      <rect x={4} y={50} width={38} height={58} className={wall} />
      <rect x={10} y={56} width={14} height={26} rx={6} strokeWidth={1.2} className="fill-brand-500/15 stroke-brand-500/60" />
      <circle cx={33} cy={98} r={5} strokeWidth={1.2} className="fill-brand-500/15 stroke-brand-500/60" />
      <rect x={42} y={50} width={114} height={58} className={wall} />
      <path d="M42 62 v14" strokeWidth={4} className="stroke-background" />
      <rect x={54} y={90} width={36} height={13} rx={4} strokeWidth={1.2} className="fill-foreground/6 stroke-foreground/30" />
      <circle cx={118} cy={78} r={9} strokeWidth={1.2} className="fill-foreground/6 stroke-foreground/30" />
      <path d="M106 105 h42" strokeWidth={5} className="stroke-brand-400" />
      <path d="M148 56 v22" strokeWidth={6} className="stroke-foreground/20" />
    </svg>
  )
}

export function UnitFinder({
  units,
  value,
  onValueChange,
  onAsk,
  formatPrice = (price) => `$${Math.round(price / 1000)}k`,
  className,
}: UnitFinderProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const prices = units.map((one) => one.price)
  const [low, high] = [Math.min(...prices), Math.max(...prices)]
  const [most, setMost] = React.useState(high)
  const [rooms, setRooms] = React.useState("Any")
  const floors = [...new Set(units.map((one) => one.floor))].sort((a, b) => b - a)
  const columns = Math.max(...units.map((one) => one.place)) + 1
  const fits = (one: BuildingUnit) => (one.state ?? "free") === "free" && one.price <= most && (rooms === "Any" || one.rooms === Number(rooms))
  const found = units.filter(fits)
  const chosen = units.find((one) => one.id === value)
  const label = (floor: number) => (floor === 0 ? "Ground floor" : `Floor ${floor}`)
  const move = (event: React.KeyboardEvent, unit: BuildingUnit) => {
    const step = { ArrowUp: [1, 0], ArrowDown: [-1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key]
    if (!step) return
    event.preventDefault()
    const next = units.find((one) => one.floor === unit.floor + step[0] && one.place === unit.place + step[1])
    if (!next) return
    onValueChange(next.id)
    root.current?.querySelector<HTMLElement>(`[data-unit="${CSS.escape(next.id)}"]`)?.focus()
  }
  return (
    <div ref={root} className={cn("@container w-full text-[13px]", className)}>
      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <SegmentedControl
          label="Rooms"
          value={rooms}
          onValueChange={setRooms}
          options={[
            "Any",
            ...[...new Set(units.map((one) => one.rooms))]
              .sort()
              .map((one) => ({ value: String(one), label: `${one} ${one === 1 ? "room" : "rooms"}` })),
          ]}
        />
        <Slider
          label="Up to"
          className="max-w-72 min-w-56 flex-1 [&>label]:min-w-0"
          value={most}
          min={low}
          max={high}
          step={5000}
          format={formatPrice}
          onValueChange={setMost}
        />
        <p role="status" className="ml-auto text-muted-foreground tabular-nums">
          <span className="font-semibold text-foreground">{found.length}</span> of {units.length} homes
        </p>
      </div>
      <div className="grid gap-4 @2xl:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="overflow-hidden rounded-xl bg-linear-to-b from-sky-200/70 to-sky-50 px-4 pt-6 dark:from-indigo-950 dark:to-slate-900 @md:px-8">
          <div className="mx-auto max-w-md">
            <div aria-hidden className="mx-auto h-3 w-1/4 rounded-t-sm bg-stone-400 dark:bg-stone-700" />
            <div aria-hidden className="-mx-1.5 h-2.5 rounded-t-sm bg-stone-500 dark:bg-stone-600" />
            <div className="bg-stone-200 px-2 py-2.5 shadow-[inset_-14px_0_24px_-14px_rgb(0_0_0/0.25)] dark:bg-stone-800 @md:px-3">
              {floors.map((floor) => (
                <div
                  key={floor}
                  role="group"
                  aria-label={label(floor)}
                  className="relative grid gap-1.5 border-b-2 border-stone-300 py-1.5 last:border-0 dark:border-stone-700/70 @md:gap-2.5"
                  style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
                >
                  {units
                    .filter((one) => one.floor === floor)
                    .sort((a, b) => a.place - b.place)
                    .map((one) => {
                      const lit = fits(one)
                      const state = one.state ?? "free"
                      return (
                        <button
                          key={one.id}
                          type="button"
                          data-unit={one.id}
                          tabIndex={one === (chosen ?? units[0]) ? 0 : -1}
                          aria-pressed={one.id === value}
                          aria-label={`${one.id}, ${one.rooms} ${one.rooms === 1 ? "room" : "rooms"}, ${one.area} square meters, ${state === "free" ? formatPrice(one.price) : state}${lit ? "" : ", does not fit"}`}
                          style={{ gridColumnStart: one.place + 1 }}
                          onClick={() => onValueChange(one.id)}
                          onKeyDown={(event) => move(event, one)}
                          className="group relative cursor-pointer rounded-sm p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span
                            aria-hidden
                            className={cn(
                              "absolute inset-0 rounded-sm transition-shadow",
                              one.id === value && "bg-brand-500/25 ring-2 ring-brand-600 dark:ring-brand-400"
                            )}
                          />
                          <span aria-hidden className="relative flex h-8 gap-1 @md:h-9">
                            {Array.from({ length: Math.min(3, one.rooms) }, (_, i) => (
                              <span
                                key={i}
                                className={cn(
                                  "relative flex-1 overflow-hidden border-2 border-stone-50 transition-[background-color,box-shadow] duration-500 dark:border-stone-600",
                                  lit
                                    ? "bg-amber-300 shadow-[0_0_10px_rgb(252_200_60/0.75)] group-hover:bg-amber-200"
                                    : "bg-slate-500/70 group-hover:bg-slate-400 dark:bg-slate-900"
                                )}
                              >
                                <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-stone-50 dark:bg-stone-600" />
                                {state === "sold" && <span className="absolute inset-x-0 top-0 h-3/5 bg-stone-100 dark:bg-stone-500/60" />}
                              </span>
                            ))}
                          </span>
                          <span
                            aria-hidden
                            className="relative mt-0.5 block h-2 rounded-b-[1px] border border-stone-500/60 bg-[repeating-linear-gradient(to_right,var(--color-stone-500)_0_1px,transparent_1px_4px)] dark:border-stone-500/50"
                          />
                        </button>
                      )
                    })}
                </div>
              ))}
            </div>
            <div aria-hidden className="relative flex h-9 justify-center bg-stone-300 dark:bg-stone-700">
              <span className="mt-1.5 flex w-14 gap-0.5 border-2 border-b-0 border-stone-500 bg-stone-500 dark:border-stone-900 dark:bg-stone-900">
                <span className="flex-1 bg-amber-100 dark:bg-amber-200/80" />
                <span className="flex-1 bg-amber-100 dark:bg-amber-200/80" />
              </span>
            </div>
          </div>
          <div aria-hidden className="-mx-8 h-3 bg-emerald-700/50 dark:bg-emerald-900" />
        </div>
        <div className="min-w-0 rounded-xl p-3.5 ring-1 ring-border/70">
          {chosen ? (
            <div aria-live="polite">
              <div className="rounded-lg bg-muted/60 p-3">
                <RoomSketch rooms={chosen.rooms} area={chosen.area} />
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-base font-semibold tracking-[-0.01em]">Home {chosen.id}</h4>
                  <p className="text-muted-foreground">{label(chosen.floor)}</p>
                </div>
                <Badge tone={chosen.state === "sold" ? "gray" : chosen.state === "held" ? "amber" : "green"}>
                  {chosen.state === "sold" ? "Sold" : chosen.state === "held" ? "On hold" : "Free"}
                </Badge>
              </div>
              <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-border/70 pt-3">
                {[
                  ["Rooms", chosen.rooms],
                  ["Size", `${chosen.area} m²`],
                  ["Facing", chosen.facing ?? "Street"],
                ].map(([name, text]) => (
                  <div key={name}>
                    <dt className="text-xs text-muted-foreground">{name}</dt>
                    <dd className="font-medium">{text}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3.5 flex items-center justify-between gap-2">
                <p
                  className={cn(
                    "text-xl font-semibold tracking-[-0.03em] tabular-nums",
                    chosen.state === "sold" && "text-muted-foreground line-through"
                  )}
                >
                  {formatPrice(chosen.price)}
                </p>
                {onAsk && (
                  <SwankButton variant="primary" disabled={chosen.state === "sold"} onClick={() => onAsk(chosen)}>
                    Book a visit
                  </SwankButton>
                )}
              </div>
            </div>
          ) : (
            <p className="flex h-full min-h-40 items-center justify-center text-center text-pretty text-muted-foreground">
              Press a window to look inside.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
