import type { Doc } from "../doc-types"

export default {
  usage: `import { ContextMenu } from "@/components/swank/context-menu"

<ContextMenu label={label} items={items}>...</ContextMenu>`,
  api: [
    {
      component: "ContextMenu",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "items", type: "MenuItem[]", description: "The rows to show, in order." },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
} satisfies Doc
