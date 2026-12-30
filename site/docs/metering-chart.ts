import type { Doc } from "../doc-types"

export default {
  usage: `import { MeteringChart } from "@/components/swank/metering-chart"

<MeteringChart
  live
  title="Tokens used"
  expected={52000}
  days={[
    { label: "Mon", value: 41200 },
    { label: "Tue", value: 28400 },
  ]}
/>`,
  api: [
    {
      component: "MeteringChart",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "days", type: "{ label: string; value: number }[]", description: "One entry per bar." },
        { name: "live", type: "boolean", default: "false", description: "Marks the last bar as still counting." },
        { name: "expected", type: "number", description: "Where the last day is heading, drawn as a dashed outline." },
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
        { name: "...props", type: `React.ComponentProps<"section">`, description: "Everything a section takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Reads the item before or after." },
    { keys: "Home, End", action: "Reads the first or last item." },
    { keys: "Esc", action: "Closes the readout." },
  ],
} satisfies Doc
