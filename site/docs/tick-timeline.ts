import type { Doc } from "../doc-types"

export default {
  usage: `import { TickTimeline } from "@/components/swank/tick-timeline"

<TickTimeline label={label} phases={phases} total={total} />`,
  api: [
    {
      component: "TickTimeline",
      props: [
        { name: "label", type: "string", description: "Describes the bar for screen readers." },
        { name: "phases", type: "TickPhase[]", description: "Phases in order. What is left over stays empty." },
        { name: "total", type: "number", description: "Length of the whole bar, in the same unit as the phases." },
        { name: "marker", type: "number", description: "Draws a mark at this point." },
        { name: "ticks", type: "number", default: "56", description: "" },
      ],
    },
  ],
} satisfies Doc
