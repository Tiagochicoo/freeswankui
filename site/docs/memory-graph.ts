import type { Doc } from "../doc-types"

export default {
  usage: `import { MemoryGraph } from "@/components/swank/memory-graph"

<MemoryGraph agent="Baton" memories={memories} tools={tools} using={["order", "search"]} />`,
  api: [
    {
      component: "MemoryGraph",
      props: [
        { name: "agent", type: "string", description: "The name in the middle." },
        { name: "memories", type: "{ id: string; text: string; source: string }[]", description: "What it knows, and where that came from." },
        { name: "tools", type: "{ id: string; label: string; icon: React.ReactNode }[]", description: "What it can use." },
        { name: "using", type: "string[]", default: "[]", description: "Ids of the memories and tools in use right now." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
} satisfies Doc
