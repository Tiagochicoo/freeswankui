import type { Doc } from "../doc-types"

export default {
  usage: `import { RingGallery } from "@/components/swank/ring-gallery"

<RingGallery images={photos} />`,
  examples: [
    { file: "flat", title: "Flat orbit", description: "Round pictures circle a point on a tilted plane. The one in front is the largest." },
  ],
  api: [
    {
      component: "RingGallery",
      props: [
        { name: "images", type: "{ src: string; alt: string }[]", description: "The pictures, in order." },
        { name: "inside", type: "boolean", default: "false", description: "Puts you in the middle of the ring." },
        { name: "flat", type: "boolean", default: "false", description: "Round pictures on a flat orbit instead of a standing ring." },
        { name: "label", type: "string", default: "\"Gallery\"", description: "Names the gallery for screen readers." },
        { name: "drift", type: "number", description: "Pictures per second when nobody touches it." },
        { name: "imageClassName", type: "string", description: "Size and shape of each picture." },
        { name: "captions", type: "boolean", default: "false", description: "Writes the name of the picture in front, taken from its alt text, under the gallery." },
        { name: "onActiveChange", type: "(index: number) => void", description: "Runs when another picture comes to the front." },
        { name: "reflect", type: "boolean", description: "A soft mirror image under each picture. On by default for the outside of the ring." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
