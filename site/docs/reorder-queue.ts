import type { Doc } from "../doc-types"

export default {
  usage: `import { ReorderQueue } from "@/components/swank/reorder-queue"

<ReorderQueue label={label} items={items} onReorder={onReorder} />`,
  api: [
    {
      component: "ReorderQueue",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "items", type: "QueueItem[]", description: "The rows to show, in order." },
        { name: "onReorder", type: "(ids: string[]) => void", description: "Called with the ids in their new order." },
        { name: "lockedIcon", type: "React.ReactNode", description: "Replaces the number of the locked item." },
      ],
    },
  ],
} satisfies Doc
