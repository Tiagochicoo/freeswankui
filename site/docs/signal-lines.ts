import type { Doc } from "../doc-types"

export default {
  usage: `import { SignalLines } from "@/components/swank/signal-lines"

<SignalLines
  end={50}
  handoffs={[["Wick", "Finch", 8]]}
  rows={[
    { agent: "Wick", signal: [{ at: 0, level: "think", label: "Plan" }, { at: 8, level: "idle" }] },
    { agent: "Finch", signal: [{ at: 0, level: "idle" }, { at: 8, level: "tool", label: "Search" }] },
  ]}
/>`,
  api: [
    {
      component: "SignalLines",
      props: [
        { name: "rows", type: "TimingRow[]", description: `One line per agent. Each change of level has a time in seconds, a level of "idle", "think" or "tool", and an optional label.` },
        { name: "end", type: "number", description: "Length of the run in seconds." },
        { name: "handoffs", type: "[string, string, number][]", description: "Arrows, as the sender, the receiver and the second." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
} satisfies Doc
