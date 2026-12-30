import type { Doc } from "../doc-types"

export default {
  usage: `import { ShatterText } from "@/components/swank/shatter-text"

<ShatterText text="Made with care" />`,
  api: [
    {
      component: "ShatterText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "...props", type: "Omit<React.ComponentProps<\"button\">, \"children\">", description: "Everything else a button takes. Set the size, font and color with classes." },
      ],
    },
  ],
} satisfies Doc
