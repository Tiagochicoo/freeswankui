import type { Doc } from "../doc-types"

export default {
  usage: `import { ParticleText } from "@/components/swank/particle-text"

<ParticleText text="Made with care" />`,
  api: [
    {
      component: "ParticleText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "colors", type: "[string, string]", default: "[\"#6366f1\", \"#ec4899\"]", description: "The grains go from the first color to the second, left to right." },
        { name: "grain", type: "number", default: "4", description: "Space between grains, in pixels." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes. Set the size, font and color with classes." },
      ],
    },
  ],
} satisfies Doc
