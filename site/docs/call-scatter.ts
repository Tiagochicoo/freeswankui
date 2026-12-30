import type { Doc } from "../doc-types"

export default {
  usage: `import { CallScatter } from "@/components/swank/call-scatter"

<CallScatter
  calls={[
    { at: 1.3, ms: 420, tool: "Search" },
    { at: 2.6, ms: 3900, tool: "Carrier", failed: true },
  ]}
  explain={(calls) => \`\${calls.length} calls in this window.\`}
/>`,
  api: [
    {
      component: "CallScatter",
      props: [
        { name: "calls", type: "LensCall[]", description: "Every call as one dot. Drag over the chart to mark a window." },
        { name: "explain", type: "(calls: LensCall[]) => string", description: "Writes a sentence about the calls in the marked window." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "LensCall",
      props: [
        { name: "at", type: "number", description: "Seconds since the start." },
        { name: "ms", type: "number", description: "How long it took, in milliseconds." },
        { name: "tool", type: "string", description: "Which tool was called." },
        { name: "failed", type: "boolean", description: "Draws the dot in red. Optional." },
      ],
    },
  ],
} satisfies Doc
