import type { Doc } from "../doc-types"

export default {
  usage: `import { RippleImage } from "@/components/swank/ripple-image"

<RippleImage src="/photo.jpg" alt="The bay" className="h-80 rounded-2xl" />`,
  api: [
    {
      component: "RippleImage",
      props: [
        { name: "src", type: "string", description: "The picture. Files on another domain need CORS headers." },
        { name: "alt", type: "string", description: "Describes the picture." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
