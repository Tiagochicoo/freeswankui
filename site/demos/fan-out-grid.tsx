import * as React from "react"

import { useSteps } from "@/components/swank/elapsed-time"
import { FanOutGrid } from "@/components/swank/fan-out-grid"

export default function Demo() {
  const [tick] = useSteps(100000, 260)
  const [fixed, setFixed] = React.useState<string[]>([])
  const at = 90 + (tick % 160)
  return (
    <FanOutGrid
      className="w-full max-w-sm"
      title="Tagging the photo archive"
      onRetry={(ids) => setFixed([...fixed, ...ids])}
      jobs={Array.from({ length: 216 }, (_, i) => {
        const id = String(i)
        const bad = i % 41 === 17 && !fixed.includes(id)
        return {
          id,
          label: `Album ${1960 + Math.floor(i / 4)}, box ${(i % 4) + 1}`,
          state: i < at ? (bad ? "failed" : "done") : i < at + 9 ? "running" : "waiting",
          note: i < at && bad ? "The scan is too dark to read" : undefined,
        }
      })}
    />
  )
}
