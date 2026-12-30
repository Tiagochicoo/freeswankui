import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentTrail } from "@/components/swank/agent-trail"

<AgentTrail steps={steps} />`,
  api: [
    {
      component: "AgentTrail",
      props: [
        { name: "steps", type: "TrailStep[]", description: "The steps, in order." },
        { name: "onApprove", type: "() => void", description: "Position of the current step." },
      ],
    },
  ],
} satisfies Doc
