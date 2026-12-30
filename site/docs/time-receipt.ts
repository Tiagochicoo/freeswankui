import type { Doc } from "../doc-types"

export default {
  usage: `import { TimeReceipt } from "@/components/swank/time-receipt"

<TimeReceipt parts={parts} />`,
  api: [
    {
      component: "TimeReceipt",
      props: [
        { name: "parts", type: "ReasoningPart[]", description: "What the time went to, in order." },
        { name: "models", type: "string[]", description: "The models to show." },
        { name: "sources", type: "number", description: "The sources to list." },
      ],
    },
  ],
} satisfies Doc
