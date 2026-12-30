import type { Doc } from "../doc-types"

export default {
  usage: `import { ScrollArea } from "@/components/swank/scroll-area"

<ScrollArea label={label} />`,
  api: [
    {
      component: "ScrollArea",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "" },
      ],
    },
  ],
} satisfies Doc
