import type { Doc } from "../doc-types"

export default {
  usage: `import { FlipText } from "@/components/swank/flip-text"

<FlipText text="Heads or tails" />`,
  api: [
    {
      component: "FlipText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "to", type: "string", description: "Text for the other side. Leave it out to repeat the same text." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
