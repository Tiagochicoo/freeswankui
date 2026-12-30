import type { Doc } from "../doc-types"

export default {
  usage: `import { ThresholdBars } from "@/components/swank/threshold-bars"

<ThresholdBars title={title} data={data} limit={limit} />`,
  api: [
    {
      component: "ThresholdBars",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "note", type: "string", description: "" },
        {
          name: "data",
          type: "{ label: string; value: number; /** Drawn faintly, such as a day off. */ off?: boolean }[]",
          description: "The points to draw.",
        },
        { name: "limit", type: "number", description: "The amount that counts as full." },
        { name: "format", type: "(value: number) => string", default: "String", description: "Turns a number into its label." },
      ],
    },
  ],
} satisfies Doc
