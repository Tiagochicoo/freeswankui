import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentCheckpoints } from "@/components/swank/agent-checkpoints"

<AgentCheckpoints checkpoints={checkpoints} active={active} onRewind={onRewind} />`,
  api: [
    {
      component: "AgentCheckpoints",
      props: [
        { name: "checkpoints", type: "Checkpoint[]", description: "Required." },
        { name: "active", type: "string", description: "Required." },
        { name: "onRewind", type: "(id: string) => void", description: "Required." },
      ],
    },
  ],
} satisfies Doc
