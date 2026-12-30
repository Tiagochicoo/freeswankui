import type { Doc } from "../doc-types"

export default {
  usage: `import { ContributionChart } from "@/components/swank/contribution-chart"

<ContributionChart title={title} />`,
  api: [
    {
      component: "ContributionChart",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "view", type: '"grid" | "bars"', default: '"grid"', description: "The last day shown." },
      ],
    },
  ],
} satisfies Doc
