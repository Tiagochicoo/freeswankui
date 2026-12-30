import type { Doc } from "../doc-types"

export default {
  usage: `import { TrendChart } from "@/components/swank/trend-chart"

<TrendChart legend kind="bars" title="Orders" labels={days} values={thisWeek} previous={lastWeek} />`,
  api: [
    {
      component: "TrendChart",
      props: [
        { name: "title", type: "string", description: "Names the chart for screen readers." },
        { name: "labels", type: "string[]", description: "One label per value." },
        { name: "values", type: "number[]", description: "The period you care about." },
        { name: "previous", type: "number[]", description: "The same period before, drawn quieter." },
        { name: "kind", type: `"line" | "area" | "bars" | "spark"`, default: `"area"`, description: "How to draw it." },
        { name: "names", type: "[now: string, before: string]", default: `["This period", "Period before"]`, description: "Names the two series." },
        { name: "legend", type: "boolean", default: "false", description: "Adds a legend above the plot." },
        { name: "height", type: "number", description: "Height of the plot in pixels." },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Reads the item before or after." },
    { keys: "Home, End", action: "Reads the first or last item." },
    { keys: "Esc", action: "Closes the readout." },
  ],
} satisfies Doc
