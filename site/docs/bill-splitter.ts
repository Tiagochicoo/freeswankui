import type { Doc } from "../doc-types"

export default {
  usage: `import { BillSplitter } from "@/components/swank/bill-splitter"

<BillSplitter people={people} items={items} onItemsChange={onItemsChange} />`,
  api: [
    {
      component: "BillSplitter",
      props: [
        { name: "people", type: "BillPerson[]", description: "Required." },
        { name: "items", type: "BillItem[]", description: "The rows to show, in order." },
        { name: "onItemsChange", type: "(items: BillItem[]) => void", description: "Called when someone is added to an item or taken off it." },
        { name: "tips", type: "number[]", description: "The tips to choose from, in percent." },
        { name: "defaultTip", type: "number", default: "10", description: "The tip chosen at the start, in percent." },
        { name: "formatPrice", type: "(cents: number) => string", description: "Turns cents into text." },
      ],
    },
  ],
} satisfies Doc
