import type { Doc } from "../doc-types"

export default {
  usage: `import { ActivityHeatmap } from "@/components/swank/activity-heatmap"

<ActivityHeatmap title={title} columns={columns} />`,
  api: [
    {
      component: "ActivityHeatmap",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "columns", type: "string[]", description: "One row per day, one number per column." },
        { name: "format", type: "(value: number) => string", default: "String", description: "Turns a number into its label." },
      ],
    },
  ],
} satisfies Doc
