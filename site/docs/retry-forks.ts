import type { Doc } from "../doc-types"

export default {
  usage: `import { RetryForks } from "@/components/swank/retry-forks"

<RetryForks points={points} active={active} onRewind={onRewind} />`,
  api: [
    {
      component: "RetryForks",
      props: [
        { name: "points", type: "Checkpoint[]", description: "Required." },
        { name: "active", type: "string", description: "Required." },
        { name: "onRewind", type: "(id: string) => void", description: "Required." },
      ],
    },
  ],
} satisfies Doc
