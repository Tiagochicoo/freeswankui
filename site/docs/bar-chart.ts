import type { Doc } from "../doc-types"

export default {
  usage: `import { BarChart } from "@/components/swank/bar-chart"

<BarChart
  title="Visits by day"
  primaryLabel="This week"
  secondaryLabel="Last week"
  data={[
    { label: "Mon", primary: 32, secondary: 28 },
    { label: "Tue", primary: 41, secondary: 35 },
  ]}
/>`,
  examples: [
    { file: "single", title: "One series", description: "Leave out the second value for single bars, and format the numbers your way." },
  ],
  api: [
    {
      component: "BarChart",
      props: [
        { name: "data", type: "{ label: string; primary: number; secondary?: number }[]", description: "One entry per period. Values start at zero." },
        { name: "title", type: "string", description: "Names the table that screen readers get." },
        { name: "primaryLabel", type: "string", description: "Name of the first series." },
        { name: "secondaryLabel", type: "string", description: "Name of the second series." },
        { name: "format", type: "(value: number) => string", default: "String", description: "Formats the axis, the tooltip and the table." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
} satisfies Doc
