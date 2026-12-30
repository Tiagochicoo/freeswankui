import type { Doc } from "../doc-types"

export default {
  usage: `import { PondText } from "@/components/swank/pond-text"

<PondText text="Made with care" />`,
  api: [
    {
      component: "PondText",
      props: [
        { name: "text", type: "string", description: "The words that fill the block. They repeat until it is full." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes. Set the size, font and color with classes." },
      ],
    },
  ],
} satisfies Doc
