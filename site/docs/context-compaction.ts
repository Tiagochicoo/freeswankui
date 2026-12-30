import type { Doc } from "../doc-types"

export default {
  usage: `import { ContextCompaction } from "@/components/swank/context-compaction"

<ContextCompaction turns={turns} limit={limit} onCompact={onCompact} />`,
  api: [
    {
      component: "ContextCompaction",
      props: [
        { name: "turns", type: "ContextTurn[]", description: "Required." },
        { name: "limit", type: "number", description: "The amount that counts as full." },
        { name: "onCompact", type: "() => void", description: "Share at which it compacts, 0 to 1." },
      ],
    },
  ],
} satisfies Doc
