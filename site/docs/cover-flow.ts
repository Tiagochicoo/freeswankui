import type { Doc } from "../doc-types"

export default {
  usage: `import { CoverFlow } from "@/components/swank/cover-flow"

<CoverFlow images={photos} />`,
  api: [
    {
      component: "CoverFlow",
      props: [
        { name: "images", type: "{ src: string; alt: string }[]", description: "The pictures, in order." },
        { name: "label", type: "string", default: "\"Gallery\"", description: "Names the gallery for screen readers." },
        { name: "drift", type: "number", description: "Pictures per second when nobody touches it." },
        { name: "imageClassName", type: "string", description: "Size and shape of each picture." },
        { name: "captions", type: "boolean", default: "false", description: "Writes the name of the picture in front, taken from its alt text, under the gallery." },
        { name: "onActiveChange", type: "(index: number) => void", description: "Runs when another picture comes to the front." },
        { name: "reflect", type: "boolean", default: "true", description: "A soft mirror image under each picture." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
