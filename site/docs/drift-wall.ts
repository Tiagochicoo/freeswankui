import type { Doc } from "../doc-types"

export default {
  usage: `import { DriftWall } from "@/components/swank/drift-wall"

<DriftWall images={photos} className="h-96" />`,
  api: [
    {
      component: "DriftWall",
      props: [
        { name: "images", type: "{ src: string; alt: string }[]", description: "The pictures, in order." },
        { name: "columns", type: "number", default: "4", description: "How many columns." },
        { name: "duration", type: "number", default: "36", description: "Seconds for one round." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
