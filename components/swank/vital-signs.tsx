"use client"

import * as React from "react"
import { Bell } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { NumberInput } from "@/components/swank/number-input"
import { Popover } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type VitalId = "heart" | "oxygen" | "breathing" | "pressure" | "temperature"
export type VitalLimits = Record<VitalId, [low: number, high: number]>

export type VitalSignsProps = {
  /** Heartbeats a minute. Also sets the pace of the traces. */
  heart: number
  /** Oxygen in the blood, in percent. */
  oxygen: number
  /** Breaths a minute. */
  breathing: number
  /** Blood pressure, upper and lower. */
  pressure: [upper: number, lower: number]
  /** In degrees Celsius. */
  temperature: number
  /** The range each value may move in before it is flagged. For blood pressure it applies to the upper number. */
  limits: VitalLimits
  /** Shows a button on each number to change its limits. */
  onLimitsChange?: (limits: VitalLimits) => void
  /** The name on top, such as a bed. */
  title?: string
  className?: string
}

const hump = (x: number, middle: number, width: number, height: number) => height * Math.exp(-(((x - middle) / width) ** 2))
/** The shape of one beat or breath, for a position from 0 to 1. Drawn to look right, not measured. */
const waves = {
  heart: (x: number) =>
    hump(x, 0.18, 0.035, 0.13) - hump(x, 0.27, 0.012, 0.12) + hump(x, 0.3, 0.013, 1) - hump(x, 0.335, 0.014, 0.26) + hump(x, 0.55, 0.06, 0.24),
  oxygen: (x: number) => hump(x, 0.3, 0.13, 0.85) + hump(x, 0.58, 0.14, 0.38) - 0.05,
  breathing: (x: number) => 0.45 - 0.42 * Math.cos(x * Math.PI * 2),
}
const seconds = 6

/** A trace that is drawn from left to right and starts over, like on a real monitor. */
function Trace({ wave, rate, className }: { wave: keyof typeof waves; rate: number; className?: string }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pace = React.useRef(rate)
  React.useEffect(() => {
    pace.current = rate
  }, [rate])
  React.useEffect(() => {
    const node = canvas.current!
    const pen = node.getContext("2d")!
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    let points: number[] = []
    let phase = 0
    let head = 0
    let last = 0
    let frame = 0
    let shown = true
    const step = () => {
      phase = (phase + (seconds / points.length) * (pace.current / 60)) % 1
      points[Math.floor(head)] = waves[wave](phase)
      head = (head + 1) % points.length
    }
    const paint = () => {
      const { width, height } = node
      const ratio = width / points.length
      const y = (value: number) => height * (0.78 - value * 0.64)
      const gap = still ? 0 : Math.round(points.length * 0.035)
      pen.clearRect(0, 0, width, height)
      pen.strokeStyle = getComputedStyle(node).color
      pen.lineWidth = Math.min(2, devicePixelRatio) * 1.7
      pen.lineJoin = "round"
      pen.beginPath()
      let up = true
      for (let i = 0; i < points.length; i++) {
        if (!still && (i - head + points.length) % points.length < gap) {
          up = true
          continue
        }
        if (up) pen.moveTo(i * ratio, y(points[i]))
        else pen.lineTo(i * ratio, y(points[i]))
        up = false
      }
      pen.stroke()
      if (still) return
      const at = Math.max(0, Math.floor(head) - 1)
      pen.fillStyle = pen.strokeStyle
      pen.beginPath()
      pen.arc(at * ratio, y(points[at]), pen.lineWidth * 1.5, 0, 7)
      pen.fill()
    }
    const size = () => {
      const scale = Math.min(2, devicePixelRatio)
      node.width = Math.max(1, node.clientWidth * scale)
      node.height = Math.max(1, node.clientHeight * scale)
      points = Array.from({ length: Math.max(180, Math.round(node.clientWidth * 3)) }, () => 0)
      head = 0
      for (let i = 0; i < points.length; i++) step()
      paint()
    }
    const run = (time: number) => {
      frame = requestAnimationFrame(run)
      const passed = Math.min(0.1, (time - last) / 1000)
      last = time
      if (!shown) return
      for (let i = Math.round((passed / seconds) * points.length); i > 0; i--) step()
      paint()
    }
    size()
    const sizes = new ResizeObserver(size)
    sizes.observe(node)
    const sight = new IntersectionObserver(([entry]) => (shown = entry.isIntersecting))
    sight.observe(node)
    if (!still) frame = requestAnimationFrame(run)
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      sight.disconnect()
    }
  }, [wave])
  return <canvas ref={canvas} aria-hidden className={cn("block size-full", className)} />
}

const vitals: { id: VitalId; label: string; unit: string; color: string; step: number; wave?: keyof typeof waves }[] = [
  { id: "heart", label: "Heart rate", unit: "bpm", color: "text-emerald-600 dark:text-emerald-400", step: 5, wave: "heart" },
  { id: "oxygen", label: "Oxygen", unit: "%", color: "text-brand-600 dark:text-brand-400", step: 1, wave: "oxygen" },
  { id: "breathing", label: "Breathing", unit: "a minute", color: "text-amber-600 dark:text-amber-400", step: 1, wave: "breathing" },
  { id: "pressure", label: "Blood pressure", unit: "mmHg", color: "text-foreground", step: 5 },
  { id: "temperature", label: "Temperature", unit: "°C", color: "text-foreground", step: 0.5 },
]

export function VitalSigns({ heart, oxygen, breathing, pressure, temperature, limits, onLimitsChange, title, className }: VitalSignsProps) {
  const values: Record<VitalId, number> = { heart, oxygen, breathing, pressure: pressure[0], temperature }
  const off = (id: VitalId) => (values[id] < limits[id][0] ? "low" : values[id] > limits[id][1] ? "high" : undefined)
  const alarms = vitals.filter(({ id }) => off(id))
  const number = ({ id, label, unit, color, step }: (typeof vitals)[number], large?: boolean) => {
    const wrong = off(id)
    return (
      <div className={cn("relative flex h-full min-w-0 flex-col justify-center px-3 py-2 transition-colors", wrong && "bg-red-500/10")}>
        <div className="flex items-center justify-between gap-1">
          <p className="truncate text-xs text-muted-foreground">{label}</p>
          {onLimitsChange && (
            <Popover
              label={`Limits for ${label.toLowerCase()}`}
              placement="bottom-end"
              className="w-72"
              triggerProps={{
                size: "icon-sm",
                variant: "ghost",
                "aria-label": `Change limits for ${label.toLowerCase()}`,
                className: "-my-1 -mr-1.5",
              }}
              trigger={<Bell />}
            >
              <p className="mb-3 font-semibold">Flag {label.toLowerCase()}</p>
              <div className="grid grid-cols-2 gap-2">
                <NumberInput
                  label="Below"
                  value={limits[id][0]}
                  step={step}
                  max={limits[id][1]}
                  onValueChange={(low) => onLimitsChange({ ...limits, [id]: [low, limits[id][1]] })}
                />
                <NumberInput
                  label="Above"
                  value={limits[id][1]}
                  step={step}
                  min={limits[id][0]}
                  onValueChange={(high) => onLimitsChange({ ...limits, [id]: [limits[id][0], high] })}
                />
              </div>
            </Popover>
          )}
        </div>
        <p
          className={cn(
            "flex items-baseline gap-1 font-semibold tracking-[-0.03em] tabular-nums",
            large ? "text-4xl leading-10" : "text-2xl",
            wrong ? "text-red-600 dark:text-red-400" : color
          )}
        >
          {id === "pressure" ? pressure.join("/") : id === "temperature" ? temperature.toFixed(1) : values[id]}
          <span className="text-xs font-normal tracking-normal text-muted-foreground">{unit}</span>
        </p>
        <p className={cn("text-xs tabular-nums", wrong ? "font-medium text-red-700 dark:text-red-400" : "text-muted-foreground")}>
          {wrong ? `Too ${wrong}, limit ${limits[id][wrong === "low" ? 0 : 1]}` : `${limits[id][0]} to ${limits[id][1]}`}
        </p>
      </div>
    )
  }
  return (
    <section
      aria-label={title ?? "Vital signs"}
      className={cn("@container w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 border-b border-border/70 px-3 py-2">
        <h3 className="font-semibold">{title ?? "Vital signs"}</h3>
        <p role="status">
          <Badge tone={alarms.length ? "red" : "green"} dot={alarms.length ? "live" : true}>
            {alarms.length ? alarms.map(({ id, label }) => `${label} ${off(id)}`).join(", ") : "All within limits"}
          </Badge>
        </p>
      </div>
      <div className="divide-y divide-border/70">
        {vitals
          .filter((one) => one.wave)
          .map((one) => (
            <div key={one.id} className="grid grid-cols-[minmax(0,1fr)_9.5rem] divide-x divide-border/70 @lg:grid-cols-[minmax(0,1fr)_11rem]">
              <div className="h-24 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[24px_24px] bg-center [--color-border:color-mix(in_oklab,var(--foreground)_5%,transparent)]">
                <Trace wave={one.wave!} rate={one.id === "breathing" ? breathing : heart} className={one.color} />
              </div>
              {number(one, true)}
            </div>
          ))}
        <div className="grid grid-cols-2 divide-x divide-border/70">
          {vitals
            .filter((one) => !one.wave)
            .map((one) => (
              <div key={one.id}>{number(one)}</div>
            ))}
        </div>
      </div>
    </section>
  )
}
