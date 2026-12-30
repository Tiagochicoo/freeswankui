import type { Doc } from "../doc-types"

export default {
  usage: `import { KpiChart } from "@/components/swank/kpi-chart"

<KpiChart
  title="Active users"
  value="1,550"
  change={9.2}
  comparison="vs. the period before"
  labels={labels}
  series={[{ label: "Web", values }]}
/>`,
  api: [
    {
      component: "KpiChart",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "value", type: "string", description: "The headline number, already formatted." },
        { name: "change", type: "number", description: "Percent change. Its sign picks the arrow and the color." },
        { name: "comparison", type: "string", description: "What the change is measured against." },
        { name: "invert", type: "boolean", default: "false", description: "Set when a rise is bad news, such as spending." },
        { name: "action", type: "React.ReactNode", description: "Sits in the top right corner, such as a range picker." },
        { name: "...props", type: "LineChartProps", description: "Everything LineChart takes, apart from bare." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Reads the item before or after." },
    { keys: "Home, End", action: "Reads the first or last item." },
    { keys: "Esc", action: "Closes the readout." },
  ],
} satisfies Doc
