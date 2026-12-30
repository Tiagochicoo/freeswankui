import type { Doc } from "../doc-types"

export default {
  usage: `import { RunFlames } from "@/components/swank/run-flames"

<RunFlames
  spans={[
    { id: "1", name: "Plan the opening", kind: "agent", start: 0, end: 40 },
    { id: "2", name: "Think", kind: "model", start: 0, end: 5, parent: "1" },
    { id: "3", name: "Save", kind: "tool", start: 5, end: 9, parent: "1", failed: true },
  ]}
/>`,
  api: [
    {
      component: "RunFlames",
      props: [
        { name: "spans", type: "TraceSpan[]", description: "Every call in the run, with times in seconds and the id of its parent. The one without a parent is the whole run." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Zooms in on the block, or back out if it is already open." },
    { keys: "Esc", action: "Goes up one level." },
  ],
} satisfies Doc
