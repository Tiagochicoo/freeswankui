import * as React from "react"

import { SegmentedControl } from "@/components/swank/segmented-control"
import { type VitalLimits, VitalSigns } from "@/components/swank/vital-signs"

const states = {
  Resting: { heart: 68, oxygen: 98, breathing: 14, pressure: [118, 76] as [number, number], temperature: 36.7 },
  Fever: { heart: 104, oxygen: 95, breathing: 21, pressure: [126, 82] as [number, number], temperature: 38.9 },
  "Low oxygen": { heart: 92, oxygen: 86, breathing: 26, pressure: [131, 84] as [number, number], temperature: 37.1 },
}

export default function Demo() {
  const [state, setState] = React.useState<keyof typeof states>("Resting")
  const [limits, setLimits] = React.useState<VitalLimits>({
    heart: [50, 110],
    oxygen: [92, 100],
    breathing: [10, 24],
    pressure: [95, 150],
    temperature: [35.5, 38],
  })
  return (
    <div className="w-full max-w-2xl">
      <VitalSigns {...states[state]} title="Bed 4" limits={limits} onLimitsChange={setLimits} />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl label="Sample readings" options={["Resting", "Fever", "Low oxygen"]} value={state} onValueChange={setState} />
        <p className="text-xs text-muted-foreground">Sample readings, not a medical device</p>
      </div>
    </div>
  )
}
