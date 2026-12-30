import * as React from "react"

import { type Pallet, TruckLoad } from "@/components/swank/truck-load"

const pallets: Pallet[] = [
  { id: "p1", name: "Tiles 1", weight: 1450, stop: 3 },
  { id: "p2", name: "Tiles 2", weight: 1450, stop: 3 },
  { id: "p3", name: "Grout", weight: 1100, stop: 3 },
  { id: "p4", name: "Tiles 3", weight: 1380, stop: 3 },
  { id: "p5", name: "Paint", weight: 820, stop: 2 },
  { id: "p6", name: "Paint", weight: 790, stop: 2 },
  { id: "p7", name: "Mirrors", weight: 310, stop: 2, fragile: true },
  { id: "p8", name: "Sinks", weight: 640, stop: 2, fragile: true },
  { id: "p9", name: "Taps", weight: 420, stop: 1 },
  { id: "p10", name: "Pipes", weight: 980, stop: 1 },
  { id: "p11", name: "Pipes", weight: 960, stop: 1 },
  { id: "p12", name: "Lamps", weight: 260, stop: 1, fragile: true },
  { id: "p13", name: "Boards", weight: 1240, stop: 1 },
]

export default function Demo() {
  const [load, setLoad] = React.useState<Record<number, string>>({
    2: "p1",
    3: "p2",
    4: "p3",
    5: "p4",
    6: "p5",
    7: "p10",
    8: "p6",
    9: "p8",
    11: "p7",
    12: "p9",
  })
  return (
    <div className="w-full max-w-4xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <TruckLoad pallets={pallets} value={load} onValueChange={setLoad} />
    </div>
  )
}
