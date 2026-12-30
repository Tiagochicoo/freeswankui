import type { Doc } from "../doc-types"

export default {
  usage: `import { Treemap } from "@/components/swank/treemap"

<Treemap label={label} items={items} />`,
  api: [
    {
      component: "Treemap",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "items", type: "TreemapItem[]", description: "The rows to show, in order." },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
        { name: "selected", type: "string", description: "The selected item." },
        { name: "onSelect", type: "(id: string) => void", description: "Called with the item the person picks." },
      ],
    },
  ],
} satisfies Doc
