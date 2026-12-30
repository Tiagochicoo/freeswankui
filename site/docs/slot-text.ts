import type { Doc } from "../doc-types"

export default {
  usage: `import { SlotText } from "@/components/swank/slot-text"

<SlotText text="Pancakes on Sunday" />`,
  api: [
    {
      component: "SlotText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "turns", type: "number", default: "8", description: "How many characters pass before the first letter stops." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
