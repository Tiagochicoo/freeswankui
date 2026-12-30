import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentPlan } from "@/components/swank/agent-plan"

<AgentPlan steps={steps} onStepsChange={onStepsChange} />`,
  api: [
    {
      component: "AgentPlan",
      props: [
        { name: "steps", type: "PlanStep[]", description: "The steps, in order." },
        { name: "onStepsChange", type: "(steps: PlanStep[]) => void", description: "Required." },
        { name: "onRetry", type: "(id: string) => void", description: "Called when the person starts the plan." },
      ],
    },
  ],
} satisfies Doc
