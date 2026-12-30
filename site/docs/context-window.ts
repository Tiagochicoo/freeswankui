import type { Doc } from "../doc-types"

export default {
  usage: `import { ContextWindow } from "@/components/swank/context-window"

<ContextWindow parts={parts} limit={limit} />`,
  api: [
    {
      component: "ContextWindow",
      props: [
        { name: "parts", type: "ContextPart[]", description: "What fills the memory, each with its tokens." },
        { name: "limit", type: "number", description: "The amount that counts as full." },
        { name: "onRemove", type: "(id: string) => void", description: "Called when the person removes it." },
        { name: "onCompact", type: "() => void", description: "Runs when the person wants to make the conversation shorter." },
        { name: "cells", type: "number", default: "120", description: "How many squares the grid has." },
      ],
    },
  ],
} satisfies Doc
