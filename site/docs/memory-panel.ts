import type { Doc } from "../doc-types"

export default {
  usage: `import { MemoryPanel } from "@/components/swank/memory-panel"

<MemoryPanel memories={memories} onChange={onChange} />`,
  api: [
    {
      component: "MemoryPanel",
      props: [
        { name: "memories", type: "MemoryItem[]", description: "Required." },
        { name: "onChange", type: "(memories: MemoryItem[]) => void", description: "Called with the new value." },
        { name: "enabled", type: "boolean", default: "true", description: "" },
        { name: "onEnabledChange", type: "(enabled: boolean) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
