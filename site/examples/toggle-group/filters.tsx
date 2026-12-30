import * as React from "react"
import { Bike, Bus, Footprints, TrainFront } from "lucide-react"

import { ToggleGroup } from "@/components/swank/toggle-group"

const trips = [
  { name: "Home to the studio", by: "bike", time: "14 min" },
  { name: "Studio to the market", by: "walk", time: "8 min" },
  { name: "Market to the lake", by: "bus", time: "35 min" },
  { name: "Lake to home", by: "bike", time: "41 min" },
]
const icons: Record<string, React.ReactNode> = { bike: <Bike />, walk: <Footprints />, bus: <Bus />, train: <TrainFront /> }

export default function Example() {
  const [by, setBy] = React.useState<string[]>([])
  const shown = trips.filter((trip) => !by.length || by.includes(trip.by))
  return (
    <div className="w-full max-w-sm text-[13px]">
      <ToggleGroup
        label="How you went"
        multiple
        appearance="chips"
        value={by}
        onValueChange={setBy}
        options={[
          { value: "bike", label: "Bike" },
          { value: "walk", label: "On foot" },
          { value: "bus", label: "Bus" },
          { value: "train", label: "Train", disabled: true },
        ]}
      />
      <ul className="mt-4 h-40 divide-y divide-border/70">
        {shown.map((trip) => (
          <li key={trip.name} className="flex h-10 items-center gap-2.5 [&_svg]:size-4 [&_svg]:text-muted-foreground">
            {icons[trip.by]}
            <span className="flex-1">{trip.name}</span>
            <span className="text-muted-foreground tabular-nums">{trip.time}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
