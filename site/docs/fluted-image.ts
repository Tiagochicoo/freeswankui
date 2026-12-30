import type { Doc } from "../doc-types"

export default {
  usage: `import { FlutedImage } from "@/components/swank/fluted-image"

<FlutedImage src="/photo.jpg" alt="The bay" className="h-80 rounded-2xl" />`,
  api: [
    {
      component: "FlutedImage",
      props: [
        { name: "src", type: "string", description: "The picture. Files on another domain need CORS headers." },
        { name: "alt", type: "string", description: "Describes the picture." },
        { name: "ribs", type: "number", default: "16", description: "How many ribs fit across." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
