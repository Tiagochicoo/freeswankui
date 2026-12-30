import * as React from "react"

import { type PickItem, PickRoute } from "@/components/swank/pick-route"

const stock = Object.fromEntries(
  ["A", "B", "C", "D", "E"].flatMap((aisle, a) =>
    Array.from({ length: 18 }, (_, i) => [`${aisle}${i + 1}`, Math.round(Math.abs(Math.sin(a * 5 + i * 1.7)) * 100) / 100])
  )
)

export default function Demo() {
  const [items, setItems] = React.useState<PickItem[]>([
    { id: "1", name: "Camping stove", count: 1, shelf: "D5" },
    { id: "2", name: "Rain cover", count: 3, shelf: "A4", picked: true },
    { id: "3", name: "Head torch", count: 2, shelf: "B11" },
    { id: "4", name: "Tent pegs, 10", count: 4, shelf: "A13", picked: true },
    { id: "5", name: "Tin mug", count: 6, shelf: "D12" },
    { id: "6", name: "Sleeping mat", count: 2, shelf: "B6" },
  ])
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <PickRoute items={items} onItemsChange={setItems} stock={stock} />
    </div>
  )
}
