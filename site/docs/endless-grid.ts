import type { Doc } from "../doc-types"

export default {
  usage: `import { EndlessGrid } from "@/components/swank/endless-grid"

<EndlessGrid images={photos} className="h-screen" />`,
  api: [
    {
      component: "EndlessGrid",
      props: [
        { name: "images", type: "{ src: string; alt: string }[]", description: "The pictures, in order." },
        { name: "cell", type: "[number, number]", default: "[170, 210]", description: "The width and height of a cell in pixels." },
        { name: "label", type: "string", default: "\"Gallery\"", description: "Names the grid for screen readers." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
