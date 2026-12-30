import type { Doc } from "../doc-types"

export default {
  usage: `import { WorkflowHistory } from "@/components/swank/workflow-history"

<WorkflowHistory
  start={0}
  end={60}
  now={44}
  runs={[
    {
      id: "1",
      name: "Run 220",
      phases: [
        { label: "Collect", start: 22, end: 30 },
        { label: "Approve", start: 30, end: 44, state: "waiting" },
      ],
    },
  ]}
  onApprove={(run) => approve(run)}
/>`,
  api: [
    {
      component: "WorkflowHistory",
      props: [
        { name: "runs", type: "WorkflowRun[]", description: "One row per run." },
        { name: "start", type: "number", description: "The time at the left edge, in any unit." },
        { name: "end", type: "number", description: "The time at the right edge." },
        { name: "now", type: "number", description: "Where the line for the current time stands." },
        { name: "formatTick", type: "(value: number) => string", default: "String", description: "Turns a time into text for the scale." },
        { name: "onApprove", type: "(run: string) => void", description: "Runs with the id of the run that was approved." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "WorkflowRun",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "name", type: "string", description: "What the row is called." },
        { name: "phases", type: `{ label: string; start: number; end: number; state?: "done" | "running" | "failed" | "waiting" }[]`, description: "The parts of the run, in order. Done is the default state, and a waiting part gets a button to approve it." },
      ],
    },
  ],
} satisfies Doc
