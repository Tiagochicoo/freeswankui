import type { Doc } from "../doc-types"

export default {
  usage: `import { ModelLadder } from "@/components/swank/model-ladder"

<ModelLadder
  levels={[
    { name: "Quick", handled: 612, cost: 0.002 },
    { name: "Deep", handled: 171, cost: 0.031 },
    { name: "A person", handled: 37, cost: 1.2 },
  ]}
/>`,
  api: [
    {
      component: "ModelLadder",
      props: [
        { name: "levels", type: "CascadeLevel[]", description: "From the cheapest to the most expensive. What was saved is worked out against sending everything to the last model." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "CascadeLevel",
      props: [
        { name: "name", type: "string", description: "What the level is called." },
        { name: "handled", type: "number", description: "Requests that stopped here." },
        { name: "cost", type: "number", description: "Dollars per request. A level that costs $1 or more counts as a person and is left out of the savings." },
        { name: "tone", type: "Tone", description: "Its color." },
      ],
    },
  ],
} satisfies Doc
