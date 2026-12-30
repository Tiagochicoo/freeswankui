import type { Doc } from "../doc-types"

export default {
  usage: `import { StepPath } from "@/components/swank/step-path"

<StepPath steps={steps} />`,
  api: [
    {
      component: "StepPath",
      props: [
        { name: "steps", type: "TrailStep[]", description: "The steps, in order." },
        { name: "onApprove", type: "() => void", description: "Position of the current step." },
      ],
    },
  ],
} satisfies Doc
