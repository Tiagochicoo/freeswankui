import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentQueue } from "@/components/swank/agent-queue"

<AgentQueue waiting={waiting} workers={workers} done={done} failed={failed} />`,
  api: [
    {
      component: "AgentQueue",
      props: [
        { name: "waiting", type: "string[]", description: "Required." },
        { name: "workers", type: "{ name: string; job?: string; /** 0 to 100 */ progress?: number }[]", description: "Required." },
        { name: "done", type: "number", description: "Required." },
        { name: "failed", type: "number", description: "Required." },
      ],
    },
  ],
} satisfies Doc
