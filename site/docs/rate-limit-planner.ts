import type { Doc } from "../doc-types"

export default {
  usage: `import { RateLimitPlanner } from "@/components/swank/rate-limit-planner"

<RateLimitPlanner
  limit={100}
  runs={runs}
  onRunsChange={setRuns}
/>`,
  api: [
    {
      component: "RateLimitPlanner",
      props: [
        { name: "runs", type: "PlannedRun[]", description: "Each run with its start and length in hours, and its load per minute." },
        { name: "onRunsChange", type: "(runs: PlannedRun[]) => void", description: "Called when a run is moved or all are spread out." },
        { name: "limit", type: "number", description: "Most requests allowed per minute." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
  keyboard: [
    { keys: "Left, Right", action: "Move the run by half an hour" },
  ],
} satisfies Doc
