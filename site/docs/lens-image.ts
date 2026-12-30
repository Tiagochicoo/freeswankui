import type { Doc } from "../doc-types"

export default {
  usage: `import { LensImage } from "@/components/swank/lens-image"

<LensImage src="/map.png" alt="A map of the old town" className="h-96" />`,
  api: [
    {
      component: "LensImage",
      props: [
        { name: "src", type: "string", description: "The picture." },
        { name: "alt", type: "string", description: "Describes the picture." },
        { name: "zoom", type: "number", default: "2.5", description: "How much bigger it gets under the lens." },
        { name: "size", type: "number", default: "150", description: "The width of the lens in pixels." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
