import type { Doc } from "../doc-types"

export default {
  usage: `import { MessageActions } from "@/components/swank/message-actions"

<MessageActions text={text} />`,
  api: [
    {
      component: "MessageActions",
      props: [
        { name: "text", type: "string", description: "Required." },
        { name: "versions", type: "number", default: "1", description: "Which answer is showing, starting at 1." },
        { name: "onVersionChange", type: "(version: number) => void", description: "" },
        { name: "onRegenerate", type: "() => void", description: "" },
        { name: "onFeedback", type: "(good: boolean, reason?: string) => void", description: "" },
        { name: "reasons", type: "string[]", description: "" },
      ],
    },
  ],
} satisfies Doc
