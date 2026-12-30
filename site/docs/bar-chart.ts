import type { Doc } from "../doc-types"

export default {
  usage: `import { BarChart } from "@/components/swank/bar-chart"

<BarChart
  legend
  title="Visits by day"
  primaryLabel="This week"
  secondaryLabel="Last week"
  data={[
    { label: "Mon", primary: 3240, secondary: 2830 },
    { label: "Tue", primary: 4110, secondary: 3520 },
  ]}
/>`,
  examples: [{ file: "single", title: "One series", description: "Leave out the second value for single bars, and format the numbers your way." }],
  api: [
    {
      component: "BarChart",
      props: [
        {
          name: "data",
          type: "{ label: string; primary: number; secondary?: number }[]",
          description: "One entry per period. Values below 0 hang under the line.",
        },
        { name: "title", type: "string", description: "Names the chart and its table for screen readers." },
        {
          name: "labels, series",
          type: "string[], { label: string; values: number[] }[]",
          description: "The same data a LineChart takes, instead of data. The first two series are drawn.",
        },
        { name: "primaryLabel", type: "string", description: "Name of the first series." },
        { name: "secondaryLabel", type: "string", description: "Name of the second series." },
        { name: "legend", type: "boolean", default: "false", description: "Adds a legend above the bars." },
        {
          name: "format",
          type: "(value: number) => string",
          default: "1,234",
          description: "Turns a number into its label in the readout, the scale and the table.",
        },
        {
          name: "formatTick",
          type: "(value: number) => string",
          description: "For the scale, when it needs a shorter format. Without a format, 12,500 shows as 12.5K.",
        },
        { name: "height", type: "number", default: "224", description: "Height of the plot in pixels, with its labels." },
        { name: "empty", type: "React.ReactNode", default: "No data yet", description: "Shown when there is nothing to draw." },
        { name: "...props", type: `React.ComponentProps<"figure">`, description: "Everything a figure takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Reads the item before or after." },
    { keys: "Home, End", action: "Reads the first or last item." },
    { keys: "Esc", action: "Closes the readout." },
  ],
} satisfies Doc
