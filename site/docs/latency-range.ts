import type { Doc } from "../doc-types"

export default {
  usage: `import { LatencyRange } from "@/components/swank/latency-range"

<LatencyRange title="Answer time" target={4} hours={[{ label: "9am", p50: 1.2, p95: 3.4 }]} />`,
  api: [
    {
      component: "LatencyRange",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "hours", type: "{ label: string; p50: number; p95: number }[]", description: "The typical time and the slow end, in seconds." },
        { name: "target", type: "number", description: "Times above this turn red." },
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
