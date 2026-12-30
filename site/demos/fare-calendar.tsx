import * as React from "react"

import { FareCalendar } from "@/components/swank/fare-calendar"

// Made-up prices that are higher on weekends and in early June.
const fares = Object.fromEntries(
  Array.from({ length: 105 }, (_, i) => {
    const date = new Date(2027, 4, 3 + i)
    const weekend = [0, 5, 6].includes(date.getDay()) ? 34 : 0
    const price = Math.round(92 + weekend + 21 * Math.sin(i / 11) + 14 * Math.sin(i * 2.3) + (i % 13 === 4 ? -26 : 0))
    return [`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`, price]
  })
)

export default function Demo() {
  const [trip, setTrip] = React.useState<{ out?: string; back?: string }>({ out: "2027-05-18", back: "2027-05-25" })
  return (
    <div className="w-full max-w-2xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70 sm:p-5">
      <FareCalendar fares={fares} value={trip} onValueChange={setTrip} />
    </div>
  )
}
