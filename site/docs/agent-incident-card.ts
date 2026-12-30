import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentIncidentCard } from "@/components/swank/agent-incident-card"

<AgentIncidentCard agent={agent} title={title} change={change} failures={failures} />`,
  api: [
    {
      component: "AgentIncidentCard",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "title", type: "string", description: "The heading." },
        { name: "change", type: "string", description: "Position in `errors` where the change went live." },
        { name: "failures", type: "{ text: string; time: string }[]", description: "Required." },
        { name: "onRollBack", type: "() => void", description: "" },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Starts unfolded." },
      ],
    },
  ],
} satisfies Doc
