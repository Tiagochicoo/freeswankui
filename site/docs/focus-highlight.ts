import type { Doc } from "../doc-types"

export default {
  usage: `import { FocusHighlight } from "@/components/swank/focus-highlight"

<FocusHighlight text="We write down every decision." mark={["every decision"]} />`,
  api: [
    {
      component: "FocusHighlight",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "mark", type: "string[]", description: "Phrases to highlight, exactly as they appear in the text." },
        { name: "color", type: "string", default: "\"#6366f1\"", description: "The highlight color." },
        { name: "...props", type: "Omit<React.ComponentProps<\"p\">, \"children\">", description: "Everything else a paragraph takes." },
      ],
    },
  ],
} satisfies Doc
