import type { Doc } from "../doc-types"

export default {
  usage: `import { SliceGallery } from "@/components/swank/slice-gallery"

<SliceGallery images={photos} className="h-80" />`,
  api: [
    {
      component: "SliceGallery",
      props: [
        { name: "images", type: "{ src: string; alt: string; title?: string }[]", description: "The pictures. A title shows on the open one." },
        { name: "defaultOpen", type: "number", default: "0", description: "The slice that starts open." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
