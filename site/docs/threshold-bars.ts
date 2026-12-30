import type { Doc } from "../doc-types"

export default {
  usage: `import { ThresholdBars } from "@/components/swank/threshold-bars"

<ThresholdBars
  title="Visitors per day"
  limit={400}
  data={[
    { label: "Mon", value: 310 },
    { label: "Tue", value: 455 },
    { label: "Sun", value: 0, off: true },
  ]}
/>`,
  api: [
    {
      component: "ThresholdBars",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "note", type: "string", description: "A quiet line beside it." },
        {
          name: "data",
          type: "{ label: string; value: number; off?: boolean }[]",
          description: "One entry per bar. Set off for a day that does not count.",
        },
        { name: "limit", type: "number", description: "The part of a bar above this turns red." },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
        { name: "height", type: "number", description: "Height of the bars in pixels." },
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
