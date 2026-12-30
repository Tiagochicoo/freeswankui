import type { Doc } from "../doc-types"

export default {
  usage: `import { ReasoningSummary } from "@/components/swank/reasoning-summary"

<ReasoningSummary parts={parts} />`,
  api: [
    {
      component: "ReasoningSummary",
      props: [
        { name: "parts", type: "ReasoningPart[]", description: "Required." },
        { name: "models", type: "string[]", description: "The models to show." },
        { name: "sources", type: "number", description: "The sources to list." },
      ],
    },
  ],
} satisfies Doc
