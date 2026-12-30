import * as React from "react"

import { DamageCheck, type DamageMark } from "@/components/swank/damage-check"

export default function Demo() {
  const [marks, setMarks] = React.useState<DamageMark[]>([
    { id: "a", x: 30, y: 8, part: "Front bumper", kind: "Scratch", before: true, note: "Light" },
    { id: "b", x: 85, y: 68, part: "Right back door", kind: "Dent", before: true },
    { id: "c", x: 16, y: 46, part: "Left front door", kind: "Dent", note: "Size of a coin" },
    { id: "d", x: 62, y: 35, part: "Windshield", kind: "Crack" },
  ])
  return (
    <div className="w-full max-w-lg rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70 sm:p-5">
      <h3 className="mb-3 text-sm font-semibold">Return check, small hatchback</h3>
      <DamageCheck value={marks} onValueChange={setMarks} />
    </div>
  )
}
