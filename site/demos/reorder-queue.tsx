import * as React from "react"
import { Hammer } from "lucide-react"

import { ReorderQueue } from "@/components/swank/reorder-queue"

const shops = { a: "Brickyard", b: "Tram Shed", c: "Silo Nine", d: "The Annex" }
export default function Demo() {
  const [ids, setIds] = React.useState(["a", "b", "c", "d"])
  return (
    <ReorderQueue
      className="max-w-xs rounded-2xl bg-card p-2 ring-1 ring-border"
      label="Order of sites"
      lockedIcon={<Hammer />}
      onReorder={setIds}
      items={ids.map((id, i) => ({
        id,
        label: shops[id as "a"],
        detail: `Week ${i + 1}`,
        note: i ? `Idle ${i * 5} days` : "On site",
        locked: i === 0,
      }))}
    />
  )
}
