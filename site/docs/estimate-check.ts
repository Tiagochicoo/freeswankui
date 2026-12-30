import type { Doc } from "../doc-types"

export default {
  usage: `import { EstimateCheck } from "@/components/swank/estimate-check"

<EstimateCheck
  steps={[
    { id: "1", title: "List the changes", planned: 20, actual: 34, why: "Two pages were missing." },
    { id: "2", title: "Translate the annex", actual: 16 },
    { id: "3", title: "Draft a second version", planned: 15 },
  ]}
/>`,
  api: [
    {
      component: "EstimateCheck",
      props: [
        { name: "steps", type: "ComparedStep[]", description: "Every step that was planned or done." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "ComparedStep",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What the step was." },
        { name: "planned", type: "number", description: "Minutes it should have taken. Leave it out when nobody planned the step. Optional." },
        { name: "actual", type: "number", description: "Minutes it took. Leave it out when the step was skipped. Optional." },
        { name: "why", type: "string", description: "The reason for the difference, shown when the row is open. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Shows the reason of the step in focus." },
  ],
} satisfies Doc
