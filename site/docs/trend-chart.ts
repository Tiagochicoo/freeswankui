import type { Doc } from "../doc-types"

export default {
  usage: `import { TrendChart } from "@/components/swank/trend-chart"

<TrendChart title={title} labels={labels} values={values} />`,
  api: [
    {
      component: "TrendChart",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "labels", type: "string[]", description: "Required." },
        { name: "values", type: "number[]", description: "Required." },
        { name: "kind", type: '"line" | "area" | "bars" | "spark"', default: '"area"', description: "The same period before, drawn quieter." },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
      ],
    },
  ],
} satisfies Doc
