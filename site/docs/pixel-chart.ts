import type { Doc } from "../doc-types"

export default {
  usage: `import { PixelChart } from "@/components/swank/pixel-chart"

<PixelChart title="new users" data={[{ label: "Jan", value: 210 }, { label: "Feb", value: 260 }]} />`,
  api: [
    {
      component: "PixelChart",
      props: [
        { name: "title", type: "string", description: "Follows the number, so write it in lower case." },
        { name: "data", type: "{ label: string; value: number }[]", description: "One entry per column. Values below 0 count as 0." },
        { name: "rows", type: "number", default: "14", description: "Squares from bottom to top." },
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
        { name: "empty", type: "React.ReactNode", default: "No data yet", description: "Shown when there is nothing to draw." },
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
