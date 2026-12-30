"use client"

import * as React from "react"
import { Check, Users } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type TableState = "free" | "booked" | "seated" | "eating" | "paying" | "cleaning"
export type DiningTable = {
  id: string
  /** What staff call it, such as "12". */
  name: string
  seats: number
  /** The middle of the table, in percent of the room. */
  x: number
  y: number
  shape?: "round" | "square" | "long"
  state?: TableState
  /** The guest name, for a booked or taken table. */
  party?: string
  guests?: number
  /** Minutes since they sat down. For a booked table, minutes until they arrive. */
  minutes?: number
}
export type WaitingParty = { id: string; name: string; guests: number; /** Minutes they have waited. */ minutes: number }

export type TablePlanProps = {
  /** Every table, with its place in the room. */
  tables: DiningTable[]
  /** Called when a table changes state or moves. */
  onTablesChange: (tables: DiningTable[]) => void
  /** Parties without a table yet, in the order they came. */
  waiting?: WaitingParty[]
  /** Called when a waiting party gets a table. */
  onWaitingChange?: (waiting: WaitingParty[]) => void
  /** Drawn on the plan, such as a bar or a kitchen door. Numbers are percent of the room. */
  fixtures?: { label: string; x: number; y: number; width: number; height: number }[]
  className?: string
}

const states: Record<TableState, { label: string; table: string; dot: string; next?: TableState; action?: string }> = {
  free: { label: "Free", table: "bg-background ring-border dark:bg-foreground/10", dot: "bg-foreground/25" },
  booked: {
    label: "Booked",
    table: "bg-violet-100 text-violet-900 ring-violet-400/50 dark:bg-violet-950 dark:text-violet-200 dark:ring-violet-400/40",
    dot: "bg-violet-500",
    next: "seated",
    action: "They are here",
  },
  seated: {
    label: "Seated",
    table: "bg-brand-100 text-brand-900 ring-brand-400/50 dark:bg-brand-950 dark:text-brand-200 dark:ring-brand-400/40",
    dot: "bg-brand-500",
    next: "eating",
    action: "Order sent",
  },
  eating: {
    label: "Eating",
    table: "bg-emerald-100 text-emerald-900 ring-emerald-500/40 dark:bg-emerald-950 dark:text-emerald-200 dark:ring-emerald-400/35",
    dot: "bg-emerald-500",
    next: "paying",
    action: "Bring the bill",
  },
  paying: {
    label: "Paying",
    table: "bg-amber-100 text-amber-900 ring-amber-500/50 dark:bg-amber-950 dark:text-amber-200 dark:ring-amber-400/40",
    dot: "bg-amber-500",
    next: "cleaning",
    action: "Paid and left",
  },
  cleaning: {
    label: "Cleaning",
    table: "bg-muted text-muted-foreground ring-border border-dashed",
    dot: "bg-foreground/50",
    next: "free",
    action: "Table is ready",
  },
}
const lasting = (minutes: number) => (minutes >= 60 ? `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}` : `${minutes}m`)

/** Size of a table in percent of the room's width. */
function sizeOf({ shape = "square", seats }: DiningTable) {
  if (shape === "long") return { width: 9 + Math.ceil(seats / 2) * 4, height: 9.5 }
  const side = seats > 4 ? 13 : 10
  return { width: side, height: side }
}
/** Chairs around a table, as angles for a round one and as places along the edges otherwise. */
function chairsOf({ shape = "square", seats }: DiningTable) {
  if (shape === "round")
    return Array.from({ length: seats }, (_, i) => {
      const angle = (i / seats) * Math.PI * 2 - Math.PI / 2
      return { left: 50 + Math.cos(angle) * 63, top: 50 + Math.sin(angle) * 63 }
    })
  const across = shape === "long" ? Math.ceil(seats / 2) : Math.ceil(seats / 4)
  const edges = shape === "long" ? ["top", "bottom"] : ["top", "bottom", "left", "right"]
  return Array.from({ length: seats }, (_, i) => {
    const edge = edges[i % edges.length]
    const along = ((Math.floor(i / edges.length) + 0.5) / across) * 100
    const out = shape === "long" ? 16 : 13
    return edge === "top"
      ? { left: along, top: -out }
      : edge === "bottom"
        ? { left: along, top: 100 + out }
        : edge === "left"
          ? { left: -13, top: along }
          : { left: 113, top: along }
  })
}

export function TablePlan({ tables, onTablesChange, waiting = [], onWaitingChange, fixtures = [], className }: TablePlanProps) {
  const room = React.useRef<HTMLDivElement>(null)
  const [arranging, setArranging] = React.useState(false)
  const [picked, setPicked] = React.useState(() => tables.find((one) => one.state === "paying")?.id)
  const [party, setParty] = React.useState<string>()
  const [said, setSaid] = React.useState("")
  const table = tables.find((one) => one.id === picked)
  const guest = waiting.find((one) => one.id === party)
  const fits = (one: DiningTable) => Boolean(guest && (one.state ?? "free") === "free" && one.seats >= guest.guests)
  const best = guest && tables.filter(fits).sort((a, b) => a.seats - b.seats)[0]
  const change = (id: string, next: Partial<DiningTable>) => onTablesChange(tables.map((one) => (one.id === id ? { ...one, ...next } : one)))
  const seat = (one: DiningTable) => {
    change(one.id, { state: "seated", party: guest!.name, guests: guest!.guests, minutes: 0 })
    onWaitingChange?.(waiting.filter((other) => other !== guest))
    setSaid(`${guest!.name} is seated at table ${one.name}`)
    setParty(undefined)
    setPicked(one.id)
  }
  const place = (one: DiningTable, x: number, y: number) => {
    const { width, height } = sizeOf(one)
    const tall = height * 1.6
    change(one.id, {
      x: Math.min(98 - width / 2, Math.max(2 + width / 2, Math.round(x))),
      y: Math.min(96 - tall / 2, Math.max(4 + tall / 2, Math.round(y))),
    })
  }
  const taken = tables.filter((one) => ["seated", "eating", "paying"].includes(one.state ?? "free"))
  return (
    <div className={cn("@container w-full text-[13px]", className)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-muted-foreground tabular-nums">
          <span className="font-semibold text-foreground">{taken.reduce((sum, one) => sum + (one.guests ?? 0), 0)} guests</span> at {taken.length} of{" "}
          {tables.length} tables
        </p>
        <SegmentedControl
          label="What you want to do"
          options={["Service", "Arrange"]}
          value={arranging ? "Arrange" : "Service"}
          onValueChange={(next) => {
            setArranging(next === "Arrange")
            setParty(undefined)
          }}
        />
      </div>
      <div className="grid gap-3 @2xl:grid-cols-[minmax(0,1fr)_13.5rem]">
        <div
          ref={room}
          className={cn(
            "@container relative aspect-8/5 self-start overflow-hidden rounded-xl bg-muted/60 ring-1 ring-border/70 ring-inset",
            arranging && "bg-[radial-gradient(color-mix(in_oklab,var(--foreground)_18%,transparent)_1px,transparent_1.5px)] bg-size-[5%_8%]"
          )}
        >
          {fixtures.map((one) => (
            <div
              key={one.label}
              className="absolute flex items-center justify-center rounded-md bg-foreground/7 text-[11px] text-muted-foreground"
              style={{ left: `${one.x}%`, top: `${one.y}%`, width: `${one.width}%`, height: `${one.height}%` }}
            >
              <span className={cn("truncate", one.height > one.width * 1.3 && "[writing-mode:vertical-rl]")}>{one.label}</span>
            </div>
          ))}
          {tables.map((one) => {
            const state = one.state ?? "free"
            const { width, height } = sizeOf(one)
            const open = fits(one)
            return (
              <button
                key={one.id}
                type="button"
                disabled={Boolean(guest) && !open}
                aria-pressed={picked === one.id}
                aria-label={`Table ${one.name}, ${one.seats} seats, ${states[state].label.toLowerCase()}${one.party ? `, ${one.party}` : ""}${one.minutes !== undefined && state !== "free" ? `, ${one.minutes} minutes` : ""}`}
                onClick={() => (open ? seat(one) : setPicked(one.id))}
                onKeyDown={(event) => {
                  const by = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[event.key]
                  if (!arranging || !by) return
                  event.preventDefault()
                  place(one, one.x + by[0], one.y + by[1])
                }}
                onPointerDown={(event) => {
                  if (!arranging) return
                  const box = room.current!.getBoundingClientRect()
                  const [dx, dy] = [event.clientX - (one.x / 100) * box.width, event.clientY - (one.y / 100) * box.height]
                  const target = event.currentTarget
                  target.setPointerCapture(event.pointerId)
                  const drag = (move: PointerEvent) => place(one, ((move.clientX - dx) / box.width) * 100, ((move.clientY - dy) / box.height) * 100)
                  target.addEventListener("pointermove", drag)
                  target.addEventListener("lostpointercapture", () => target.removeEventListener("pointermove", drag), { once: true })
                }}
                style={{ left: `${one.x}%`, top: `${one.y}%`, width: `${width}cqw`, height: `${height}cqw` }}
                className={cn(
                  "group absolute -translate-1/2 cursor-pointer outline-none transition-opacity duration-200 disabled:cursor-default disabled:opacity-30",
                  arranging && "cursor-grab touch-none active:cursor-grabbing"
                )}
              >
                {chairsOf(one).map((chair, i) => (
                  <span
                    key={i}
                    aria-hidden
                    style={{ left: `${chair.left}%`, top: `${chair.top}%` }}
                    className={cn(
                      "absolute size-[2.6cqw] -translate-1/2 rounded-full transition-colors",
                      i < (one.guests ?? 0) && ["seated", "eating", "paying"].includes(state) ? states[state].dot : "bg-foreground/15"
                    )}
                  />
                ))}
                <span
                  className={cn(
                    "absolute inset-0 flex flex-col items-center justify-center shadow-xs ring-1 transition-[background-color,box-shadow] group-focus-visible:ring-2 group-focus-visible:ring-ring",
                    one.shape === "round" ? "rounded-full" : "rounded-lg",
                    states[state].table,
                    picked === one.id && !guest && "ring-2 ring-foreground/70",
                    open && "ring-2 ring-brand-500",
                    open && one === best && "motion-safe:animate-pulse"
                  )}
                >
                  <span className="text-xs leading-4 font-semibold tabular-nums @md:text-sm">{one.name}</span>
                  {state !== "free" && state !== "cleaning" && one.minutes !== undefined && (
                    <span className="hidden text-[11px] leading-3 tabular-nums opacity-80 @md:block">
                      {state === "booked" ? `in ${lasting(one.minutes)}` : lasting(one.minutes)}
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </div>
        <div className="grid content-start gap-3 @md:grid-cols-2 @2xl:grid-cols-1">
          <div className="min-h-34 rounded-xl p-3 ring-1 ring-border/70">
            {table ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold">Table {table.name}</h4>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span aria-hidden className={cn("size-2 rounded-full", states[table.state ?? "free"].dot)} />
                    {states[table.state ?? "free"].label}
                  </span>
                </div>
                <p className="mt-1 text-muted-foreground">
                  {table.party ? `${table.party}, ${table.guests} of ${table.seats} seats` : `${table.seats} seats`}
                  {table.party && table.minutes !== undefined && `, ${table.state === "booked" ? "in " : ""}${lasting(table.minutes)}`}
                </p>
                {arranging ? (
                  <p className="mt-3 text-xs text-pretty text-muted-foreground">Drag the table, or move it with the arrow keys.</p>
                ) : states[table.state ?? "free"].next ? (
                  <SwankButton
                    size="sm"
                    className="mt-3 w-full"
                    onClick={() => {
                      const { next } = states[table.state!]
                      change(
                        table.id,
                        next === "free" || next === "cleaning"
                          ? { state: next, party: undefined, guests: undefined, minutes: undefined }
                          : { state: next, ...(next === "seated" && { minutes: 0 }) }
                      )
                    }}
                  >
                    <Check /> {states[table.state!].action}
                  </SwankButton>
                ) : (
                  <p className="mt-3 text-xs text-pretty text-muted-foreground">
                    {waiting.length ? "Pick a waiting party to seat them here." : "Nobody is waiting."}
                  </p>
                )}
              </>
            ) : (
              <p className="py-6 text-center text-pretty text-muted-foreground">Press a table to see who is there.</p>
            )}
          </div>
          <div className="rounded-xl p-3 ring-1 ring-border/70">
            <h4 className="font-semibold">Waiting</h4>
            {waiting.length === 0 && <p className="mt-1 text-muted-foreground">Nobody right now.</p>}
            <ul className="mt-2 -mx-1.5 space-y-0.5">
              {waiting.map((one) => (
                <li key={one.id}>
                  <button
                    type="button"
                    disabled={arranging}
                    aria-pressed={party === one.id}
                    onClick={() => setParty(party === one.id ? undefined : one.id)}
                    className="flex h-9 w-full items-center gap-2 rounded-lg px-1.5 text-left outline-none transition-colors hover:bg-muted/70 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 aria-pressed:bg-brand-500/12"
                  >
                    <span className="flex w-9 shrink-0 items-center gap-1 text-xs text-muted-foreground tabular-nums">
                      <Users aria-hidden className="size-3.5" /> {one.guests}
                    </span>
                    <span className="truncate font-medium">{one.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground tabular-nums">{lasting(one.minutes)}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p role="status" className={cn("text-xs text-pretty text-muted-foreground", (guest || said) && "mt-2")}>
              {guest ? (best ? `Table ${best.name} fits best. Press any lit table.` : `No free table for ${guest.guests}.`) : said}
            </p>
          </div>
        </div>
      </div>
      <ul aria-hidden className="mt-3 flex flex-wrap gap-x-3.5 gap-y-1 text-xs text-muted-foreground">
        {Object.values(states).map((one) => (
          <li key={one.label} className="flex items-center gap-1.5">
            <span className={cn("size-2 rounded-full", one.dot)} /> {one.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
