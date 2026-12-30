import type { Doc } from "../doc-types"

export default {
  usage: `import { RateLimitPlanner } from "@/components/swank/rate-limit-planner"

<RateLimitPlanner runs={runs} onRunsChange={onRunsChange} limit={limit} />`,
  api: [
    {
      component: "RateLimitPlanner",
      props: [
        { name: "runs", type: "PlannedRun[]", description: "Required." },
        { name: "onRunsChange", type: "(runs: PlannedRun[]) => void", description: "Required." },
        { name: "limit", type: "number", description: "The amount that counts as full." },
      ],
    },
  ],
} satisfies Doc
