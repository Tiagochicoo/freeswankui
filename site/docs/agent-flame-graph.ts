import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentFlameGraph } from "@/components/swank/agent-flame-graph"

<AgentFlameGraph spans={spans} />`,
  api: [{ component: "AgentFlameGraph", props: [{ name: "spans", type: "TraceSpan[]", description: "Required." }] }],
} satisfies Doc
