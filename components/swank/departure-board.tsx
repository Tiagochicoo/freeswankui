"use client"

import * as React from "react"
import { PlaneTakeoff } from "lucide-react"

import { cn } from "@/lib/utils"

export type DepartureRow = {
  id: string
  time: string
  to: string
  /** The flight or train number. */
  number: string
  gate: string
  status: string
  /** Colors the status. */
  tone?: "good" | "warn" | "bad"
}

export type DepartureBoardProps = {
  rows: DepartureRow[]
  title?: string
  /** Letters of room in each column. Longer texts are cut off. */
  widths?: { time: number; to: number; number: number; gate: number; status: number }
  /** What the gate column is called. */
  gateLabel?: string
  className?: string
}

const letters = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:-"
const half = "absolute inset-x-0 h-1/2 overflow-hidden bg-(--flap)"

/** One letter. The upper half falls over the lower half until the right letter shows. */
function Flap({ letter, wait }: { letter: string; wait: number }) {
  const [[before, shown], setPair] = React.useState([letter, letter])
  const upper = React.useRef<HTMLSpanElement>(null)
  const lower = React.useRef<HTMLSpanElement>(null)
  const now = React.useRef(letter)
  React.useEffect(() => {
    if (now.current === letter) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      now.current = letter
      setPair([letter, letter])
      return
    }
    const end = Math.max(0, letters.indexOf(letter))
    // A long way around the alphabet would take too long, so it joins in for the last few letters.
    let left = Math.min(7, (end - letters.indexOf(now.current) + letters.length) % letters.length || letters.length)
    let timer: ReturnType<typeof setTimeout>
    const step = () => {
      left--
      const next = left ? letters[(end - left + letters.length) % letters.length] : letter
      setPair([now.current, next])
      now.current = next
      if (left) timer = setTimeout(step, 75)
    }
    timer = setTimeout(step, wait)
    return () => clearTimeout(timer)
  }, [letter, wait])
  React.useLayoutEffect(() => {
    if (before === shown) return
    upper.current!.animate([{ transform: "rotateX(0deg)" }, { transform: "rotateX(-90deg)" }], { duration: 38, easing: "ease-in", fill: "both" })
    lower.current!.animate([{ transform: "rotateX(90deg)" }, { transform: "rotateX(0deg)" }], {
      duration: 38,
      delay: 38,
      easing: "ease-out",
      fill: "both",
    })
  }, [before, shown])
  const glyph = (text: string, bottom?: boolean) => (
    <span className={cn("absolute inset-x-0 flex h-[200%] items-center justify-center", bottom ? "bottom-0" : "top-0")}>{text}</span>
  )
  return (
    <span className="relative inline-block h-[1.5em] w-[0.86em] shrink-0 rounded-[2px] bg-(--flap) shadow-[0_1px_1px_rgb(0_0_0/0.4)] perspective-[6em]">
      <span className={cn(half, "top-0 rounded-t-[2px]")}>{glyph(shown)}</span>
      <span className={cn(half, "bottom-0 rounded-b-[2px]")}>{glyph(before, true)}</span>
      <span
        ref={upper}
        className={cn(half, "top-0 origin-bottom rounded-t-[2px] backface-hidden")}
        style={before === shown ? { visibility: "hidden" } : undefined}
      >
        {glyph(before)}
      </span>
      <span ref={lower} className={cn(half, "bottom-0 origin-top rounded-b-[2px] backface-hidden")}>
        {glyph(shown, true)}
      </span>
      <span className="absolute inset-x-0 top-1/2 h-px bg-black/70" />
    </span>
  )
}

function Flaps({ text, room, wait = 0, className }: { text: string; room: number; wait?: number; className?: string }) {
  return (
    <span className={cn("flex gap-[0.09em]", className)}>
      {[...text.toUpperCase().padEnd(room).slice(0, room)].map((letter, i) => (
        <Flap key={i} letter={letter} wait={wait + i * 28} />
      ))}
    </span>
  )
}

const columns = ["time", "to", "number", "gate", "status"] as const

export function DepartureBoard({
  rows,
  title = "Departures",
  widths = { time: 5, to: 12, number: 6, gate: 3, status: 9 },
  gateLabel = "Gate",
  className,
}: DepartureBoardProps) {
  const names = { time: "Time", to: "To", number: "Number", gate: gateLabel, status: "Status" }
  // Starts blank, so the first rows flip into place.
  const [ready, setReady] = React.useState(false)
  React.useEffect(() => setReady(true), [])
  const text = (row: DepartureRow, column: (typeof columns)[number]) => (ready ? row[column] : "")
  return (
    <section
      aria-label={title}
      className={cn(
        "@container w-full overflow-hidden rounded-2xl bg-neutral-900 bg-linear-to-b from-white/6 to-transparent text-neutral-100 shadow-lg ring-1 ring-black/40 [--flap:oklch(0.27_0_0)] dark:ring-white/12",
        className
      )}
    >
      <h3 className="flex items-center gap-2.5 px-4 pt-4 pb-3 text-lg font-semibold tracking-[-0.02em] @2xl:px-5">
        <span aria-hidden className="flex size-7 items-center justify-center rounded-md bg-amber-400 text-neutral-900">
          <PlaneTakeoff className="size-4" />
        </span>
        {title}
      </h3>
      {/* Screen readers get a normal table. */}
      <table className="sr-only">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{names[column]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column}>{row[column]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div aria-hidden className="px-4 pb-4 font-mono font-medium @2xl:px-5 @2xl:pb-5">
        <div className="hidden justify-between pb-1.5 font-sans text-xs text-neutral-400 @2xl:flex">
          {columns.map((column) => (
            <span key={column} style={{ width: `calc(${widths[column]} * 0.95 * var(--letter))` }} className="[--letter:15px] @3xl:[--letter:17px]">
              {names[column]}
            </span>
          ))}
        </div>
        <ul className="space-y-2.5 @2xl:space-y-1.5">
          {rows.map((row, r) => (
            <li
              key={row.id}
              className="flex flex-wrap justify-between gap-x-2 gap-y-1 border-t border-white/8 pt-2.5 text-[15px] leading-none first:border-0 first:pt-0 @2xl:flex-nowrap @2xl:border-0 @2xl:pt-0 @3xl:text-[17px]"
            >
              <Flaps text={text(row, "time")} room={widths.time} wait={r * 90} className="text-amber-300" />
              <Flaps text={text(row, "to")} room={widths.to} wait={r * 90 + 80} />
              <Flaps text={text(row, "number")} room={widths.number} wait={r * 90 + 160} className="text-neutral-300" />
              <Flaps text={text(row, "gate")} room={widths.gate} wait={r * 90 + 220} />
              <Flaps
                text={text(row, "status")}
                room={widths.status}
                wait={r * 90 + 260}
                className={
                  row.tone === "good"
                    ? "text-emerald-400"
                    : row.tone === "warn"
                      ? "text-amber-300"
                      : row.tone === "bad"
                        ? "text-red-400"
                        : "text-neutral-300"
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
