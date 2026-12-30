import type { Doc } from "../doc-types"

export default {
  usage: `import { ContextWindow } from "@/components/swank/context-window"

<ContextWindow parts={parts} limit={limit} />`,
  api: [
    {
      component: "ContextWindow",
      props: [
        { name: "parts", type: "ContextPart[]", description: "Required." },
        { name: "limit", type: "number", description: "The amount that counts as full." },
        { name: "onRemove", type: "(id: string) => void", description: "Called when the person removes it." },
        { name: "onCompact", type: "() => void", description: "" },
        { name: "cells", type: "number", default: "120", description: "" },
      ],
    },
  ],
} satisfies Doc
