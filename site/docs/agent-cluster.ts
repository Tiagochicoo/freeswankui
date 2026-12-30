import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentCluster } from "@/components/swank/agent-cluster"

<AgentCluster lead={lead} members={members} />`,
  api: [
    {
      component: "AgentCluster",
      props: [
        { name: "lead", type: "string", description: "Name of the agent in charge." },
        { name: "members", type: "GroupMember[]", description: "The agents in the group." },
        { name: "message", type: "{ from: string; text: string }", description: "The newest thing one of them said." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Starts unfolded." },
      ],
    },
  ],
} satisfies Doc
