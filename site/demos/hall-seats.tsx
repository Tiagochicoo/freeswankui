import * as React from "react"

import { type HallArea, HallSeats, seatsInRow } from "@/components/swank/hall-seats"

const areas: HallArea[] = [
  { id: "front", name: "Front", price: 96, rows: 5, from: -34, to: 34, near: 84 },
  { id: "left", name: "Left", price: 58, rows: 9, from: -84, to: -38, near: 92 },
  { id: "right", name: "Right", price: 58, rows: 9, from: 38, to: 84, near: 92 },
  { id: "back", name: "Back", price: 42, rows: 6, from: -34, to: 34, near: 166 },
]
// About a third of the seats are gone, in small groups.
const taken = areas.flatMap((area) =>
  Array.from({ length: area.rows }, (_, row) =>
    Array.from({ length: seatsInRow(area, row + 1) }, (_, seat) => seat + 1)
      .filter((seat) => Math.sin(seat * 0.9 + row * 2.4 + area.near) > 0.45)
      .map((seat) => `${area.id}:${row + 1}:${seat}`)
  ).flat()
)

export default function Demo() {
  const [seats, setSeats] = React.useState<string[]>([])
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <HallSeats areas={areas} value={seats} onValueChange={setSeats} taken={taken} />
    </div>
  )
}
