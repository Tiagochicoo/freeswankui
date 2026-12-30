import type { Doc } from "../doc-types"

export default {
  usage: `import { PrismImage } from "@/components/swank/prism-image"

<PrismImage src="/photo.jpg" alt="The bay" className="h-80 rounded-2xl" />`,
  api: [
    {
      component: "PrismImage",
      props: [
        { name: "src", type: "string", description: "The picture. Files on another domain need CORS headers." },
        { name: "alt", type: "string", description: "Describes the picture." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
