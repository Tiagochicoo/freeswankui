import * as React from "react"

import { useSeconds } from "@/components/swank/elapsed-time"
import { WaitingTime } from "@/components/swank/waiting-time"

export default function Demo() {
  const [done, setDone] = React.useState<string[]>([])
  const now = 860 + useSeconds(true) / 2
  const end = (id: string) => (done.includes(id) ? 861 : undefined)
  return (
    <WaitingTime
      className="max-w-3xl"
      start={540}
      end={960}
      now={now}
      formatTick={(value) => `${Math.floor(value / 60)}:${String(Math.round(value % 60)).padStart(2, "0")}`}
      onAnswer={(id) => setDone([...done, id])}
      lanes={[
        {
          agent: "Scout",
          work: [
            [545, 620],
            [668, 790],
          ],
          waits: [
            { id: "1", start: 620, end: 668, ask: "Which mill?" },
            { id: "2", start: 790, end: end("2"), ask: "May I order a sample?" },
          ],
        },
        {
          agent: "Quill",
          work: [
            [560, 700],
            [715, 850],
          ],
          waits: [{ id: "3", start: 700, end: 715, ask: "Which photo?" }],
        },
        { agent: "Relay", work: [[580, 740]], waits: [{ id: "4", start: 740, end: end("4"), ask: "Refund order 4817?" }] },
      ]}
    />
  )
}
