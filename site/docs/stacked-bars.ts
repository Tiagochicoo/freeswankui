import type { Doc } from "../doc-types"

export default {
  usage: `import { StackedBars } from "@/components/swank/stacked-bars"

<StackedBars
  title="Balance by month"
  labels={["Jul", "Aug"]}
  series={[
    { label: "Checking", values: [22, 25] },
    { label: "Savings", values: [14, 15] },
  ]}
/>`,
  api: [
    {
      component: "StackedBars",
      props: [
        { name: "title", type: "string", description: "Names the chart and its table for screen readers." },
        { name: "labels", type: "string[]", description: "One label per column." },
        {
          name: "series",
          type: "{ label: string; values: number[]; color?: string }[]",
          description: "One entry per part. Values below 0 stack downward.",
        },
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
        { name: "height", type: "number", default: "208", description: "Height of the plot in pixels, with its labels." },
        { name: "empty", type: "React.ReactNode", default: "No data yet", description: "Shown when there is nothing to draw." },
        { name: "...props", type: `React.ComponentProps<"figure">`, description: "Everything a figure takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Reads the item before or after." },
    { keys: "Home, End", action: "Reads the first or last item." },
    { keys: "Esc", action: "Closes the readout." },
    { keys: "Tab, Enter", action: "Hides or shows a part from the legend." },
  ],
} satisfies Doc
