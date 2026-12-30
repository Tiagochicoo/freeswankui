import type { Doc } from "../doc-types"

export default {
  usage: `import { SummaryCard } from "@/components/swank/summary-card"

<SummaryCard>...</SummaryCard>`,
  api: [
    {
      component: "SummaryCard",
      props: [
        { name: "title", type: "string", default: '"Summary"', description: "The heading." },
        { name: "children", type: "string", description: "The content." },
        { name: "from", type: "string", description: 'What it was made from, such as "6 messages".' },
        {
          name: "onRefresh",
          type: "() => Promise<void>",
          description: "Called for a new version. The card shows it is working until the promise ends.",
        },
      ],
    },
  ],
} satisfies Doc
