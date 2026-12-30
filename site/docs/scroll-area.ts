import type { Doc } from "../doc-types"

export default {
  usage: `import { ScrollArea } from "@/components/swank/scroll-area"

<ScrollArea label={label} />`,
  api: [
    {
      component: "ScrollArea",
      props: [
        { name: "label", type: "string", description: "Names the area for screen readers. It can be focused, so the keyboard can scroll it." },
        { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Which way it scrolls." },
      ],
    },
  ],
} satisfies Doc
