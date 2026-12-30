import type { Doc } from "../doc-types"

export default {
  usage: `import { DecodeText } from "@/components/swank/decode-text"

<DecodeText text="Meet me by the clock" />`,
  api: [
    {
      component: "DecodeText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "pace", type: "number", default: "45", description: "Milliseconds each letter keeps changing before the next one settles." },
        { name: "replayOnHover", type: "boolean", default: "true", description: "Runs again when the pointer enters." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
