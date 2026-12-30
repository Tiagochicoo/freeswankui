import type { Doc } from "../doc-types"

export default {
  usage: `import { StateDiagram } from "@/components/swank/state-diagram"

<StateDiagram
  current="act"
  states={[
    { id: "plan", label: "Planning", x: 0, y: 0, tone: "violet" },
    { id: "act", label: "Using tools", x: 230, y: 0, tone: "amber" },
  ]}
  changes={[
    { from: "plan", to: "act", count: 380 },
    { from: "act", to: "act", count: 41 },
  ]}
/>`,
  api: [
    {
      component: "StateDiagram",
      props: [
        { name: "states", type: "AgentState[]", description: "The boxes. x and y are pixels from the top left." },
        { name: "changes", type: "StateChange[]", description: "How often one state led to another. A change from a state to itself is written in its box." },
        { name: "current", type: "string", description: "Id of the active state." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "AgentState",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "label", type: "string", description: "The name of the state." },
        { name: "x", type: "number", description: "Pixels from the left." },
        { name: "y", type: "number", description: "Pixels from the top." },
        { name: "icon", type: "React.ReactNode", description: "A small icon." },
        { name: "tone", type: "Tone", description: "Its color." },
      ],
    },
    {
      component: "StateChange",
      props: [
        { name: "from", type: "string", description: "Id of the state before." },
        { name: "to", type: "string", description: "Id of the state after." },
        { name: "label", type: "string", description: "Words before the number. Optional." },
        { name: "count", type: "number", description: "How often it happened. Common changes are drawn in blue, rare ones dashed." },
      ],
    },
  ],
} satisfies Doc
