import type { Doc } from "../doc-types"

export default {
  usage: `import { TunnelGallery } from "@/components/swank/tunnel-gallery"

<TunnelGallery images={photos} className="h-96" />`,
  api: [
    {
      component: "TunnelGallery",
      props: [
        { name: "images", type: "{ src: string; alt: string }[]", description: "The pictures, in order." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
