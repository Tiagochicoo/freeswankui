import type { Doc } from "../doc-types"

export default {
  usage: `import { HumanTakeover } from "@/components/swank/human-takeover"

<HumanTakeover agent={agent} customer={customer} reason={reason} summary={summary} tried={tried} next={next} />`,
  api: [
    {
      component: "HumanTakeover",
      props: [
        { name: "agent", type: "string", description: "The agent that hands over." },
        { name: "customer", type: "string", description: "Who it was talking to." },
        { name: "reason", type: "string", description: "Why it needs a person." },
        { name: "summary", type: "string", description: "A one-line summary." },
        { name: "tried", type: "{ text: string; worked?: boolean }[]", description: "What it did so far, and whether it worked." },
        { name: "next", type: "string", description: "What it suggests to do next." },
        { name: "onAnswer", type: "(take: boolean) => void", description: "Runs with true when the person takes over, and false when they do not." },
      ],
    },
  ],
} satisfies Doc
