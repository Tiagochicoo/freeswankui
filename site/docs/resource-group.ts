import type { Doc } from "../doc-types"

export default {
  usage: `import { ResourceGroup } from "@/components/swank/resource-group"

<ResourceGroup title={title} items={items} open={open} onOpenChange={onOpenChange} />`,
  api: [
    {
      component: "ResourceGroup",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "items", type: "Resource[]", description: "The rows to show, in order." },
        { name: "empty", type: "string", default: '"Nothing here yet."', description: "Shown when the group is empty." },
        { name: "open", type: "boolean", description: "Whether the rows show." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Runs when the group is folded or unfolded." },
        { name: "options", type: "MenuItem[]", description: "Things that can be added. Leave out for a fixed group." },
        { name: "onRemove", type: "(id: string) => void", description: "Called when the person removes it." },
        { name: "inUse", type: "boolean", description: "Draws a dashed blue frame, for groups the current run touches." },
        { name: "roomy", type: "boolean", description: "Taller rows with the remove button always in view, for phones." },
      ],
    },
  ],
} satisfies Doc
