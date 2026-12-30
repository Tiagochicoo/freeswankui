import * as React from "react"

import { ToothChart, type ToothRecord } from "@/components/swank/tooth-chart"

export default function Demo() {
  const [teeth, setTeeth] = React.useState<ToothRecord>({
    "16": [{ finding: "decay", surfaces: ["biting", "back"] }],
    "14": [{ finding: "filling", surfaces: ["biting"] }],
    "26": [{ finding: "crown" }, { finding: "root canal" }],
    "28": [{ finding: "missing" }],
    "36": [
      { finding: "implant", planned: true },
      { finding: "crown", planned: true },
    ],
    "38": [{ finding: "missing" }],
    "46": [{ finding: "filling", planned: true, surfaces: ["biting", "front"] }],
    "48": [{ finding: "missing" }],
  })
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70 sm:p-5">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-semibold">Check-up, sample patient</h3>
        <p className="text-xs text-muted-foreground">Sample data</p>
      </div>
      <ToothChart value={teeth} onValueChange={setTeeth} />
    </div>
  )
}
