import type { Doc } from "../doc-types"

export default {
  usage: `import { SpotlightText } from "@/components/swank/spotlight-text"

<SpotlightText text="The ovens are lit at four." />`,
  api: [
    {
      component: "SpotlightText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "size", type: "string", default: "\"9rem\"", description: "The width of the light, as a CSS length." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
