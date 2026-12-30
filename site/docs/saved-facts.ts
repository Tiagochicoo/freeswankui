import type { Doc } from "../doc-types"

export default {
  usage: `import { SavedFacts } from "@/components/swank/saved-facts"

<SavedFacts memories={memories} onChange={onChange} />`,
  api: [
    {
      component: "SavedFacts",
      props: [
        { name: "memories", type: "MemoryItem[]", description: "Required." },
        { name: "onChange", type: "(memories: MemoryItem[]) => void", description: "Called with the new value." },
        { name: "enabled", type: "boolean", default: "true", description: "" },
        { name: "onEnabledChange", type: "(enabled: boolean) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
