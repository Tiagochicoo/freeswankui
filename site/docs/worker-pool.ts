import type { Doc } from "../doc-types"

export default {
  usage: `import { WorkerPool } from "@/components/swank/worker-pool"

<WorkerPool waiting={waiting} workers={workers} done={done} failed={failed} />`,
  api: [
    {
      component: "WorkerPool",
      props: [
        { name: "waiting", type: "string[]", description: "Names of the jobs in line, next one first." },
        { name: "workers", type: "{ name: string; job?: string; /** 0 to 100 */ progress?: number }[]", description: "The workers. One without a job is free." },
        { name: "done", type: "number", description: "Jobs that are finished." },
        { name: "failed", type: "number", description: "Jobs that did not work." },
      ],
    },
  ],
} satisfies Doc
