"use client"

import * as React from "react"
import { ArrowLeft, Sparkles, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { NumberInput } from "@/components/swank/number-input"
import { cn } from "@/lib/utils"

export type HallArea = {
  id: string
  name: string
  price: number
  rows: number
  /** Where it starts and ends, in degrees. 0 is straight in front of the stage, and minus is to the left. */
  from: number
  to: number
  /** Distance of the first row from the stage, where 100 is right in front of it. */
  near: number
}
/** A seat is written as "area:row:seat", such as "stalls:3:14". Both numbers start at 1. */
export type HallSeatsProps = {
  /** The parts of the hall, each with its own price. */
  areas: HallArea[]
  value: string[]
  onValueChange: (value: string[]) => void
  /** Seats that are gone. */
  taken?: string[]
  /** The most seats one person can take. */
  most?: number
  /** Turns a price into text. */
  formatPrice?: (price: number) => string
  className?: string
}

const gapRow = 13
const gapSeat = 11.5
const tones = [
  { seat: "fill-violet-500", area: "fill-violet-500/14 stroke-violet-500/40", dot: "bg-violet-500" },
  { seat: "fill-brand-500", area: "fill-brand-500/14 stroke-brand-500/40", dot: "bg-brand-500" },
  { seat: "fill-teal-500", area: "fill-teal-500/14 stroke-teal-500/40", dot: "bg-teal-500" },
  { seat: "fill-amber-500", area: "fill-amber-500/14 stroke-amber-500/40", dot: "bg-amber-500" },
]
const at = (angle: number, radius: number) => {
  const turn = (angle * Math.PI) / 180
  return { x: Math.sin(turn) * radius, y: Math.cos(turn) * radius }
}
/** How many seats fit in a row. */
export const seatsInRow = (area: HallArea, row: number) =>
  Math.floor(((((area.to - area.from) * Math.PI) / 180) * (area.near + (row - 1) * gapRow)) / gapSeat)
const angleOf = (area: HallArea, row: number, seat: number) => {
  const count = seatsInRow(area, row)
  const step = (gapSeat / (area.near + (row - 1) * gapRow)) * (180 / Math.PI)
  return (area.from + area.to) / 2 + (seat - (count + 1) / 2) * step
}
function outline(area: HallArea) {
  const [near, far] = [area.near - 9, area.near + (area.rows - 1) * gapRow + 9]
  const [a, b, c, d] = [at(area.from, near), at(area.to, near), at(area.to, far), at(area.from, far)]
  return `M${a.x} ${a.y} A${near} ${near} 0 0 0 ${b.x} ${b.y} L${c.x} ${c.y} A${far} ${far} 0 0 1 ${d.x} ${d.y} Z`
}

/** A sketch of the stage from a seat. Closer seats see it larger, and seats at the side see it at an angle. */
function StageView({ angle, distance }: { angle: number; distance: number }) {
  const size = Math.min(1, 105 / distance + 0.12)
  const turn = Math.sin((angle * Math.PI) / 180)
  const [left, right] = [46 * size * (1 + turn * 0.35), 46 * size * (1 - turn * 0.35)]
  const floor = 58
  const x = 80 + turn * 14
  return (
    <svg viewBox="0 0 160 90" aria-hidden className="block w-full rounded-lg bg-neutral-900">
      <defs>
        <linearGradient id="hall-light" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`M${x - left} ${floor - left * 0.95} L${x + right} ${floor - right * 0.95} L${x + right} ${floor} L${x - left} ${floor} Z`}
        className="fill-brand-500/25"
      />
      <path
        d={`M${x - left} ${floor} L${x + right} ${floor} L${x + right * 1.18} ${floor + 7 * size} L${x - left * 1.18} ${floor + 7 * size} Z`}
        fill="#c9a27a"
      />
      {[-0.45, 0.05, 0.5].map((spot, i) => (
        <g key={i}>
          <path
            d={`M${x + spot * 60 * size} 0 L${x + spot * 60 * size - 12 * size} ${floor + 3} H${x + spot * 60 * size + 12 * size} Z`}
            fill="url(#hall-light)"
          />
          <g transform={`translate(${x + spot * 60 * size} ${floor + 3 * size}) scale(${size})`} fill="#111">
            <circle cy={-17} r={3} />
            <path d="M-4 -13 H4 L3 0 H1 L0 -5 L-1 0 H-3 Z" />
          </g>
        </g>
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={i * 20 + (turn > 0 ? 4 : -2)} cy={92} r={8.5} fill="#050505" />
      ))}
    </svg>
  )
}

export function HallSeats({ areas, value, onValueChange, taken = [], most = 6, formatPrice = (price) => `$${price}`, className }: HallSeatsProps) {
  const root = React.useRef<SVGSVGElement>(null)
  const [open, setOpen] = React.useState<string>()
  const [count, setCount] = React.useState(2)
  const [pointed, setPointed] = React.useState<string>()
  const [cursor, setCursor] = React.useState<string>()
  const [said, setSaid] = React.useState("")
  const gone = React.useMemo(() => new Set(taken), [taken])
  const far = Math.max(...areas.map((area) => area.near + area.rows * gapRow))
  const reach = Math.max(
    ...areas.flatMap((area) => [area.from, area.to].map((angle) => Math.abs(at(Math.min(90, Math.abs(angle)), area.near + area.rows * gapRow).x)))
  )
  const [width, height] = [reach * 2 + 24, far + 42]
  const areaOf = (id: string) => areas.find((area) => area.id === id)!
  const split = (seat: string) => {
    const [id, row, number] = seat.split(":")
    return { area: areaOf(id), row: Number(row), seat: Number(number) }
  }
  const zoomed = open ? areaOf(open) : undefined
  // Turns the hall so the chosen area sits in the middle, large enough to press single seats.
  const view = (() => {
    if (!zoomed) return "translate(0px, 0px) rotate(0deg) scale(1)"
    const depth = (zoomed.rows - 1) * gapRow
    const wide = (((zoomed.to - zoomed.from) * Math.PI) / 180) * (zoomed.near + depth)
    const scale = Math.min((width - 24) / wide, (height - 40) / (depth + 44))
    const middle = zoomed.near + depth / 2
    return `translate(0px, ${height / 2 - 20 - middle * scale}px) rotate(${(zoomed.from + zoomed.to) / 2}deg) scale(${scale})`
  })()
  const toggle = (seat: string) => {
    if (gone.has(seat)) return
    if (value.includes(seat)) return onValueChange(value.filter((one) => one !== seat))
    if (value.length >= most) return setSaid(`You can take ${most} seats at most.`)
    setSaid("")
    onValueChange([...value, seat])
  }
  const findBest = () => {
    let best: { score: number; seats: string[] } | undefined
    for (const area of open ? [zoomed!] : areas)
      for (let row = 1; row <= area.rows; row++) {
        const seats = seatsInRow(area, row)
        for (let from = 1; from + count - 1 <= seats; from++) {
          const group = Array.from({ length: count }, (_, i) => `${area.id}:${row}:${from + i}`)
          if (group.some((seat) => gone.has(seat))) continue
          const middle = Math.abs(angleOf(area, row, from + (count - 1) / 2))
          // A little back from the stage and close to the middle is best.
          const score = middle * 3 + Math.abs(area.near + (row - 1) * gapRow - 150)
          if (!best || score < best.score) best = { score, seats: group }
        }
      }
    if (!best) return setSaid(`No ${count} seats side by side here.`)
    onValueChange(best.seats)
    setOpen(split(best.seats[0]).area.id)
    setSaid("")
  }
  const move = (event: React.KeyboardEvent, seat: string) => {
    const { area, row, seat: number } = split(seat)
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      return toggle(seat)
    }
    if (event.key === "Escape") return setOpen(undefined)
    const step = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[event.key]
    if (!step) return
    event.preventDefault()
    const nextRow = Math.min(area.rows, Math.max(1, row + step[0]))
    const shift = step[0] ? Math.round((seatsInRow(area, nextRow) - seatsInRow(area, row)) / 2) : step[1]
    const next = `${area.id}:${nextRow}:${Math.min(seatsInRow(area, nextRow), Math.max(1, number + shift))}`
    setCursor(next)
    root.current?.querySelector<SVGElement>(`[data-seat="${next}"]`)?.focus()
  }
  const shown = pointed ?? value.at(-1)
  const spot = shown ? split(shown) : undefined
  const total = value.reduce((sum, seat) => sum + split(seat).area.price, 0)
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <div className="grid gap-4 @2xl:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="relative self-start overflow-hidden rounded-xl bg-muted/50 ring-1 ring-border/60 ring-inset">
          <svg ref={root} viewBox={`${-width / 2} -20 ${width} ${height}`} className="block w-full" onPointerLeave={() => setPointed(undefined)}>
            <g
              style={{ transform: view }}
              className="transition-transform duration-600 ease-[cubic-bezier(0.3,0,0.1,1)] motion-reduce:transition-none"
            >
              <path d="M-62 -10 H62 V28 Q0 58 -62 28 Z" className="fill-foreground/85" />
              <text y={20} textAnchor="middle" className="fill-background text-[15px] font-medium">
                Stage
              </text>
              {areas.map((area, i) => {
                const tone = tones[i % tones.length]
                const inside = open === area.id
                const middle = at((area.from + area.to) / 2, area.near + ((area.rows - 1) * gapRow) / 2)
                return (
                  <g key={area.id} className={cn("transition-opacity duration-300", open && !inside && "pointer-events-none opacity-20")}>
                    <path
                      d={outline(area)}
                      strokeWidth={1}
                      strokeLinejoin="round"
                      role={inside ? undefined : "button"}
                      tabIndex={open ? undefined : 0}
                      aria-label={inside ? undefined : `${area.name}, ${formatPrice(area.price)} a seat`}
                      onClick={() => setOpen(area.id)}
                      onKeyDown={(event) => {
                        if (event.key !== "Enter" && event.key !== " ") return
                        event.preventDefault()
                        const first = `${area.id}:1:${Math.ceil(seatsInRow(area, 1) / 2)}`
                        setOpen(area.id)
                        setCursor(first)
                        requestAnimationFrame(() => root.current?.querySelector<SVGElement>(`[data-seat="${first}"]`)?.focus())
                      }}
                      className={cn(
                        "outline-none transition-[fill,stroke-width] focus-visible:stroke-3",
                        tone.area,
                        inside ? "fill-transparent stroke-transparent" : "cursor-pointer hover:stroke-3"
                      )}
                    />
                    {Array.from({ length: area.rows }, (_, r) =>
                      Array.from({ length: seatsInRow(area, r + 1) }, (_, s) => {
                        const id = `${area.id}:${r + 1}:${s + 1}`
                        const place = at(angleOf(area, r + 1, s + 1), area.near + r * gapRow)
                        const mine = value.includes(id)
                        const off = gone.has(id)
                        return (
                          <circle
                            key={id}
                            cx={place.x}
                            cy={place.y}
                            r={mine ? 5.2 : 4.3}
                            {...(inside && {
                              "data-seat": id,
                              role: "checkbox",
                              tabIndex: id === (cursor ?? `${area.id}:1:1`) ? 0 : -1,
                              "aria-checked": mine,
                              "aria-disabled": off,
                              "aria-label": `Row ${r + 1}, seat ${s + 1}${off ? ", taken" : ""}`,
                              onClick: () => toggle(id),
                              onKeyDown: (event: React.KeyboardEvent) => move(event, id),
                              onPointerEnter: () => setPointed(off ? undefined : id),
                              onFocus: () => setPointed(off ? undefined : id),
                            })}
                            className={cn(
                              "outline-none transition-[r,fill] duration-150",
                              !inside && "pointer-events-none",
                              off
                                ? "fill-foreground/12"
                                : mine
                                  ? "fill-foreground"
                                  : cn(
                                      tone.seat,
                                      inside && "cursor-pointer hover:brightness-75 focus-visible:stroke-foreground focus-visible:stroke-2"
                                    )
                            )}
                          />
                        )
                      })
                    )}
                    {!open && (
                      <g className="pointer-events-none" transform={`translate(${middle.x} ${middle.y})`}>
                        <rect
                          x={-area.name.length * 4.2 - 9}
                          y={-12}
                          width={area.name.length * 8.4 + 18}
                          height={24}
                          rx={12}
                          className="fill-background stroke-border"
                        />
                        <text y={5} textAnchor="middle" className="fill-foreground text-[14px] font-medium">
                          {area.name}
                        </text>
                      </g>
                    )}
                  </g>
                )
              })}
            </g>
          </svg>
          {open && (
            <SwankButton size="sm" className="absolute top-2 left-2" onClick={() => setOpen(undefined)}>
              <ArrowLeft /> Whole hall
            </SwankButton>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-3 @2xl:grid-cols-1">
            <StageView angle={spot ? angleOf(spot.area, spot.row, spot.seat) : 0} distance={spot ? spot.area.near + (spot.row - 1) * gapRow : 260} />
            <p aria-live="polite">
              <span className="block font-semibold">{spot ? `Row ${spot.row}, seat ${spot.seat}` : "The whole hall"}</span>
              <span className="text-muted-foreground">
                {spot ? `${spot.area.name}, ${formatPrice(spot.area.price)}` : "Press an area to pick seats."}
              </span>
            </p>
          </div>
          <div className="flex items-end gap-2">
            <NumberInput label="Seats together" value={count} min={1} max={most} onValueChange={setCount} className="w-28" />
            <SwankButton className="h-9 flex-1" onClick={findBest}>
              <Sparkles /> Find best
            </SwankButton>
          </div>
          {value.length > 0 ? (
            <ul className="divide-y divide-border/70 rounded-xl px-3 ring-1 ring-border/70">
              {value.map((seat) => {
                const { area, row, seat: number } = split(seat)
                return (
                  <li key={seat} className="flex h-9 items-center gap-2">
                    <span aria-hidden className={cn("size-2 rounded-full", tones[areas.indexOf(area) % tones.length].dot)} />
                    <span className="truncate">
                      Row {row}, seat {number}
                    </span>
                    <span className="ml-auto text-muted-foreground tabular-nums">{formatPrice(area.price)}</span>
                    <button
                      type="button"
                      aria-label={`Remove row ${row}, seat ${number}`}
                      onClick={() => toggle(seat)}
                      className="relative -mr-1.5 rounded-md p-1 text-muted-foreground outline-none after:absolute after:-inset-1 hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X aria-hidden className="size-3.5" />
                    </button>
                  </li>
                )
              })}
              <li className="flex h-10 items-center justify-between font-semibold">
                Total <span className="tabular-nums">{formatPrice(total)}</span>
              </li>
            </ul>
          ) : (
            <ul className="space-y-1.5">
              {areas.map((area, i) => (
                <li key={area.id} className="flex items-center gap-2">
                  <span aria-hidden className={cn("size-2 rounded-full", tones[i % tones.length].dot)} />
                  <span className="truncate text-muted-foreground">{area.name}</span>
                  <span className="ml-auto tabular-nums">{formatPrice(area.price)}</span>
                </li>
              ))}
            </ul>
          )}
          <p role="status" className="text-xs text-muted-foreground empty:hidden">
            {said}
          </p>
        </div>
      </div>
    </div>
  )
}
