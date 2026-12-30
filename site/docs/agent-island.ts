import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentIsland } from "@/components/swank/agent-island"

<AgentIsland agent={agent} steps={steps} />`,
  api: [
    {
      component: "AgentIsland",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "steps", type: "IslandStep[]", description: "The steps, in order." },
        { name: "paused", type: "boolean", description: "Position of the current step." },
        { name: "onPausedChange", type: "(paused: boolean) => void", description: "" },
        { name: "onStop", type: "() => void", description: "" },
      ],
    },
  ],
} satisfies Doc
