import * as React from "react"

import { BodyMap, type PainMark } from "@/components/swank/body-map"

export default function Demo() {
  const [marks, setMarks] = React.useState<PainMark[]>([
    { part: "back-left-belly", level: 7, kind: "Sharp" },
    { part: "front-left-knee", level: 4, kind: "Aching" },
    { part: "front-right-shoulder", level: 2, kind: "Aching" },
  ])
  return (
    <div className="w-full max-w-xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <h3 className="mb-3 text-sm font-semibold">Where does it hurt today?</h3>
      <BodyMap value={marks} onValueChange={setMarks} />
    </div>
  )
}
