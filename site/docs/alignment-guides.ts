import type { Doc } from "../doc-types"

export default {
  usage: `import { AlignmentGuides } from "@/components/swank/alignment-guides"

<AlignmentGuides guides={guides} />`,
  api: [
    {
      component: "AlignmentGuides",
      props: [
        { name: "guides", type: "Guide[]", description: "Required." },
        { name: "zoom", type: "number", default: "1", description: "The zoom of the canvas around it. Keeps the lines thin." },
      ],
    },
  ],
} satisfies Doc
