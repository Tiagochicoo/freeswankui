import type { Doc } from "../doc-types"

export default {
  usage: `import { MemoryLinks } from "@/components/swank/memory-links"

<MemoryLinks agent="Baton" memories={memories} tools={tools} using={["order", "search"]} />`,
  api: [
    {
      component: "MemoryLinks",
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
