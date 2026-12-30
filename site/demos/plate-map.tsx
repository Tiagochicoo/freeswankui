import * as React from "react"

import { PlateMap, type PlateSample, type PlateWell } from "@/components/swank/plate-map"

const samples: PlateSample[] = [
  { id: "a", name: "Compound 14" },
  { id: "b", name: "Compound 22" },
  { id: "c", name: "Compound 31" },
  { id: "blank", name: "Blank", control: true },
]
// Three samples, each thinned out over ten columns, with blanks at the end.
const start = Object.fromEntries(
  ["A", "B", "C", "D", "E", "F"].flatMap((row, r) => [
    ...Array.from({ length: 10 }, (_, i) => [`${row}${i + 1}`, { sample: "abc"[Math.floor(r / 2)], strength: 100 / 2 ** i }]),
    [`${row}12`, { sample: "blank" }],
  ])
)

export default function Demo() {
  const [wells, setWells] = React.useState<Record<string, PlateWell>>(start)
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <PlateMap samples={samples} value={wells} onValueChange={setWells} />
    </div>
  )
}
