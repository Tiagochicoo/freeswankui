import * as React from "react"

import { type PlannedRun, RateLimitPlanner } from "@/components/swank/rate-limit-planner"

export default function Demo() {
  const [runs, setRuns] = React.useState<PlannedRun[]>([
    { id: "1", agent: "Scout", start: 8, hours: 5, load: 40 },
    { id: "2", agent: "Tally", start: 9, hours: 4, load: 55 },
    { id: "3", agent: "Relay", start: 10, hours: 8, load: 30 },
    { id: "4", agent: "Quill", start: 11, hours: 3, load: 35 },
  ])
  return <RateLimitPlanner className="max-w-3xl" limit={100} runs={runs} onRunsChange={setRuns} />
}
