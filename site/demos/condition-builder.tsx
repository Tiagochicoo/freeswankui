import * as React from "react"

import { ConditionBuilder, type ConditionField, type ConditionGroup, matchesConditions } from "@/components/swank/condition-builder"
import { cn } from "@/lib/utils"

const boats = [
  { name: "Petrel", length: 9, type: "Sail", serviced: "2026-03-02", rented: false },
  { name: "Little Auk", length: 6, type: "Rowing", serviced: "2026-08-19", rented: true },
  { name: "Marigold", length: 12, type: "Sail", serviced: "2026-09-30", rented: false },
  { name: "Tern", length: 7, type: "Motor", serviced: "2025-11-12", rented: false },
  { name: "Oyster", length: 11, type: "Motor", serviced: "2026-05-21", rented: true },
]
const fields: ConditionField[] = [
  { id: "name", label: "Name", type: "text" },
  { id: "length", label: "Length", type: "number", unit: "m" },
  { id: "type", label: "Type", type: "choice", options: ["Sail", "Motor", "Rowing"] },
  { id: "serviced", label: "Last service", type: "date" },
  { id: "rented", label: "Rented out", type: "yesno" },
]

export default function Demo() {
  const [filter, setFilter] = React.useState<ConditionGroup>({
    id: "top",
    join: "all",
    rules: [
      { id: "a", field: "rented", test: "no", value: "" },
      {
        id: "b",
        join: "any",
        rules: [
          { id: "c", field: "type", test: "is", value: "Sail" },
          { id: "d", field: "length", test: "below", value: "8" },
        ],
      },
    ],
  })
  const found = boats.filter((boat) => matchesConditions(filter, boat))
  return (
    <div className="w-full max-w-xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <ConditionBuilder label="Boat filter" fields={fields} value={filter} onValueChange={setFilter} />
      <div className="mt-4 border-t border-border/70 pt-3 text-[13px]">
        <p role="status" className="text-muted-foreground">
          {found.length} of {boats.length} boats fit
        </p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {boats.map((boat) => (
            <li
              key={boat.name}
              className={cn(
                "rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-border transition-opacity duration-300",
                !found.includes(boat) && "opacity-35"
              )}
            >
              {boat.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
