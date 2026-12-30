import type { Doc } from "../doc-types"

export default {
  usage: `import { StepCosts } from "@/components/swank/step-costs"

<StepCosts
  steps={[
    { label: "Write the report", kind: "Model", cost: 0.42, tokens: 28000 },
    { label: "Web search", kind: "Tool", cost: 0.08, tokens: 0 },
  ]}
/>`,
  api: [
    {
      component: "StepCosts",
      props: [
        { name: "steps", type: "CostStep[]", description: "The steps, in any order. They are sorted by cost, and a switch sorts them by tokens instead." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "CostStep",
      props: [
        { name: "label", type: "string", description: "What the step did." },
        { name: "kind", type: `"Model" | "Tool" | "Helper"`, description: "Decides the color of the bar." },
        { name: "cost", type: "number", description: "In dollars." },
        { name: "tokens", type: "number", description: "Tokens it took. A step with 0 is left out of the token view." },
      ],
    },
  ],
} satisfies Doc
