import type { Doc } from "../doc-types"

export default {
  usage: `import { WritingAssistant } from "@/components/swank/writing-assistant"

<WritingAssistant title={title} suggestions={suggestions} />`,
  api: [
    {
      component: "WritingAssistant",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "suggestions", type: "string[]", description: "Required." },
      ],
    },
  ],
} satisfies Doc
