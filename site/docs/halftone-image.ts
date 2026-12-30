import type { Doc } from "../doc-types"

export default {
  usage: `import { HalftoneImage } from "@/components/swank/halftone-image"

<HalftoneImage src="/photo.jpg" alt="The bay" className="h-80 rounded-2xl" />`,
  api: [
    {
      component: "HalftoneImage",
      props: [
        { name: "src", type: "string", description: "The picture. Files on another domain need CORS headers." },
        { name: "alt", type: "string", description: "Describes the picture." },
        { name: "dots", type: "number", default: "46", description: "How many dots fit across the shorter side." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
