import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentCrew } from "@/components/swank/agent-crew"

<AgentCrew lead={lead} crew={crew} />`,
  api: [
    {
      component: "AgentCrew",
      props: [
        { name: "lead", type: "CrewMember", description: "Required." },
        { name: "crew", type: "CrewMember[]", description: "Required." },
      ],
    },
  ],
} satisfies Doc
