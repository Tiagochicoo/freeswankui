import type { Doc } from "../doc-types"

export default {
  usage: `import { WorkerPool } from "@/components/swank/worker-pool"

<WorkerPool waiting={waiting} workers={workers} done={done} failed={failed} />`,
  api: [
    {
      component: "WorkerPool",
      props: [
        { name: "waiting", type: "string[]", description: "Required." },
        { name: "workers", type: "{ name: string; job?: string; /** 0 to 100 */ progress?: number }[]", description: "Required." },
        { name: "done", type: "number", description: "Required." },
        { name: "failed", type: "number", description: "Required." },
      ],
    },
  ],
} satisfies Doc
