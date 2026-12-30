import type { Doc } from "../doc-types"

export default {
  usage: `import { KpiChart } from "@/components/swank/kpi-chart"

<KpiChart value={value} />`,
  api: [
    {
      component: "KpiChart",
      props: [
        { name: "value", type: "string", description: "The current value." },
        { name: "comparison", type: "string", description: "Percent change." },
        { name: "action", type: "React.ReactNode", description: "A control on the right of the header." },
      ],
    },
  ],
} satisfies Doc
