import type { Doc } from "../doc-types"

export default {
  usage: `import { TeamDiagram } from "@/components/swank/team-diagram"

<TeamDiagram lead={lead} crew={crew} />`,
  api: [
    {
      component: "TeamDiagram",
      props: [
        { name: "lead", type: "CrewMember", description: "The agent that hands out the work." },
        { name: "crew", type: "CrewMember[]", description: "The agents that do it." },
      ],
    },
  ],
} satisfies Doc
