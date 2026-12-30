import type { Doc } from "../doc-types"

export default {
  usage: `import { PickRoute } from "@/components/swank/pick-route"

<PickRoute items={items} onItemsChange={onItemsChange} />`,
  api: [
    {
      component: "PickRoute",
      props: [
        { name: "items", type: "PickItem[]", description: "The rows to show, in order." },
        { name: "onItemsChange", type: "(items: PickItem[]) => void", description: "Called when an item is picked or put back." },
        { name: "aisles", type: "number", default: "5", description: "How many aisles there are. The first is A." },
        { name: "shelves", type: "number", default: "9", description: "Shelves on each side of an aisle." },
        { name: "stock", type: "Record<string, number>", description: "How full each shelf is, from 0 to 1, by shelf name." },
        { name: "shelfLength", type: "number", default: "1.2", description: "Length of one shelf in meters, for the walking distance." },
      ],
    },
  ],
} satisfies Doc
