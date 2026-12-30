import type { Doc } from "../doc-types"

export default {
  usage: `import { TimeTicks } from "@/components/swank/time-ticks"

<TimeTicks
  title="Finch today"
  parts={[
    { label: "Working", seconds: 5040 },
    { label: "Using tools", seconds: 2820 },
    { label: "Idle", seconds: 1260 },
  ]}
/>`,
  api: [
    {
      component: "TimeTicks",
      props: [
        { name: "title", type: "string", description: "The heading, such as the agent and the day." },
        { name: "parts", type: "TimePart[]", description: "What the time went to. The shares always add up to 100%." },
        { name: "ticks", type: "number", default: "60", description: "How many ticks the bar has." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "TimePart",
      props: [
        { name: "label", type: "string", description: "What it was doing." },
        { name: "seconds", type: "number", description: "How long that took in total." },
        { name: "tone", type: "Tone", description: "Its color." },
      ],
    },
  ],
} satisfies Doc
