import type { Doc } from "../doc-types"

export default {
  usage: `import { WindowChain } from "@/components/swank/window-chain"

<WindowChain
  agent="Finch"
  at={2}
  legs={[
    { id: "1", tasks: ["Read 40 reviews", "Group them by topic"], note: "3 topics found, 60 reviews left" },
    { id: "2", tasks: ["Read 60 reviews", "Count each topic"] },
  ]}
/>`,
  api: [
    {
      component: "WindowChain",
      props: [
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "legs", type: "RelayLeg[]", description: "One card for each time the agent starts over with an empty memory." },
        { name: "at", type: "number", description: "Tasks finished in total, counted across all cards. Raise it as the work goes on." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "RelayLeg",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "tasks", type: "string[]", description: "What this copy has to do." },
        { name: "note", type: "string", description: "What it writes down for the next copy. It shows once the card is full. Optional." },
      ],
    },
  ],
} satisfies Doc
