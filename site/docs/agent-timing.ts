import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentTiming } from "@/components/swank/agent-timing"

<AgentTiming rows={rows} end={end} />`,
  api: [
    {
      component: "AgentTiming",
      props: [
        { name: "rows", type: "TimingRow[]", description: "The rows to show." },
        { name: "end", type: "number", description: "Required." },
      ],
    },
  ],
} satisfies Doc
