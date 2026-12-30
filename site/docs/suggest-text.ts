import type { Doc } from "../doc-types"

export default {
  usage: `import { SuggestText } from "@/components/swank/suggest-text"

<SuggestText lines={[{ typed: "Remind me to call", suggestion: " the bank on Monday" }]} />`,
  api: [
    {
      component: "SuggestText",
      props: [
        { name: "lines", type: "{ typed: string; suggestion: string }[]", description: "What is typed, and the ending that is suggested." },
        { name: "pace", type: "number", default: "55", description: "Milliseconds per letter." },
        { name: "accept", type: "string", default: "\"Tab\"", description: "The key shown next to the suggestion." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
