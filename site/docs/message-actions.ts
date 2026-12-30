import type { Doc } from "../doc-types"

export default {
  usage: `import { MessageActions } from "@/components/swank/message-actions"

<MessageActions text={answer} onRegenerate={retry} onFeedback={(good, reason) => save(good, reason)} />`,
  api: [
    {
      component: "MessageActions",
      props: [
        { name: "text", type: "string", description: "What gets copied and read aloud." },
        { name: "version", type: "number", default: "1", description: "Which answer is showing, starting at 1." },
        { name: "versions", type: "number", default: "1", description: "How many answers there are. The arrows show from 2." },
        { name: "onVersionChange", type: "(version: number) => void", description: "Runs when an arrow is pressed." },
        { name: "onRegenerate", type: "() => void", description: "Adds a button to write the answer again." },
        { name: "onFeedback", type: "(good: boolean, reason?: string) => void", description: "Runs on a good vote, or once a reason is picked for a bad one." },
        { name: "reasons", type: "string[]", default: `["Wrong facts", "Too long", "Not what I asked"]`, description: "The reasons to pick from." },
        { name: "children", type: "React.ReactNode", description: "More buttons, before the versions." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
    {
      component: "CopyAction",
      props: [
        { name: "text", type: "string", description: "What gets copied." },
        { name: "label", type: "string", default: `"Copy"`, description: "The name of the button." },
        { name: "className", type: "string", description: "Extra classes for the button." },
      ],
    },
  ],
} satisfies Doc
