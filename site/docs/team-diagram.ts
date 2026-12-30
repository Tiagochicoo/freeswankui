import type { Doc } from "../doc-types"

export default {
  usage: `import { TeamDiagram } from "@/components/swank/team-diagram"

<TeamDiagram lead={lead} crew={crew} />`,
  api: [
    {
      component: "TeamDiagram",
      props: [
        { name: "lead", type: "CrewMember", description: "Required." },
        { name: "crew", type: "CrewMember[]", description: "Required." },
      ],
    },
  ],
} satisfies Doc
