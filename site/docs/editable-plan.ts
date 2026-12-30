import type { Doc } from "../doc-types"

export default {
  usage: `import { EditablePlan } from "@/components/swank/editable-plan"

<EditablePlan steps={steps} onStepsChange={onStepsChange} />`,
  api: [
    {
      component: "EditablePlan",
      props: [
        { name: "steps", type: "PlanStep[]", description: "The steps, in order." },
        { name: "onStepsChange", type: "(steps: PlanStep[]) => void", description: "Runs with the new list when a step is renamed, moved or removed." },
        { name: "onRetry", type: "(id: string) => void", description: "Called when the person starts the plan." },
      ],
    },
  ],
} satisfies Doc
