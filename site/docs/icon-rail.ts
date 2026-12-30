import type { Doc } from "../doc-types"

export default {
  usage: `import { IconRail } from "@/components/swank/icon-rail"

<IconRail mark={mark} items={items} active={active} onSelect={onSelect} />`,
  api: [
    {
      component: "IconRail",
      props: [
        { name: "mark", type: "React.ReactNode", description: "Sits at the top, usually a logo." },
        { name: "items", type: "RailItem[]", description: "The rows to show, in order." },
        { name: "active", type: "string", description: "Required." },
        { name: "onSelect", type: "(label: string) => void", description: "Called with the item the person picks." },
        { name: "children", type: "React.ReactNode", description: "Sits at the bottom, such as settings and an avatar." },
      ],
    },
  ],
} satisfies Doc
