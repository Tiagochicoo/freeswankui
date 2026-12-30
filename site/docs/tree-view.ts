import type { Doc } from "../doc-types"

export default {
  usage: `import { TreeView } from "@/components/swank/tree-view"

<TreeView label={label} items={items} />`,
  api: [
    {
      component: "TreeView",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "items", type: "TreeItem[]", description: "The rows to show, in order." },
        { name: "selected", type: "string", description: "The selected item." },
        { name: "onSelect", type: "(item: TreeItem) => void", description: "Called with the item the person picks." },
      ],
    },
  ],
} satisfies Doc
