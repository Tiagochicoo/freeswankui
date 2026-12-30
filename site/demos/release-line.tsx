import * as React from "react"

import { useSteps } from "@/components/swank/elapsed-time"
import { ReleaseLine, type QueueChange } from "@/components/swank/release-line"

const queue: QueueChange[] = [
  { id: "1", title: "Faster map tiles", author: "Moss", agent: true, state: "waiting" },
  { id: "2", title: "Fix the tide clock on leap days", author: "Noor Aziz", state: "waiting" },
  { id: "3", title: "Drop the old login page", author: "Wren", agent: true, state: "waiting" },
  { id: "4", title: "Dark mode for the logbook", author: "Echo", agent: true, state: "waiting" },
]
export default function Demo() {
  const [tick] = useSteps(100000, 300)
  const [gone, setGone] = React.useState<string[]>([])
  const at = tick % 72
  return (
    <ReleaseLine
      className="w-full max-w-sm"
      branch="release"
      onRemove={(id) => setGone([...gone, id])}
      changes={queue
        .filter((item) => !gone.includes(item.id))
        .map((item, i) => {
          const from = i * 9
          const bad = item.id === "3"
          return at < from
            ? item
            : at < from + 14
              ? { ...item, state: "testing", progress: (at - from) / 14 }
              : { ...item, state: bad ? "failed" : "passed", note: bad ? "one test broke" : "ready" }
        })}
    />
  )
}
