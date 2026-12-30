import type { Doc } from "../doc-types"

export default {
  usage: `import { HoverCard } from "@/components/swank/hover-card"

<HoverCard>...</HoverCard>`,
  api: [
    {
      component: "HoverCard",
      props: [
        { name: "children", type: "React.ReactNode", description: "The card's content." },
        { name: "placement", type: "Placement", default: '"bottom-start"', description: "Which side it opens on." },
        { name: "href", type: "string", default: '"#"', description: "Where the link goes." },
      ],
    },
  ],
} satisfies Doc
