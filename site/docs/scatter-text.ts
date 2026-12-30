import type { Doc } from "../doc-types"

export default {
  usage: `import { ScatterText } from "@/components/swank/scatter-text"

<ScatterText text="Made with care" />`,
  api: [
    {
      component: "ScatterText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "spread", type: "number", default: "1.6", description: "How far letters fly, in ems." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
