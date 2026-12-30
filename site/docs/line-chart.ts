import type { Doc } from "../doc-types"

export default {
  usage: `import { LineChart } from "@/components/swank/line-chart"

<LineChart title={title} labels={labels} series={series} />`,
  api: [
    {
      component: "LineChart",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "labels", type: "string[]", description: "One label per point." },
        { name: "series", type: "Series[]", description: "Required." },
        { name: "area", type: "boolean", default: "true", description: "Fills the space under solid lines." },
        { name: "curve", type: '"smooth" | "straight" | "step"', default: '"smooth"', description: "" },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
        { name: "bare", type: "boolean", description: "Hides the scale and grid." },
        { name: "legend", type: "boolean", description: "" },
      ],
    },
  ],
} satisfies Doc
