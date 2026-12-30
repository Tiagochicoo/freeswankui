import type { Doc } from "../doc-types"

export default {
  usage: `import { ParallelRun } from "@/components/swank/parallel-run"

<ParallelRun
  rows={[
    { id: "1", agent: "Wick", text: "Split the job in two", seconds: 4 },
    { id: "2", agent: "Finch", text: "Find late orders", seconds: 18, lane: 1, tone: "violet", parents: ["1"], live: true },
    { id: "3", agent: "Tally", text: "Check the invoices", seconds: 26, lane: 2, tone: "green", parents: ["1"] },
    { id: "4", agent: "Wick", text: "Join both answers", parents: ["2", "3"], tone: "gray", waits: true },
  ]}
/>`,
  api: [
    {
      component: "ParallelRun",
      props: [
        { name: "rows", type: "AgentBranchRow[]", description: "The steps, oldest first. Each row also takes an id, lane, tone, parents and live: the lane is its column, parents are the ids it follows, and live marks the one that runs now." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "AgentBranchRow",
      props: [
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "text", type: "string", description: "What this step does." },
        { name: "seconds", type: "number", description: "How long it took, or how long it has run. Optional." },
        { name: "waits", type: "boolean", description: "Marks a step that waits for the others. Optional." },
      ],
    },
  ],
} satisfies Doc
