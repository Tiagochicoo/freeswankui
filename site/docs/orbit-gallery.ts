import type { Doc } from "../doc-types"

export default {
  usage: `import { OrbitGallery } from "@/components/swank/orbit-gallery"

<OrbitGallery images={photos} />`,
  api: [
    {
      component: "OrbitGallery",
      props: [
        { name: "images", type: "{ src: string; alt: string }[]", description: "The pictures, in order." },
        { name: "label", type: "string", default: "\"Gallery\"", description: "Names the gallery for screen readers." },
        { name: "drift", type: "number", description: "Pictures per second when nobody touches it." },
        { name: "imageClassName", type: "string", description: "Size and shape of each picture." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
