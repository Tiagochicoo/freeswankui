"use client"

import { ArrowUp, CornerUpLeft, CornerUpRight, Flag, Undo2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type GuidePoint = [x: number, y: number]
export type GuideLeg = { /** The street this part follows. */ street: string; /** Where this part ends, in meters on your map. */ to: GuidePoint }
export type GuideArea = { kind: "park" | "water" | "building"; x: number; y: number; width: number; height: number }

export type TurnGuideProps = {
  /** Where the route starts, in meters on your map. Down is south. */
  start: GuidePoint
  /** One part for each street, in order. Turns are worked out from the corners. */
  legs: GuideLeg[]
  /** Meters traveled so far. */
  progress: number
  /** The other streets, as lines from one point to another. */
  streets?: [from: GuidePoint, to: GuidePoint][]
  /** Parks, water and buildings. */
  areas?: GuideArea[]
  /** Meters per minute, used for the time left. */
  pace?: number
  /** The time now, to tell the arrival. */
  now: Date
  /** Called from the End button. */
  onEnd?: () => void
  className?: string
}

const far = (a: GuidePoint, b: GuidePoint) => Math.hypot(b[0] - a[0], b[1] - a[1])
const heading = (a: GuidePoint, b: GuidePoint) => (Math.atan2(b[0] - a[0], a[1] - b[1]) * 180) / Math.PI
/** The short way from one heading to another, from -180 to 180. Right is above 0. */
const bend = (from: number, to: number) => ((((to - from + 180) % 360) + 360) % 360) - 180
const meters = (value: number) =>
  value >= 1000 ? `${(value / 1000).toFixed(1)} km` : `${value >= 100 ? Math.round(value / 10) * 10 : Math.max(0, Math.round(value / 5) * 5)} m`

function turnOf(angle: number | undefined) {
  if (angle === undefined) return { Icon: Flag, text: "Arrive" }
  if (Math.abs(angle) > 150) return { Icon: Undo2, text: "Turn around" }
  if (angle > 25) return { Icon: CornerUpRight, text: "Turn right" }
  if (angle < -25) return { Icon: CornerUpLeft, text: "Turn left" }
  return { Icon: ArrowUp, text: "Keep straight" }
}

export function TurnGuide({ start, legs, progress, streets = [], areas = [], pace = 80, now, onEnd, className }: TurnGuideProps) {
  const points = [start, ...legs.map((leg) => leg.to)]
  const lengths = legs.map((_, i) => far(points[i], points[i + 1]))
  const total = lengths.reduce((a, b) => a + b, 0)
  const done = Math.min(total, Math.max(0, progress))
  const ends = lengths.map((_, i) => lengths.slice(0, i + 1).reduce((a, b) => a + b, 0))
  const found = ends.findIndex((end) => done < end)
  const at = found < 0 ? legs.length - 1 : found
  const headings = legs.map((_, i) => heading(points[i], points[i + 1]))
  const turnAfter = (i: number) => (i < legs.length - 1 ? bend(headings[i], headings[i + 1]) : undefined)
  const part = lengths[at] ? (done - (ends[at] - lengths[at])) / lengths[at] : 1
  const [x, y] = [0, 1].map((axis) => points[at][axis] + (points[at + 1][axis] - points[at][axis]) * part)
  // The map starts to turn a little before a corner and finishes a little after it.
  const reach = 14
  let facing = headings[0]
  for (let i = 0; i < legs.length - 1; i++) {
    const share = Math.min(1, Math.max(0, (done - (ends[i] - reach)) / (reach * 2)))
    facing += bend(headings[i], headings[i + 1]) * share * share * (3 - 2 * share)
  }
  const left = total - done
  const minutes = Math.ceil(left / pace)
  const arrival = new Date(now.getTime() + minutes * 60_000)
  const arrived = left < 1
  const next = turnOf(arrived ? undefined : turnAfter(at))
  const after = at < legs.length - 1 ? turnOf(turnAfter(at + 1)) : undefined
  const line = (list: GuidePoint[]) => list.map(([px, py], i) => `${i ? "L" : "M"}${px} ${py}`).join("")
  const Icon = next.Icon
  const target = arrived || at === legs.length - 1 ? legs[legs.length - 1].street : legs[at + 1].street
  return (
    <section
      aria-label="Directions"
      className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div className="flex items-center gap-3.5 p-3.5">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary bg-linear-to-b from-white/13 to-white/0 text-primary-foreground">
          <Icon
            key={next.text}
            aria-hidden
            strokeWidth={2.25}
            className="size-7 transition-[scale,opacity] duration-300 starting:scale-60 starting:opacity-0 motion-reduce:transition-none"
          />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-2xl leading-7 font-semibold tracking-[-0.035em] tabular-nums">{arrived ? "You are here" : meters(ends[at] - done)}</p>
          <p className="truncate text-sm text-muted-foreground">
            <span className="sr-only">{next.text}: </span>
            {target}
          </p>
        </div>
        {after && !arrived && (
          <p className="flex shrink-0 items-center gap-1.5 self-end pb-0.5 text-muted-foreground">
            then <after.Icon aria-label={after.text} className="size-4" />
          </p>
        )}
      </div>
      <div aria-hidden className="relative mx-3.5 h-56 overflow-hidden rounded-xl bg-stone-200/70 [perspective:420px] dark:bg-stone-900">
        <svg
          viewBox="0 0 800 800"
          className="absolute bottom-[-12rem] left-1/2 size-[50rem] -translate-x-1/2 origin-[50%_70%] [mask-image:linear-gradient(to_bottom,transparent_22%,black_46%)]"
          style={{ transform: "translateX(-50%) rotateX(54deg)", translate: "none" }}
        >
          <g
            transform={`translate(400 560) rotate(${-facing}) scale(2.3) translate(${-x} ${-y})`}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="fill-none"
          >
            {areas.map((area, i) => (
              <rect
                key={i}
                x={area.x}
                y={area.y}
                width={area.width}
                height={area.height}
                rx={4}
                className={
                  area.kind === "park"
                    ? "fill-emerald-300/70 dark:fill-emerald-900/70"
                    : area.kind === "water"
                      ? "fill-sky-300/70 dark:fill-sky-900/70"
                      : "fill-stone-300 dark:fill-stone-800"
                }
              />
            ))}
            {streets.map((street, i) => (
              <path key={i} d={line(street)} strokeWidth={11} className="stroke-white dark:stroke-stone-700" />
            ))}
            <path d={line(points)} strokeWidth={12} className="stroke-white dark:stroke-stone-700" />
            <path d={line([...points.slice(0, at + 1), [x, y]])} strokeWidth={6} className="stroke-foreground/25" />
            <path d={line([[x, y], ...points.slice(at + 1)])} strokeWidth={6.5} className="stroke-brand-600 dark:stroke-brand-500" />
            <circle
              cx={points.at(-1)![0]}
              cy={points.at(-1)![1]}
              r={7}
              strokeWidth={4}
              className="fill-white stroke-brand-600 dark:stroke-brand-500"
            />
          </g>
          <ellipse cx={400} cy={566} rx={34} ry={34} className="fill-black/20" />
          <circle cx={400} cy={560} r={32} className="fill-white" />
          <path d="M400 538 L416 578 L400 569 L384 578Z" strokeWidth={3} strokeLinejoin="round" className="fill-brand-600 stroke-brand-600" />
        </svg>
      </div>
      <div className="flex items-center justify-between gap-3 p-3.5">
        <p role="status" className="text-sm">
          {arrived ? (
            <span className="font-semibold">That was it</span>
          ) : (
            <>
              <span className="font-semibold tabular-nums">{minutes} min</span>
              <span className="ml-2 text-muted-foreground tabular-nums">
                arriving {String(arrival.getHours()).padStart(2, "0")}:{String(arrival.getMinutes()).padStart(2, "0")}
              </span>
            </>
          )}
        </p>
        {onEnd && <SwankButton onClick={onEnd}>{arrived ? "Close" : "End"}</SwankButton>}
      </div>
    </section>
  )
}
