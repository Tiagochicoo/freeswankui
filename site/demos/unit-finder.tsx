import * as React from "react"

import { type BuildingUnit, UnitFinder } from "@/components/swank/unit-finder"

const units: BuildingUnit[] = [5, 4, 3, 2, 1].flatMap((floor) =>
  [2, 1, 3, 2].map((rooms, place) => {
    const area = [0, 38, 61, 84][rooms] + floor
    return {
      id: `${floor}${"ABCD"[place]}`,
      floor,
      place,
      rooms,
      area,
      price: Math.round((area * (4100 + floor * 160)) / 1000) * 1000,
      facing: place < 2 ? "Garden" : "Street",
      state: ["5B", "4C", "2A", "1D", "3D"].includes(`${floor}${"ABCD"[place]}`)
        ? "sold"
        : ["3A", "2C"].includes(`${floor}${"ABCD"[place]}`)
          ? "held"
          : "free",
    }
  })
)

export default function Demo() {
  const [unit, setUnit] = React.useState("4A")
  const [asked, setAsked] = React.useState("")
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <UnitFinder units={units} value={unit} onValueChange={setUnit} onAsk={(one) => setAsked(`We will call you about home ${one.id}.`)} />
      <p role="status" className="mt-3 text-[13px] text-muted-foreground empty:hidden">
        {asked}
      </p>
    </div>
  )
}
