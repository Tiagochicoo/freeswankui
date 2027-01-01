import * as React from "react"

import { type PlannerZone, ZonePlanner } from "@/components/swank/zone-planner"

const zones: PlannerZone[] = [
  { id: "lisbon", name: "Lisbon", zone: "Europe/Lisbon", hours: [9, 18] },
  { id: "toronto", name: "Toronto", zone: "America/Toronto", hours: [8, 17] },
  { id: "nairobi", name: "Nairobi", zone: "Africa/Nairobi", hours: [9, 19] },
]

export default function Demo() {
  const [time, setTime] = React.useState(new Date("2027-06-09T14:00:00Z"))
  return <ZonePlanner className="max-w-4xl" zones={zones} value={time} onValueChange={setTime} />
}
