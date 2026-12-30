import type { Doc } from "../doc-types"

export default {
  usage: `import { StackedBars } from "@/components/swank/stacked-bars"

<StackedBars title={title} labels={labels} series={series} />`,
  api: [
    {
      component: "StackedBars",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "labels", type: "string[]", description: "Required." },
        { name: "series", type: "Series[]", description: "Required." },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
      ],
    },
  ],
} satisfies Doc
