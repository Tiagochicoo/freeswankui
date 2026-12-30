"use client"

import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

export type CabinClass = {
  name: string
  /** First and last row, counted from the front. */
  rows: [from: number, to: number]
  /** Seat letters from left to right, with a space for the aisle, such as "ABC DEF". */
  layout: string
  /** Added to the fare, per seat. */
  price?: number
}
export type CabinTraveler = { id: string; name: string }

export type CabinSeatsProps = {
  /** The parts of the cabin, from front to back. */
  cabin: CabinClass[]
  /** Everyone who needs a seat. */
  travelers: CabinTraveler[]
  /** The seat of each traveler, by traveler id, such as { ana: "12A" }. */
  value: Record<string, string>
  onValueChange: (value: Record<string, string>) => void
  /** Seats that are gone, such as ["3A", "3B"]. */
  taken?: string[]
  /** Rows beside an exit. They have more legroom. */
  exitRows?: number[]
  /** Added to the price of a seat in an exit row. */
  exitPrice?: number
  /** First and last row over the wings. */
  wings?: [from: number, to: number]
  /** Turns a price into text. */
  formatPrice?: (price: number) => string
  className?: string
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")

export function CabinSeats({
  cabin,
  travelers,
  value,
  onValueChange,
  taken = [],
  exitRows = [],
  exitPrice = 0,
  wings,
  formatPrice = (price) => `$${price}`,
  className,
}: CabinSeatsProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState(travelers.find((one) => !value[one.id])?.id ?? travelers[0]?.id)
  const [pointed, setPointed] = React.useState<string>()
  const gone = new Set(taken)
  const holder = (seat: string) => travelers.find((one) => value[one.id] === seat)
  const rows = cabin.flatMap((part) =>
    Array.from({ length: part.rows[1] - part.rows[0] + 1 }, (_, i) => ({ row: part.rows[0] + i, part, first: i === 0 }))
  )
  const priceOf = (row: number, part: CabinClass) => (part.price ?? 0) + (exitRows.includes(row) ? exitPrice : 0)
  const seatInfo = (seat: string) => {
    const row = parseInt(seat)
    const part = rows.find((one) => one.row === row)!.part
    const at = part.layout.indexOf(seat.replace(/\d+/, ""))
    const beside = [part.layout[at - 1], part.layout[at + 1]]
    const place = at === 0 || at === part.layout.length - 1 ? "Window" : beside.includes(" ") ? "Aisle" : "Middle"
    return { row, part, place, price: priceOf(row, part), exit: exitRows.includes(row) }
  }
  const [cursor, setCursor] = React.useState(() => Object.values(value)[0] ?? `${rows[0].row}${rows[0].part.layout[0]}`)
  const choose = (seat: string) => {
    setCursor(seat)
    if (gone.has(seat)) return
    const owner = holder(seat)
    if (owner) {
      if (owner.id !== active) return setActive(owner.id)
      const { [owner.id]: _, ...rest } = value
      return onValueChange(rest)
    }
    const next = { ...value, [active]: seat }
    onValueChange(next)
    const waiting = travelers.find((one) => !next[one.id])
    if (waiting) setActive(waiting.id)
  }
  const move = (event: React.KeyboardEvent, seat: string) => {
    const step = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key]
    if (!step) return
    event.preventDefault()
    const at = rows.findIndex((one) => one.row === parseInt(seat))
    const letters = rows[at].part.layout.replaceAll(" ", "")
    const side = letters.indexOf(seat.replace(/\d+/, "")) / Math.max(1, letters.length - 1)
    const next = rows[at + step[0]]
    if (!next) return
    const line = next.part.layout.replaceAll(" ", "")
    const letter = line[step[1] ? letters.indexOf(seat.replace(/\d+/, "")) + step[1] : Math.round(side * (line.length - 1))]
    if (!letter) return
    setCursor(`${next.row}${letter}`)
    root.current?.querySelector<HTMLElement>(`[data-seat="${next.row}${letter}"]`)?.focus()
  }
  const total = Object.values(value).reduce((sum, seat) => sum + seatInfo(seat).price, 0)
  const shown = pointed ?? value[active]
  const info = shown && seatInfo(shown)
  return (
    <div ref={root} className={cn("@container w-full text-[13px]", className)}>
      <div role="radiogroup" aria-label="Choose a seat for" className="grid gap-1.5 @sm:grid-cols-2">
        {travelers.map((one) => (
          <label
            key={one.id}
            className="flex h-12 cursor-pointer items-center gap-2.5 rounded-xl px-2.5 ring-1 ring-border/70 transition-[background-color,box-shadow] hover:bg-muted/50 has-checked:bg-brand-500/8 has-checked:ring-2 has-checked:ring-brand-500 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
          >
            <input type="radio" className="sr-only" checked={active === one.id} onChange={() => setActive(one.id)} />
            <span
              aria-hidden
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold",
                value[one.id] ? "bg-brand-600 text-white dark:bg-brand-500" : "bg-foreground/8 text-muted-foreground"
              )}
            >
              {initials(one.name)}
            </span>
            <span className="min-w-0 flex-1 truncate font-medium">{one.name}</span>
            <span className={cn("tabular-nums", value[one.id] ? "font-semibold" : "text-xs text-muted-foreground")}>
              {value[one.id] ?? "No seat"}
            </span>
          </label>
        ))}
      </div>
      <div className="relative mt-3 overflow-hidden rounded-xl bg-muted/50 ring-1 ring-border/60 ring-inset">
        <div className="h-96 overflow-y-auto overscroll-contain px-2 pt-5 pb-6" onPointerLeave={() => setPointed(undefined)}>
          <div className="relative mx-auto w-fit rounded-t-[50%_7rem] rounded-b-[45%_5rem] bg-background px-4 pt-20 pb-14 shadow-sm ring-1 ring-border dark:bg-card">
            {/* The cockpit windows. */}
            <svg aria-hidden viewBox="0 0 80 26" className="absolute top-6 left-1/2 w-20 -translate-x-1/2 fill-foreground/12">
              <path d="M38 3 C25 4 14 9 7 17 L19 23 C25 19 31 17 38 17 Z M42 3 C55 4 66 9 73 17 L61 23 C55 19 49 17 42 17 Z" />
            </svg>
            <div className="relative space-y-1">
              {rows.map(({ row, part, first }) => {
                const exit = exitRows.includes(row)
                const wing = wings && row >= wings[0] && row <= wings[1]
                return (
                  <React.Fragment key={row}>
                    {first && (
                      <div className="pt-3 pb-1 text-center first:pt-0">
                        <p className="text-xs font-medium">
                          {part.name}
                          {part.price ? <span className="font-normal text-muted-foreground"> from +{formatPrice(part.price)}</span> : null}
                        </p>
                        <div aria-hidden className="mt-1 flex justify-center gap-1 text-[11px] text-muted-foreground">
                          {[...part.layout].map((letter, i) => (
                            <span key={i} className={cn("text-center", letter === " " ? "w-6" : part.layout.length > 6 ? "w-8" : "w-10")}>
                              {letter}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className={cn("relative flex justify-center gap-1", exit && "mt-3!")}>
                      {wing && (
                        <>
                          <span aria-hidden className="absolute -inset-y-0.5 -left-[13rem] w-48 bg-foreground/8" />
                          <span aria-hidden className="absolute -inset-y-0.5 -right-[13rem] w-48 bg-foreground/8" />
                        </>
                      )}
                      {exit && (
                        <span
                          aria-hidden
                          className="absolute -inset-x-3.5 -top-2.5 flex justify-between text-[9px] font-bold tracking-wide text-emerald-700 dark:text-emerald-400"
                        >
                          <span>EXIT</span>
                          <span>EXIT</span>
                        </span>
                      )}
                      {[...part.layout].map((letter, i) => {
                        if (letter === " ")
                          return (
                            <span key={i} aria-hidden className="flex w-6 items-center justify-center text-[11px] text-muted-foreground tabular-nums">
                              {row}
                            </span>
                          )
                        const seat = `${row}${letter}`
                        const owner = holder(seat)
                        const off = gone.has(seat)
                        const { place, price } = seatInfo(seat)
                        return (
                          <button
                            key={i}
                            type="button"
                            data-seat={seat}
                            tabIndex={seat === cursor ? 0 : -1}
                            aria-disabled={off}
                            aria-pressed={Boolean(owner)}
                            aria-label={`Seat ${seat}, ${place.toLowerCase()}, ${off ? "taken" : owner ? owner.name : price ? `plus ${formatPrice(price)}` : "no extra cost"}`}
                            onClick={() => choose(seat)}
                            onKeyDown={(event) => move(event, seat)}
                            onPointerEnter={(event) => event.pointerType === "mouse" && setPointed(off ? undefined : seat)}
                            onFocus={() => setPointed(off ? undefined : seat)}
                            onBlur={() => setPointed(undefined)}
                            className={cn(
                              "relative flex h-9 items-start justify-center rounded-t-lg rounded-b-md pt-1.5 text-[11px] font-semibold outline-none transition-[background-color,scale] duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
                              // The cushion at the front edge of the seat.
                              "after:absolute after:inset-x-1 after:bottom-1 after:h-1.5 after:rounded-full after:bg-current after:opacity-20",
                              part.layout.length > 6 ? "w-8" : "w-10",
                              off
                                ? "cursor-not-allowed bg-foreground/6 text-foreground/25"
                                : owner
                                  ? cn("bg-brand-600 text-white dark:bg-brand-500", owner.id === active && "ring-2 ring-brand-500/35")
                                  : price >= (cabin[0].price || Infinity)
                                    ? "bg-violet-500/18 text-violet-700 hover:bg-violet-500/30 dark:text-violet-300"
                                    : exit
                                      ? "bg-emerald-500/18 text-emerald-700 hover:bg-emerald-500/30 dark:text-emerald-300"
                                      : "bg-brand-500/14 text-brand-700 hover:bg-brand-500/28 dark:text-brand-300",
                              !off && "active:scale-90"
                            )}
                          >
                            {owner ? initials(owner.name) : off ? <X aria-hidden className="size-3.5" /> : null}
                          </button>
                        )
                      })}
                    </div>
                  </React.Fragment>
                )
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 flex min-h-10 items-center justify-between gap-3">
        <p aria-live="polite">
          {info ? (
            <>
              <span className="font-semibold">{shown}</span>
              <span className="text-muted-foreground">
                {" "}
                {info.place}
                {info.exit && ", extra legroom"}, {info.price ? `+${formatPrice(info.price)}` : "no extra cost"}
              </span>
            </>
          ) : (
            <span className="text-muted-foreground">Press a free seat to choose it.</span>
          )}
        </p>
        <p className="shrink-0 text-right">
          <span className="block text-xs text-muted-foreground">Seats</span>
          <span className="font-semibold tabular-nums">{total ? `+${formatPrice(total)}` : formatPrice(0)}</span>
        </p>
      </div>
    </div>
  )
}
