"use client"

import * as React from "react"
import { BrushCleaning, Check, KeyRound, LogOut } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type HotelRoom = { id: string; name: string; type: string; /** Whether it is ready for a guest. */ clean?: boolean }
export type HotelStay = {
  id: string
  room: string
  guest: string
  /** Days after the first day on the board. */
  from: number
  nights: number
  state?: "booked" | "here" | "gone" | "blocked"
}

export type StayBoardProps = {
  /** The rows, in order. */
  rooms: HotelRoom[]
  /** Called when someone marks a room as clean or not. */
  onRoomsChange?: (rooms: HotelRoom[]) => void
  /** All stays. Those outside the shown days are left out. */
  stays: HotelStay[]
  /** Called when a stay moves, gets longer or shorter, or checks in or out. */
  onStaysChange: (stays: HotelStay[]) => void
  /** The first day on the board. */
  start: Date
  /** How many days to show. */
  days?: number
  /** Which day is today, counted from the first day. */
  today?: number
  className?: string
}

const looks = {
  booked: { label: "Booked", bar: "bg-brand-500/16 text-brand-800 ring-brand-500/35 dark:text-brand-200", dot: "bg-brand-500" },
  here: { label: "Here now", bar: "bg-emerald-600 text-white ring-emerald-700/40 dark:bg-emerald-700", dot: "bg-emerald-600" },
  gone: { label: "Checked out", bar: "bg-foreground/8 text-muted-foreground ring-border", dot: "bg-foreground/30" },
  blocked: {
    label: "Out of use",
    bar: "bg-[repeating-linear-gradient(135deg,--alpha(var(--foreground)/10%)_0_5px,transparent_5px_10px)] text-muted-foreground ring-border",
    dot: "bg-foreground/50",
  },
}
const rowHeight = 44

export function StayBoard({ rooms, onRoomsChange, stays, onStaysChange, start, days = 12, today = 0, className }: StayBoardProps) {
  const grid = React.useRef<HTMLDivElement>(null)
  const [picked, setPicked] = React.useState<string | undefined>(stays.find((one) => one.state === "booked" || !one.state)?.id)
  const [ghost, setGhost] = React.useState<HotelStay>()
  const [said, setSaid] = React.useState("")
  const dates = Array.from({ length: days }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i))
  const stay = stays.find((one) => one.id === picked)
  const room = (id: string) => rooms.find((one) => one.id === id)
  const day = (at: number) =>
    new Date(start.getFullYear(), start.getMonth(), start.getDate() + at).toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    })
  const free = (one: HotelStay) =>
    one.nights > 0 &&
    !stays.some(
      (other) => other.id !== one.id && other.room === one.room && other.from < one.from + one.nights && one.from < other.from + other.nights
    )
  const settle = (one: HotelStay) => {
    const old = stays.find((other) => other.id === one.id)!
    if (old.room === one.room && old.from === one.from && old.nights === one.nights) return
    if (!free(one)) return setSaid(`${room(one.room)?.name} is taken on those nights.`)
    onStaysChange(stays.map((other) => (other === old ? one : other)))
    setSaid(
      old.room === one.room
        ? `${one.guest} now stays ${one.nights} ${one.nights === 1 ? "night" : "nights"} from ${day(one.from)}.`
        : `${one.guest} moved to ${room(one.room)?.name}.`
    )
  }
  const drag = (event: React.PointerEvent<HTMLElement>, one: HotelStay, end: boolean) => {
    if (event.button !== 0 || one.state === "gone") return
    event.stopPropagation()
    setPicked(one.id)
    const target = event.currentTarget
    const box = grid.current!.getBoundingClientRect()
    const wide = box.width / days
    const row = rooms.findIndex((other) => other.id === one.room)
    const [x, y] = [event.clientX, event.clientY]
    let next = one
    let moving = false
    const move = (at: PointerEvent) => {
      if (!moving && Math.hypot(at.clientX - x, at.clientY - y) < 5) return
      if (!moving) target.setPointerCapture(event.pointerId)
      moving = true
      const by = Math.round((at.clientX - x) / wide)
      // A guest who is already here can change rooms, but not the day they arrived.
      next = end
        ? { ...one, nights: Math.max(1, one.nights + by) }
        : {
            ...one,
            from: one.state === "here" ? one.from : one.from + by,
            room: rooms[Math.max(0, Math.min(rooms.length - 1, row + Math.round((at.clientY - y) / rowHeight)))].id,
          }
      setGhost(next)
    }
    const stop = () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", stop)
      window.removeEventListener("pointercancel", stop)
      setGhost(undefined)
      if (moving) settle(next)
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", stop)
    window.addEventListener("pointercancel", stop)
  }
  const onKey = (event: React.KeyboardEvent, one: HotelStay) => {
    const row = rooms.findIndex((other) => other.id === one.room)
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    const up = { ArrowUp: -1, ArrowDown: 1 }[event.key]
    if (one.state === "gone" || (!by && !up)) return
    event.preventDefault()
    if (by && event.shiftKey) settle({ ...one, nights: Math.max(1, one.nights + by) })
    else if (by && one.state !== "here") settle({ ...one, from: one.from + by })
    else if (up) {
      // Skips over rooms that are taken.
      for (let at = row + up; rooms[at]; at += up) if (free({ ...one, room: rooms[at].id })) return settle({ ...one, room: rooms[at].id })
      setSaid("No free room in that direction.")
    }
  }
  const place = (one: HotelStay): React.CSSProperties => {
    // A stay starts and ends in the middle of a day, so one guest can leave when the next arrives.
    const from = Math.max(0, one.from + 0.5)
    const to = Math.min(days, one.from + one.nights + 0.5)
    return {
      left: `calc(${(from / days) * 100}% + 1px)`,
      width: `calc(${((to - from) / days) * 100}% - 2px)`,
      top: rooms.findIndex((other) => other.id === one.room) * rowHeight + 6,
    }
  }
  const busy = rooms.filter((one) =>
    stays.some((other) => other.room === one.id && other.state !== "blocked" && other.from <= today && today < other.from + other.nights)
  ).length
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="tabular-nums">
          <span className="font-semibold">{Math.round((busy / rooms.length) * 100)}% full tonight</span>
          <span className="text-muted-foreground">
            , {busy} of {rooms.length} rooms
          </span>
        </p>
        <ul aria-hidden className="flex flex-wrap gap-x-3.5 gap-y-1 text-xs text-muted-foreground">
          {Object.values(looks).map((one) => (
            <li key={one.label} className="flex items-center gap-1.5">
              <span className={cn("size-2 rounded-full", one.dot)} /> {one.label}
            </li>
          ))}
        </ul>
      </div>
      <div className="overflow-x-auto overscroll-x-contain rounded-xl ring-1 ring-border/70" tabIndex={-1}>
        <div className="grid min-w-[52rem] grid-cols-[7.5rem_minmax(0,1fr)]">
          <div className="sticky left-0 z-20 border-r border-border/70 bg-card">
            <div className="h-11 border-b border-border/70" />
            {rooms.map((one) => (
              <div key={one.id} style={{ height: rowHeight }} className="flex items-center gap-1.5 border-b border-border/60 pr-1 pl-3 last:border-0">
                <div className="min-w-0 flex-1 leading-4">
                  <p className="truncate font-medium">{one.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{one.type}</p>
                </div>
                <button
                  type="button"
                  disabled={!onRoomsChange}
                  aria-pressed={one.clean !== false}
                  aria-label={`${one.name} is clean`}
                  title={one.clean === false ? "Needs cleaning" : "Clean"}
                  onClick={() => onRoomsChange?.(rooms.map((other) => (other === one ? { ...one, clean: one.clean === false } : other)))}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-md outline-none transition-colors enabled:hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                    one.clean === false ? "text-amber-700 dark:text-amber-400" : "text-foreground/30"
                  )}
                >
                  {one.clean === false ? <BrushCleaning aria-hidden className="size-4" /> : <Check aria-hidden className="size-4" />}
                </button>
              </div>
            ))}
          </div>
          <div>
            <div
              aria-hidden
              className="grid h-11 border-b border-border/70 bg-muted/40"
              style={{ gridTemplateColumns: `repeat(${days}, minmax(0, 1fr))` }}
            >
              {dates.map((date, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex flex-col items-center justify-center text-xs leading-4",
                    i === today ? "font-semibold text-brand-700 dark:text-brand-300" : "text-muted-foreground"
                  )}
                >
                  <span>{date.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                  <span className="tabular-nums">{date.getDate()}</span>
                </div>
              ))}
            </div>
            <div
              ref={grid}
              role="group"
              aria-label="Stays"
              className="relative overflow-hidden"
              style={{
                height: rooms.length * rowHeight,
                backgroundImage:
                  "linear-gradient(to right, --alpha(var(--border)/70%) 1px, transparent 1px), linear-gradient(to bottom, transparent calc(100% - 1px), --alpha(var(--border)/70%) 1px)",
                backgroundSize: `${100 / days}% 100%, 100% ${rowHeight}px`,
              }}
            >
              <div aria-hidden className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${days}, minmax(0, 1fr))` }}>
                {dates.map((date, i) => (
                  <span
                    key={i}
                    className={cn(
                      "border-l border-border/50",
                      i === today ? "bg-brand-500/8" : [0, 6].includes(date.getDay()) && "bg-foreground/[0.025]"
                    )}
                  />
                ))}
              </div>
              {rooms.map((one, i) => (
                <span key={one.id} aria-hidden className="absolute inset-x-0 border-b border-border/60" style={{ top: (i + 1) * rowHeight - 1 }} />
              ))}
              {ghost && (
                <span
                  aria-hidden
                  style={{ ...place(ghost), height: rowHeight - 12 }}
                  className={cn(
                    "pointer-events-none absolute z-10 rounded-lg ring-2 ring-inset",
                    free(ghost) ? "bg-brand-500/15 ring-brand-500" : "bg-red-500/15 ring-red-500"
                  )}
                />
              )}
              {stays
                .filter((one) => one.from < days && one.from + one.nights > -1)
                .map((one) => {
                  const look = looks[one.state ?? "booked"]
                  const nights = `${one.nights} ${one.nights === 1 ? "night" : "nights"}`
                  return (
                    <div
                      key={one.id}
                      style={{ ...place(one), height: rowHeight - 12 }}
                      className={cn(
                        "absolute transition-[left,top,width,opacity] duration-250 ease-out motion-reduce:transition-none",
                        ghost?.id === one.id && "opacity-35"
                      )}
                    >
                      <button
                        type="button"
                        aria-pressed={picked === one.id}
                        aria-label={`${one.guest}, ${room(one.room)?.name}, ${day(one.from)}, ${nights}, ${look.label.toLowerCase()}`}
                        onPointerDown={(event) => drag(event, one, false)}
                        onClick={() => setPicked(one.id)}
                        onKeyDown={(event) => onKey(event, one)}
                        className={cn(
                          "size-full truncate rounded-lg px-2.5 text-left text-xs font-medium ring-1 outline-none ring-inset focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
                          one.state !== "gone" && "cursor-grab touch-pan-x active:cursor-grabbing",
                          look.bar,
                          picked === one.id && "shadow-md ring-2"
                        )}
                      >
                        {one.guest}
                      </button>
                      {one.state !== "gone" && (
                        <span
                          aria-hidden
                          onPointerDown={(event) => drag(event, one, true)}
                          className="absolute inset-y-0 -right-1 w-3.5 cursor-ew-resize touch-none after:absolute after:inset-y-2 after:right-2.5 after:w-0.5 after:rounded-full after:bg-current after:opacity-35"
                        />
                      )}
                    </div>
                  )
                })}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p aria-live="polite" className="min-w-0 text-muted-foreground">
          {stay ? (
            <>
              <span className="font-semibold text-foreground">{stay.guest}</span>, {room(stay.room)?.name}, {day(stay.from)} to{" "}
              {day(stay.from + stay.nights)}
            </>
          ) : (
            "Pick a stay to see it here."
          )}
          {said && <span className="block text-xs">{said}</span>}
        </p>
        {stay && (stay.state === "booked" || !stay.state || stay.state === "here") && (
          <SwankButton
            size="sm"
            variant={stay.state === "here" ? "outline" : "primary"}
            disabled={stay.state !== "here" && (stay.from > today || room(stay.room)?.clean === false)}
            onClick={() => {
              const here = stay.state === "here"
              // Leaving early gives the other nights back.
              onStaysChange(
                stays.map((one) =>
                  one === stay
                    ? { ...stay, state: here ? "gone" : "here", nights: here ? Math.max(1, Math.min(stay.nights, today - stay.from)) : stay.nights }
                    : one
                )
              )
              if (here) onRoomsChange?.(rooms.map((one) => (one.id === stay.room ? { ...one, clean: false } : one)))
              setSaid(here ? `${stay.guest} checked out. The room needs cleaning.` : `${stay.guest} checked in.`)
            }}
          >
            {stay.state === "here" ? <LogOut /> : <KeyRound />}
            {stay.state === "here"
              ? "Check out"
              : stay.from > today
                ? `Arrives ${day(stay.from)}`
                : room(stay.room)?.clean === false
                  ? "Room is not clean yet"
                  : "Check in"}
          </SwankButton>
        )}
      </div>
    </div>
  )
}
