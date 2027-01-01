import type { Doc } from "../doc-types"

export default {
  usage: `import { RadarChart } from "@/components/swank/radar-chart"

<RadarChart title={title} axes={axes} series={series} />`,
  api: [
    {
      component: "RadarChart",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "axes", type: "string[]", description: "The names around the web. Three or more." },
        { name: "series", type: "RadarSeries[]", description: "Required." },
        { name: "max", type: "number", default: "100", description: "The value at the outer edge." },
        { name: "format", type: "(value: number) => string", default: "String", description: "Turns a number into its label." },
      ],
    },
  ],
} satisfies Doc
