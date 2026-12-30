import * as React from "react"

import { PowerFlow } from "@/components/swank/power-flow"
import { Slider } from "@/components/swank/slider"

/** A made-up sunny day. The battery fills at noon and empties in the evening. */
function dayAt(hour: number) {
  const solar = Math.max(0, 6.4 * Math.sin(((hour - 6.5) / 13) * Math.PI))
  const home = 0.5 + 1.6 * Math.exp(-(((hour - 7.5) / 1.4) ** 2)) + 2.6 * Math.exp(-(((hour - 19) / 2.2) ** 2))
  const car = hour >= 12 && hour < 15.5 ? 2.2 : 0
  const level = Math.min(
    1,
    Math.max(0.12, hour < 8 ? 0.34 - hour * 0.026 : hour < 15 ? 0.13 + (hour - 8) * 0.12 : hour < 18 ? 0.97 : 0.97 - (hour - 18) * 0.1)
  )
  const power =
    hour < 8 || hour >= 18 ? -Math.min(2.4, Math.max(0, home + car - solar)) : level < 0.97 ? Math.max(0, Math.min(3, solar - home - car)) : 0
  return { solar, home, car, battery: { level, power } }
}

export default function Demo() {
  const [hour, setHour] = React.useState(13)
  return (
    <div className="w-full max-w-md rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70 sm:p-5">
      <PowerFlow {...dayAt(hour)} />
      <Slider
        label="Time"
        className="mt-4"
        min={0}
        max={23.5}
        step={0.5}
        value={hour}
        onValueChange={setHour}
        format={(at) => `${String(Math.floor(at)).padStart(2, "0")}:${at % 1 ? "30" : "00"}`}
      />
    </div>
  )
}
