import type { Doc } from "../doc-types"

export default {
  usage: `import { StatCard, StatGroup } from "@/components/swank/stat-card"

<StatGroup>
  <StatCard label="Revenue" value="$48,210.50" change={8.2} comparison="vs. last month" trend={[3, 4, 4, 6, 5, 8]} />
  <StatCard label="Refunds" value="$1,204.00" change={3.1} invert />
</StatGroup>`,
  examples: [{ file: "single", title: "On its own", description: "Put one card in a Panel when it stands alone." }],
  api: [
    {
      component: "StatCard",
      props: [
        { name: "label", type: "string", description: "What the figure is." },
        { name: "value", type: "string", description: "The formatted figure. Decimals are muted." },
        { name: "change", type: "number", description: "Percent change. Its sign picks the arrow." },
        { name: "comparison", type: "string", description: "What the change is measured against." },
        { name: "invert", type: "boolean", default: "false", description: "Set it when a rise is bad news, such as spending." },
        { name: "trend", type: "number[]", description: "Draws a sparkline." },
        {
          name: "formatTrend",
          type: "(value: number) => string",
          description: "Makes the trend readable: pointing at it shows that value, written this way.",
        },
        { name: "trendLabels", type: "string[]", description: "One label per trend value, shown with it." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
    {
      component: "StatGroup",
      props: [
        {
          name: "...props",
          type: `React.ComponentProps<"div">`,
          description: "Everything a div takes. The cards sit side by side from the sm breakpoint.",
        },
      ],
    },
  ],
} satisfies Doc
