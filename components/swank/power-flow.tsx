"use client"

import * as React from "react"
import { BatteryMedium, Car, House, Sun, Zap, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export type PowerFlowProps = {
  /** What the solar panels make, in kilowatts. */
  solar: number
  /** What the home uses, without the car. */
  home: number
  /** What the car charger uses. Leave out when there is no charger. */
  car?: number
  /** Leave out when there is none. */
  battery?: {
    /** How full it is, from 0 to 1. */
    level: number
    /** Kilowatts. Above 0 it charges, below 0 it gives power. */
    power: number
  }
  className?: string
}

const kw = (power: number) => `${Math.abs(power) < 10 ? Math.abs(power).toFixed(1) : Math.round(Math.abs(power))}`

/** Splits the power between the parts. Solar goes to the home first, then to the battery, and what is left goes to the grid. */
export function splitPower({ solar, home, car = 0, battery }: PowerFlowProps) {
  const use = home + car
  const charge = Math.max(0, battery?.power ?? 0)
  const give = Math.max(0, -(battery?.power ?? 0))
  const sunToUse = Math.min(solar, use)
  const sunToBattery = Math.min(solar - sunToUse, charge)
  const sunToGrid = solar - sunToUse - sunToBattery
  const batteryToUse = Math.min(give, use - sunToUse)
  const gridToUse = use - sunToUse - batteryToUse
  const gridToBattery = charge - sunToBattery
  return {
    use,
    sunToUse,
    sunToBattery,
    sunToGrid,
    batteryToUse,
    gridToUse,
    gridToBattery,
    batteryToGrid: give - batteryToUse,
    grid: gridToUse + gridToBattery - sunToGrid - (give - batteryToUse),
  }
}

/** One line. Dashes of light travel along it at a pace that fits the power. */
function Flow({ path, power, className }: { path: string; power: number; className: string }) {
  const light = React.useRef<SVGPathElement>(null)
  const run = React.useRef<Animation>(undefined)
  const on = power > 0.05
  React.useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    run.current = light.current!.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -44 }], { duration: 2000, iterations: Infinity })
    return () => run.current?.cancel()
  }, [])
  React.useEffect(() => {
    run.current?.updatePlaybackRate(0.5 + Math.min(3, power * 0.55))
  }, [power])
  return (
    <g>
      <path d={path} fill="none" strokeWidth={2} className="stroke-foreground/10" />
      <path d={path} fill="none" strokeWidth={2} className={cn("transition-opacity duration-500", className, on ? "opacity-35" : "opacity-0")} />
      <path
        ref={light}
        d={path}
        fill="none"
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray="0.1 21.9"
        className={cn("transition-opacity duration-500", className, on ? "opacity-100" : "opacity-0")}
      />
    </g>
  )
}

function Spot({
  x,
  y,
  label,
  value,
  note,
  ring,
  icon: Icon,
  level,
}: {
  x: number
  y: number
  label: string
  value: string
  note: string
  ring: string
  icon: LucideIcon
  level?: number
}) {
  const around = 2 * Math.PI * 41
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={41} strokeWidth={level === undefined ? 2 : 4} className={cn("fill-card", level === undefined ? ring : "stroke-foreground/10")} />
      {level !== undefined && (
        <circle
          r={41}
          fill="none"
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray={`${around * level} ${around}`}
          transform="rotate(-90)"
          className={cn("transition-[stroke-dasharray] duration-700", ring)}
        />
      )}
      <Icon x={-9} y={-30} width={18} height={18} aria-hidden className="text-muted-foreground" />
      <text y={9} textAnchor="middle" className="fill-foreground text-[17px] font-semibold tabular-nums">
        {value}
        <tspan className="fill-muted-foreground text-[11px] font-normal"> kW</tspan>
      </text>
      <text y={25} textAnchor="middle" className="fill-muted-foreground text-[11px]">
        {note}
      </text>
      <text y={y > 200 ? 58 : -50} textAnchor="middle" className="fill-foreground text-[13px] font-medium">
        {label}
      </text>
    </g>
  )
}

export function PowerFlow(props: PowerFlowProps) {
  const { solar, home, car, battery, className } = props
  const flow = splitPower(props)
  const own = flow.use ? Math.round((1 - flow.gridToUse / flow.use) * 100) : 100
  const words = [
    `Solar makes ${kw(solar)} kilowatts`,
    `the home uses ${kw(home)}`,
    ...(car !== undefined ? [`the car uses ${kw(car)}`] : []),
    ...(battery
      ? [
          `the battery is ${Math.round(battery.level * 100)} percent full and ${battery.power > 0.05 ? "charging" : battery.power < -0.05 ? "giving power" : "resting"}`,
        ]
      : []),
    `${kw(flow.grid)} ${flow.grid >= 0 ? "comes from" : "goes to"} the grid`,
  ].join(", ")
  return (
    <figure className={cn("w-full max-w-md text-[13px]", className)}>
      <svg viewBox="0 0 400 372" role="img" aria-label={words} className="block w-full overflow-visible">
        <Flow path="M190 116 V150 Q190 178 162 178 H106" power={flow.sunToGrid} className="stroke-amber-500" />
        <Flow path="M210 116 V150 Q210 178 238 178 H294" power={flow.sunToUse} className="stroke-amber-500" />
        {battery && <Flow path="M200 116 V260" power={flow.sunToBattery} className="stroke-amber-500" />}
        <Flow path="M106 190 H294" power={flow.gridToUse} className="stroke-violet-500" />
        {battery && <Flow path="M210 260 V230 Q210 202 238 202 H294" power={flow.batteryToUse} className="stroke-emerald-500" />}
        {battery && (
          <Flow
            path={flow.gridToBattery > 0.05 ? "M106 202 H162 Q190 202 190 230 V260" : "M190 260 V230 Q190 202 162 202 H106"}
            power={Math.max(flow.gridToBattery, flow.batteryToGrid)}
            className={flow.gridToBattery > 0.05 ? "stroke-violet-500" : "stroke-emerald-500"}
          />
        )}
        {car !== undefined && <Flow path="M336 232 V260" power={car} className="stroke-brand-500" />}
        <Spot x={200} y={74} label="Solar" value={kw(solar)} note={solar > 0.05 ? "making" : "resting"} ring="stroke-amber-500" icon={Sun} />
        <Spot
          x={64}
          y={190}
          label="Grid"
          value={kw(flow.grid)}
          note={flow.grid > 0.05 ? "buying" : flow.grid < -0.05 ? "selling" : "idle"}
          ring="stroke-violet-500"
          icon={Zap}
        />
        <Spot x={336} y={190} label="Home" value={kw(home)} note="using" ring="stroke-brand-500" icon={House} />
        {battery && (
          <Spot
            x={200}
            y={302}
            label="Battery"
            value={kw(battery.power)}
            note={`${Math.round(battery.level * 100)}%${battery.power > 0.05 ? ", filling" : battery.power < -0.05 ? ", giving" : ""}`}
            ring={battery.level < 0.15 ? "stroke-red-500" : "stroke-emerald-500"}
            icon={BatteryMedium}
            level={battery.level}
          />
        )}
        {car !== undefined && (
          <Spot
            x={336}
            y={302}
            label="Car"
            value={kw(car)}
            note={car > 0.05 ? "charging" : "idle"}
            ring={car > 0.05 ? "stroke-brand-500" : "stroke-foreground/15"}
            icon={Car}
          />
        )}
      </svg>
      <figcaption className="mt-2 text-center text-muted-foreground">
        <span className="font-semibold text-foreground tabular-nums">{own}%</span> of what you use now is your own power
      </figcaption>
    </figure>
  )
}
