import type { Doc } from "../doc-types"

export default {
  usage: `import { PixelImage } from "@/components/swank/pixel-image"

<PixelImage src="/photo.jpg" alt="The bay" className="h-80 rounded-2xl" />`,
  api: [
    {
      component: "PixelImage",
      props: [
        { name: "src", type: "string", description: "The picture. Files on another domain need CORS headers." },
        { name: "alt", type: "string", description: "Describes the picture." },
        { name: "blocks", type: "number", default: "32", description: "How many pixels fit across." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
