import type { Doc } from "../doc-types"

export default {
  usage: `import { ToolHeatmap } from "@/components/swank/tool-heatmap"

<ToolHeatmap
  tools={[
    { tool: "Search", calls: [4, 0, 9, 12, 7] },
    { tool: "Orders", calls: [0, 2, 3, 1, 8] },
  ]}
/>`,
  api: [
    {
      component: "ToolHeatmap",
      props: [
        { name: "tools", type: "ToolDays[]", description: "One row for each tool. Give them all the same number of days." },
        { name: "title", type: "string", default: `"Tool calls today"`, description: "The heading. The large number under it adds up the last day." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "ToolDays",
      props: [
        { name: "tool", type: "string", description: "The name of the tool." },
        { name: "calls", type: "number[]", description: "Calls per day, oldest first and today last." },
        { name: "tone", type: "Tone", description: "Its color." },
      ],
    },
  ],
} satisfies Doc
