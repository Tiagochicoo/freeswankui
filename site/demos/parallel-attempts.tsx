import * as React from "react"

import { useSeconds } from "@/components/swank/elapsed-time"
import { ParallelAttempts } from "@/components/swank/parallel-attempts"

export default function Demo() {
  const [kept, setKept] = React.useState<string>()
  const seconds = useSeconds(true)
  return (
    <ParallelAttempts
      className="max-w-3xl"
      kept={kept}
      onKeep={setKept}
      attempts={[
        { id: "1", name: "Attempt 1", approach: "Cache the star chart on the device", tests: [12, 12], seconds: 252, cost: 0.84, lines: 61 },
        { id: "2", name: "Attempt 2", approach: "Draw only the visible part of the sky", tests: [10, 12], seconds: 188, cost: 0.52, lines: 143 },
        {
          id: "3",
          name: "Attempt 3",
          approach: "Load small tiles as you pan",
          tests: [7, 12],
          seconds: 301 + seconds,
          cost: 1.1,
          lines: 208,
          running: true,
        },
      ]}
    />
  )
}
