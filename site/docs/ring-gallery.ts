import type { Doc } from "../doc-types"

export default {
  usage: `import { RingGallery } from "@/components/swank/ring-gallery"

<RingGallery images={photos} />`,
  api: [
    {
      component: "RingGallery",
      props: [
        { name: "images", type: "{ src: string; alt: string }[]", description: "The pictures, in order." },
        { name: "inside", type: "boolean", default: "false", description: "Puts you in the middle of the ring." },
        { name: "label", type: "string", default: "\"Gallery\"", description: "Names the gallery for screen readers." },
        { name: "drift", type: "number", description: "Pictures per second when nobody touches it." },
        { name: "imageClassName", type: "string", description: "Size and shape of each picture." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
