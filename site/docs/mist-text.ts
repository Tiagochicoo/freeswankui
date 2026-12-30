import type { Doc } from "../doc-types"

export default {
  usage: `import { MistText } from "@/components/swank/mist-text"

<MistText text="Made with care" />`,
  api: [
    {
      component: "MistText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "loop", type: "boolean", default: "false", description: "Drifts apart again and repeats." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
