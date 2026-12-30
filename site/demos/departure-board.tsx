import * as React from "react"
import { RefreshCw } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { DepartureBoard, type DepartureRow } from "@/components/swank/departure-board"

const flights: DepartureRow[] = [
  { id: "1", time: "10:05", to: "Reykjavik", number: "KL 204", gate: "A4", status: "Boarding", tone: "good" },
  { id: "2", time: "10:20", to: "Marseille", number: "OV 71", gate: "C12", status: "On time" },
  { id: "3", time: "10:45", to: "Tallinn", number: "KL 388", gate: "A9", status: "Delayed", tone: "warn" },
  { id: "4", time: "11:10", to: "Marrakesh", number: "SU 519", gate: "B2", status: "On time" },
  { id: "5", time: "11:25", to: "Edinburgh", number: "OV 16", gate: "C3", status: "Canceled", tone: "bad" },
  { id: "6", time: "11:50", to: "Valencia", number: "SU 40", gate: "B7", status: "On time" },
  { id: "7", time: "12:15", to: "Gothenburg", number: "KL 92", gate: "A1", status: "On time" },
]

export default function Demo() {
  const [at, setAt] = React.useState(0)
  return (
    <div className="w-full max-w-3xl">
      <DepartureBoard rows={flights.slice(at, at + 5)} />
      <div className="mt-3 flex justify-center">
        <SwankButton onClick={() => setAt((at + 1) % 3)}>
          <RefreshCw /> Next departures
        </SwankButton>
      </div>
    </div>
  )
}
