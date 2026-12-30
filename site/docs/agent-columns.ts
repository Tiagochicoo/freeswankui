import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentColumns } from "@/components/swank/agent-columns"

<AgentColumns
  agents={[
    {
      name: "Finch",
      task: "Compare flour suppliers",
      state: "Working",
      helpers: [
        { name: "Fern", text: "Read 14 price lists", done: true },
        { name: "Moss", text: "Calling two mills" },
      ],
    },
  ]}
/>`,
  api: [
    {
      component: "AgentColumns",
      props: [
        { name: "agents", type: "FleetAgent[]", description: `One column each. The state is "Working", "Needs you", "Done" or "Failed".` },
        { name: "defaultOpen", type: "string", description: "Name of the column that starts open. The first one, if left out." },
        { name: "open", type: "string", description: "Name of the open column, to control it yourself." },
        { name: "onOpenChange", type: "(name: string) => void", description: "Called when a column is opened." },
      ],
    },
  ],
} satisfies Doc
