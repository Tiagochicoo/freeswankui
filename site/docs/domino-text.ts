import type { Doc } from "../doc-types"

export default {
  usage: `import { DominoText } from "@/components/swank/domino-text"

<DominoText text="Made with care" />`,
  api: [
    {
      component: "DominoText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "hold", type: "number", default: "3600", description: "Milliseconds between falls." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
