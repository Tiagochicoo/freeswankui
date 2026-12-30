import type { Doc } from "../doc-types"

export default {
  usage: `import { MemoryFold } from "@/components/swank/memory-fold"

<MemoryFold turns={turns} limit={limit} onCompact={onCompact} />`,
  api: [
    {
      component: "MemoryFold",
      props: [
        { name: "turns", type: "ContextTurn[]", description: "The messages, oldest first." },
        { name: "limit", type: "number", description: "The amount that counts as full." },
        { name: "onCompact", type: "() => void", description: "Share at which it compacts, 0 to 1." },
      ],
    },
  ],
} satisfies Doc
