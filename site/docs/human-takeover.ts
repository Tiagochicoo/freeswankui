import type { Doc } from "../doc-types"

export default {
  usage: `import { HumanTakeover } from "@/components/swank/human-takeover"

<HumanTakeover agent={agent} customer={customer} reason={reason} summary={summary} tried={tried} next={next} />`,
  api: [
    {
      component: "HumanTakeover",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "customer", type: "string", description: "Required." },
        { name: "reason", type: "string", description: "Required." },
        { name: "summary", type: "string", description: "A one-line summary." },
        { name: "tried", type: "{ text: string; worked?: boolean }[]", description: "Required." },
        { name: "next", type: "string", description: "Required." },
        { name: "onAnswer", type: "(take: boolean) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
