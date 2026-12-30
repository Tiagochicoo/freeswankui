import type { Doc } from "../doc-types"

export default {
  usage: `import { RetryForks } from "@/components/swank/retry-forks"

<RetryForks points={points} active={active} onRewind={onRewind} />`,
  api: [
    {
      component: "RetryForks",
      props: [
        { name: "points", type: "Checkpoint[]", description: "The saved points, oldest first." },
        { name: "active", type: "string", description: "Id of the point the run is at." },
        { name: "onRewind", type: "(id: string) => void", description: "Runs with the id of the point to go back to." },
      ],
    },
  ],
} satisfies Doc
