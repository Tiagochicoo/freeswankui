"use client"

import * as React from "react"
import { Check, GlassWater, Sparkles, TriangleAlert } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type Pallet = {
  id: string
  name: string
  /** In kilograms. */
  weight: number
  /** Which stop it gets off at. 1 is the first. */
  stop: number
  /** Nothing may be placed in front of it, or it needs care. Shows a small mark. */
  fragile?: boolean
}
/** The most weight in kilograms on the truck's coupling, on the trailer's axles, and in total. */
export type LoadLimits = { coupling: number; axles: number; total: number }

export type TruckLoadProps = {
  /** Everything that has to go. What has no place in `value` waits on the dock. */
  pallets: Pallet[]
  /** Which pallet stands on each place, by place number. Place 0 is front left, 1 is front right, 2 is behind 0. */
  value: Record<number, string>
  onValueChange: (value: Record<number, string>) => void
  /** Rows of two pallets. */
  rows?: number
  /** What the truck may carry, in kilograms. */
  limits?: LoadLimits
  className?: string
}

const stopTones = [
  { box: "bg-brand-500/18 text-brand-800 ring-brand-500/45 dark:text-brand-200", dot: "bg-brand-500" },
  { box: "bg-violet-500/18 text-violet-800 ring-violet-500/45 dark:text-violet-200", dot: "bg-violet-500" },
  { box: "bg-teal-500/18 text-teal-800 ring-teal-500/45 dark:text-teal-200", dot: "bg-teal-500" },
  { box: "bg-amber-500/20 text-amber-900 ring-amber-500/50 dark:text-amber-200", dot: "bg-amber-500" },
]
const toneOf = (stop: number) => stopTones[(stop - 1) % stopTones.length]
const tons = (weight: number) => `${(weight / 1000).toFixed(1)} t`

/** Splits the load between the coupling and the axles, like a plank on two supports. Positions are parts of the trailer's length. */
export function weighLoad(placed: { place: number; weight: number }[], rows: number) {
  const [coupling, axles] = [0.12, 0.71]
  const total = placed.reduce((sum, one) => sum + one.weight, 0)
  const along = (place: number) => (Math.floor(place / 2) + 0.5) / rows
  const middle = total ? placed.reduce((sum, one) => sum + one.weight * along(one.place), 0) / total : 0.5
  const back = (total * (middle - coupling)) / (axles - coupling)
  const left = placed.filter((one) => one.place % 2 === 0).reduce((sum, one) => sum + one.weight, 0)
  return { total, middle, axles: Math.max(0, back), coupling: Math.max(0, total - back), side: total ? 1 - left / total : 0.5 }
}

export function TruckLoad({
  pallets,
  value,
  onValueChange,
  rows = 11,
  limits = { coupling: 11000, axles: 16500, total: 24000 },
  className,
}: TruckLoadProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const [held, setHeld] = React.useState<string>()
  const [drag, setDrag] = React.useState<{ id: string; x: number; y: number; over?: number | "dock" }>()
  const [said, setSaid] = React.useState("")
  const places = Array.from({ length: rows * 2 }, (_, i) => i)
  const pallet = (id?: string) => pallets.find((one) => one.id === id)
  const placeOf = (id: string) => places.find((place) => value[place] === id)
  const waiting = pallets.filter((one) => placeOf(one.id) === undefined)
  const load = weighLoad(
    places.flatMap((place) => (pallet(value[place]) ? [{ place, weight: pallet(value[place])!.weight }] : [])),
    rows
  )
  // The doors are at the back, so a pallet is stuck when one for a later stop stands behind it.
  const blocked = places.filter((place) => {
    const one = pallet(value[place])
    return one && places.some((other) => other > place && other % 2 === place % 2 && (pallet(value[other])?.stop ?? 0) > one.stop)
  })
  const put = (id: string, to: number | "dock") => {
    const next = { ...value }
    const from = placeOf(id)
    if (to === from) return
    if (from !== undefined) delete next[from]
    if (to !== "dock") {
      // Whatever stood there takes the old place, or goes back to the dock.
      if (value[to] && from !== undefined) next[from] = value[to]
      next[to] = id
    }
    onValueChange(next)
    setHeld(undefined)
    setSaid(`${pallet(id)?.name} ${to === "dock" ? "is back on the dock" : `is in row ${Math.floor(to / 2) + 1}, ${to % 2 ? "right" : "left"}`}`)
  }
  const arrange = () => {
    // Last stop first, and the heavier one of each pair on the lighter side.
    const line = [...pallets].sort((a, b) => b.stop - a.stop || b.weight - a.weight).slice(0, places.length)
    const best = (shift: number) => {
      const next: Record<number, string> = {}
      let lean = 0
      for (let i = 0; i < line.length; i += 2) {
        const [a, b] = [line[i], line[i + 1]]
        const flip = lean > 0
        next[i + shift] = (flip ? (b ?? a) : a).id
        if (b) next[i + shift + 1] = (flip ? a : b).id
        lean += (a.weight - (b?.weight ?? 0)) * (flip && b ? -1 : 1)
      }
      const weighed = weighLoad(
        line.map((one) => ({ place: Number(Object.entries(next).find(([, id]) => id === one.id)![0]), weight: one.weight })),
        rows
      )
      return { next, score: Math.max(weighed.axles / limits.axles, weighed.coupling / limits.coupling) }
    }
    const empty = Math.floor((places.length - line.length) / 2)
    const tries = Array.from({ length: empty + 1 }, (_, i) => best(i * 2)).sort((a, b) => a.score - b.score)
    onValueChange(tries[0].next)
    setHeld(undefined)
    setSaid("Arranged by stop, with the weight spread out")
  }
  const grab = (event: React.PointerEvent<HTMLElement>, id: string) => {
    if (event.button !== 0) return
    const target = event.currentTarget
    const box = target.getBoundingClientRect()
    const [x, y] = [event.clientX, event.clientY]
    let over: number | "dock" | undefined
    let moving = false
    const move = (at: PointerEvent) => {
      if (!moving && Math.hypot(at.clientX - x, at.clientY - y) < 6) return
      if (!moving) target.setPointerCapture(event.pointerId)
      moving = true
      const under = document
        .elementsFromPoint(at.clientX, at.clientY)
        .find((node) => node instanceof HTMLElement && node.dataset.place && root.current?.contains(node)) as HTMLElement | undefined
      over = under ? (under.dataset.place === "dock" ? "dock" : Number(under.dataset.place)) : undefined
      const frame = root.current!.getBoundingClientRect()
      setDrag({ id, x: box.left - frame.left + at.clientX - x, y: box.top - frame.top + at.clientY - y, over })
    }
    const stop = () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", stop)
      window.removeEventListener("pointercancel", stop)
      setDrag(undefined)
      if (moving && over !== undefined) put(id, over)
      // The click that follows a drag should not pick the pallet up again.
      if (moving) target.addEventListener("click", (click) => click.stopPropagation(), { capture: true, once: true })
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", stop)
    window.addEventListener("pointercancel", stop)
  }
  const problems = [
    ...(load.total > limits.total ? [`${tons(load.total - limits.total)} too heavy in total`] : []),
    ...(load.axles > limits.axles ? ["Too much weight on the trailer axles. Move heavy pallets to the front."] : []),
    ...(load.coupling > limits.coupling ? ["Too much weight at the front. Move heavy pallets to the back."] : []),
    ...(load.total > 0 && Math.abs(load.side - 0.5) > 0.08 ? [`Leans to the ${load.side > 0.5 ? "right" : "left"}`] : []),
    ...(blocked.length ? [`${blocked.length} ${blocked.length === 1 ? "pallet is" : "pallets are"} blocked by a later stop`] : []),
  ]
  const face = (one: Pallet) => (
    <>
      <span className="max-w-full truncate text-[11px] leading-4 font-semibold">{one.name}</span>
      <span className="text-[11px] leading-4 tabular-nums opacity-80">{one.weight}</span>
    </>
  )
  const lifted = pallet(drag?.id)
  return (
    <div ref={root} className={cn("@container relative w-full text-[13px] select-none", className)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <ul className="flex flex-wrap gap-x-3.5 gap-y-1 text-xs text-muted-foreground">
          {[...new Set(pallets.map((one) => one.stop))].sort().map((stop) => (
            <li key={stop} className="flex items-center gap-1.5">
              <span aria-hidden className={cn("size-2 rounded-full", toneOf(stop).dot)} /> Stop {stop}
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <SwankButton size="sm" variant="ghost" onClick={() => onValueChange({})}>
            Unload all
          </SwankButton>
          <SwankButton size="sm" onClick={arrange}>
            <Sparkles /> Arrange for me
          </SwankButton>
        </div>
      </div>
      <div className="flex flex-col items-center @3xl:flex-row @3xl:items-stretch">
        {/* The cab, seen from above. */}
        <div
          aria-hidden
          className="relative h-20 w-38 rounded-t-3xl rounded-b-md bg-foreground/75 @3xl:h-auto @3xl:w-20 @3xl:rounded-l-3xl @3xl:rounded-r-md @3xl:rounded-tr-md"
        >
          <span className="absolute inset-x-3 top-3.5 h-5 rounded-t-xl rounded-b-sm bg-background/80 @3xl:inset-x-auto @3xl:inset-y-3 @3xl:left-3.5 @3xl:h-auto @3xl:w-5 @3xl:rounded-l-xl @3xl:rounded-r-sm" />
        </div>
        <div aria-hidden className="h-3 w-6 bg-foreground/40 @3xl:my-auto @3xl:h-6 @3xl:w-3" />
        <div className="relative w-44 rounded-md bg-muted/70 p-1.5 ring-2 ring-foreground/35 @3xl:w-auto @3xl:flex-1">
          <div className="grid grid-cols-2 gap-1 @3xl:auto-cols-fr @3xl:grid-flow-col @3xl:grid-cols-none @3xl:grid-rows-2">
            {places.map((place) => {
              const one = pallet(value[place])
              const stuck = blocked.includes(place)
              return (
                <button
                  key={place}
                  type="button"
                  data-place={place}
                  aria-pressed={one ? held === one.id : undefined}
                  aria-label={`Row ${Math.floor(place / 2) + 1} ${place % 2 ? "right" : "left"}, ${one ? `${one.name}, ${one.weight} kilograms, stop ${one.stop}${stuck ? ", blocked" : ""}` : "empty"}`}
                  onPointerDown={(event) => one && grab(event, one.id)}
                  onClick={() => (held && held !== one?.id ? put(held, place) : setHeld(one && held !== one.id ? one.id : undefined))}
                  onKeyDown={(event) => event.key === "Delete" && one && put(one.id, "dock")}
                  className={cn(
                    "relative flex h-11 min-w-0 flex-col items-center justify-center rounded-md px-1 outline-none ring-inset transition-[background-color,opacity] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring @3xl:h-17",
                    one ? cn("cursor-grab touch-none ring-1", toneOf(one.stop).box, stuck && "ring-2 ring-red-500") : "border border-dashed border-foreground/18",
                    held && !one && "border-brand-500 bg-brand-500/8",
                    drag?.over === place && "bg-brand-500/25 ring-2 ring-brand-500",
                    one && (held === one.id || drag?.id === one.id) && "ring-2",
                    drag?.id === one?.id && one && "opacity-30"
                  )}
                >
                  {one && face(one)}
                  {one?.fragile && <GlassWater aria-hidden className="absolute top-1 right-1 size-3 opacity-70" />}
                  {stuck && <TriangleAlert aria-hidden className="absolute bottom-1 left-1 size-3.5 fill-red-600 text-white" />}
                </button>
              )
            })}
          </div>
          {load.total > 0 && (
            <span
              aria-hidden
              title="Balance point"
              style={{ "--along": `${load.middle * 100}%`, "--side": `${load.side * 100}%` } as React.CSSProperties}
              className="pointer-events-none absolute top-(--along) left-(--side) z-10 size-6 -translate-1/2 rounded-full bg-background/90 shadow-md ring-2 ring-foreground transition-[left,top] duration-400 motion-reduce:transition-none before:absolute before:inset-1.5 before:rounded-full before:bg-foreground @3xl:top-(--side) @3xl:left-(--along)"
            />
          )}
        </div>
        <p aria-hidden className="mt-1.5 text-xs text-muted-foreground @3xl:my-auto @3xl:ml-2 @3xl:[writing-mode:vertical-rl]">
          Doors
        </p>
      </div>
      <div className="mt-4 grid gap-4 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div
          data-place="dock"
          onClick={(event) => held && placeOf(held) !== undefined && event.target === event.currentTarget && put(held, "dock")}
          className={cn("min-h-28 rounded-xl p-3 ring-1 ring-border/70 transition-colors", drag?.over === "dock" && "bg-brand-500/10 ring-brand-500")}
        >
          <div className="pointer-events-none flex justify-between gap-2">
            <h4 className="font-semibold">On the dock</h4>
            <span className="text-xs text-muted-foreground tabular-nums">{waiting.length} {waiting.length === 1 ? "pallet" : "pallets"}</span>
          </div>
          {waiting.length === 0 && <p className="pointer-events-none mt-2 text-muted-foreground">Everything is loaded.</p>}
          <ul className="mt-2 flex flex-wrap gap-1.5 empty:hidden">
            {waiting.map((one) => (
              <li key={one.id}>
                <button
                  type="button"
                  aria-pressed={held === one.id}
                  aria-label={`${one.name}, ${one.weight} kilograms, stop ${one.stop}`}
                  onPointerDown={(event) => grab(event, one.id)}
                  onClick={() => setHeld(held === one.id ? undefined : one.id)}
                  className={cn(
                    "flex h-11 w-19 cursor-grab touch-none flex-col items-center justify-center rounded-md px-1 ring-1 outline-none ring-inset focus-visible:outline-2 focus-visible:outline-ring",
                    toneOf(one.stop).box,
                    held === one.id && "ring-2",
                    drag?.id === one.id && "opacity-30"
                  )}
                >
                  {face(one)}
                </button>
              </li>
            ))}
          </ul>
          {held && (
            <p className="mt-2 text-xs text-muted-foreground">
              Now press a place in the trailer{placeOf(held) !== undefined && ", or an empty spot here to unload it"}.
            </p>
          )}
        </div>
        <div>
          <dl className="space-y-2.5">
            {[
              { name: "Front, on the truck", weight: load.coupling, most: limits.coupling },
              { name: "Trailer axles", weight: load.axles, most: limits.axles },
              { name: "Total", weight: load.total, most: limits.total },
            ].map(({ name, weight, most }) => (
              <div key={name}>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">{name}</dt>
                  <dd className={cn("font-medium tabular-nums", weight > most && "text-red-700 dark:text-red-400")}>
                    {tons(weight)} <span className="font-normal text-muted-foreground">of {tons(most)}</span>
                  </dd>
                </div>
                <div aria-hidden className="mt-1 h-1.5 overflow-hidden rounded-full bg-foreground/8">
                  <div
                    className={cn(
                      "h-full rounded-full transition-[width,background-color] duration-400",
                      weight > most ? "bg-red-600" : weight > most * 0.92 ? "bg-amber-500" : "bg-emerald-600"
                    )}
                    style={{ width: `${Math.min(100, (weight / most) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </dl>
          <ul role="status" className="mt-3 space-y-1">
            {problems.length === 0 ? (
              <li className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <Check aria-hidden className="size-3.5" /> {load.total ? "Balanced and in the right order" : "The trailer is empty"}
              </li>
            ) : (
              problems.map((text) => (
                <li key={text} className="flex gap-1.5 text-red-700 dark:text-red-400">
                  <TriangleAlert aria-hidden className="mt-0.5 size-3.5 shrink-0" /> {text}
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {said}
      </p>
      {drag && lifted && (
        <div
          aria-hidden
          style={{ left: drag.x, top: drag.y }}
          className={cn(
            "pointer-events-none absolute z-30 flex h-12 w-19 rotate-2 flex-col items-center justify-center rounded-md bg-background px-1 shadow-xl ring-2",
            toneOf(lifted.stop).box
          )}
        >
          <span className="absolute inset-0 -z-10 rounded-md bg-background" />
          {face(lifted)}
        </div>
      )}
    </div>
  )
}
