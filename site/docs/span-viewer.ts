import type { Doc } from "../doc-types"

export default {
  when: "Use it to find out why a run was slow. To look at what each call sent and got back, use the request inspector.",
  usage: `import { SpanViewer } from "@/components/swank/span-viewer"

<SpanViewer
  spans={[
    { id: "1", name: "Answer a customer", kind: "agent", start: 0, end: 14.2 },
    { id: "2", name: "Read the question", kind: "model", start: 0.1, end: 1.4, cost: 0.004, parent: "1" },
    { id: "3", name: "Ask the carrier", kind: "tool", start: 1.5, end: 7.9, parent: "1", failed: true },
  ]}
/>`,
  api: [
    {
      component: "SpanViewer",
      props: [
        { name: "spans", type: "TraceSpan[]", description: "The parts of the run as a flat list. The slowest one without parts of its own is marked." },
        { name: "unit", type: "string", default: `"s"`, description: "Written after every time." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "TraceSpan",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "name", type: "string", description: "What it is called in the list." },
        { name: "kind", type: `"agent" | "model" | "tool"`, description: "Decides the color of the bar." },
        { name: "start", type: "number", description: "When it began, counted from the start of the run." },
        { name: "end", type: "number", description: "When it finished, counted from the start of the run." },
        { name: "cost", type: "number", description: "In dollars. Optional." },
        { name: "parent", type: "string", description: "The id of the span it is part of. Leave it out for the top one. Optional." },
        { name: "failed", type: "boolean", description: "Marks it in red. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Folds or unfolds the spans inside the one in focus." },
  ],
} satisfies Doc
