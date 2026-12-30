import type { Doc } from "../doc-types"

export default {
  usage: `import { TickTimeline } from "@/components/swank/tick-timeline"

<TickTimeline
  legend
  label="Order 4821"
  total={30}
  marker={18}
  format={(days) => \`\${days} days\`}
  phases={[
    { label: "Prepared", length: 6, tone: "soft" },
    { label: "Built", length: 12, tone: "solid" },
  ]}
/>`,
  api: [
    {
      component: "TickTimeline",
      props: [
        { name: "label", type: "string", description: "Describes the bar for screen readers." },
        {
          name: "phases",
          type: `{ label: string; length: number; tone: "soft" | "solid" | "quiet" | "late" }[]`,
          description: "Phases in order. What is left over stays empty.",
        },
        { name: "total", type: "number", description: "Length of the whole bar, in the same unit as the phases." },
        { name: "marker", type: "number", description: "Draws a mark at this point, such as today." },
        { name: "ticks", type: "number", description: "How many ticks to draw." },
        { name: "legend", type: "boolean", default: "false", description: "Names the phases under the bar." },
        { name: "format", type: "(length: number) => string", description: "Writes a length in the readout." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
} satisfies Doc
