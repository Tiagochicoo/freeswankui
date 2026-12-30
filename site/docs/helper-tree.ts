import type { Doc } from "../doc-types"

export default {
  when: "Use it when agents start other agents. For plain steps of one agent, use the agent steps.",
  usage: `import { HelperTree } from "@/components/swank/helper-tree"

<HelperTree
  agents={[
    { id: "1", name: "Wick", task: "Plan the opening", state: "running", cost: 0.12 },
    { id: "2", name: "Finch", task: "Find three suppliers", parent: "1", state: "done", cost: 0.31 },
    { id: "3", name: "Tally", task: "Compare their prices", parent: "2", state: "done", cost: 0.14 },
  ]}
/>`,
  api: [
    {
      component: "HelperTree",
      props: [
        { name: "agents", type: "TreeAgent[]", description: "Every agent of the run, as a flat list. The one without a parent is at the top." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "TreeAgent",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "name", type: "string", description: "The agent's name, which also draws its face." },
        { name: "task", type: "string", description: "What it was asked to do." },
        { name: "parent", type: "string", description: "The id of the agent that started it. Leave it out for the first one. Optional." },
        { name: "state", type: `"running" | "done" | "waiting" | "failed"`, description: "Decides the color of its mark." },
        { name: "cost", type: "number", description: "Its own cost in dollars. The card shows this plus everyone below." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Folds or unfolds the helpers of an agent." },
  ],
} satisfies Doc
