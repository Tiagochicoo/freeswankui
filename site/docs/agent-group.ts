import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentGroup } from "@/components/swank/agent-group"

<AgentGroup lead={lead} members={members} />`,
  api: [
    {
      component: "AgentGroup",
      props: [
        { name: "lead", type: "string", description: "Required." },
        { name: "members", type: "GroupMember[]", description: "Required." },
        { name: "message", type: "{ from: string; text: string }", description: "" },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Starts unfolded." },
      ],
    },
  ],
} satisfies Doc
