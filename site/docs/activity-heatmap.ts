import type { Doc } from "../doc-types"

export default {
  usage: `import { ActivityHeatmap } from "@/components/swank/activity-heatmap"

<ActivityHeatmap
  title="Visits by hour"
  columns={["9am", "10am", "11am"]}
  rows={[{ label: "Mon", values: [61, 88, 74] }]}
  format={(value) => \`\${value} visits\`}
/>`,
  api: [
    {
      component: "ActivityHeatmap",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "rows", type: "{ label: string; values: number[] }[]", description: "One row per day, one number per column." },
        { name: "columns", type: "string[]", description: "One label per column." },
        { name: "format", type: "(value: number) => string", default: "String", description: "Turns a number into its label." },
        { name: "ends", type: "[low: string, high: string]", default: `["Quiet", "Busy"]`, description: "Words at the two ends of the color key." },
        { name: "...props", type: `React.ComponentProps<"figure">`, description: "Everything a figure takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "← → ↑ ↓", action: "Moves the readout, starting from the busiest square." },
    { keys: "Esc", action: "Closes the readout." },
  ],
} satisfies Doc
