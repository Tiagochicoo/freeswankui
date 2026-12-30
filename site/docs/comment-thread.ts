import type { Doc } from "../doc-types"

export default {
  usage: `import { CommentThread } from "@/components/swank/comment-thread"

<CommentThread comments={comments} people={team} onReply={(text) => add(text)} />`,
  api: [
    {
      component: "CommentThread",
      props: [
        { name: "comments", type: "ThreadComment[]", description: "Each has an id, author, time and body. Set agent for an assistant, and details for a part that folds open." },
        { name: "onReply", type: "(text: string) => void", description: "Adds the reply box. Runs with the trimmed text." },
        { name: "people", type: "string[]", description: "Names to offer after someone types @. The authors are offered when it is left out." },
        { name: "placeholder", type: "string", default: `"Reply, or type @ to mention"`, description: "The hint in the reply box." },
        { name: "...props", type: `React.ComponentProps<"article">`, description: "Everything an article takes." },
      ],
    },
    {
      component: "CommentBody",
      props: [
        { name: "comment", type: "ThreadComment", description: "One comment, for your own layout." },
        { name: "children", type: "React.ReactNode", description: "Shown under the text, such as buttons." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Sends the reply, or picks the name." },
    { keys: "Shift + Enter", action: "Adds a line." },
    { keys: "↑ ↓", action: "Moves through the names." },
    { keys: "Esc", action: "Closes the names." },
  ],
} satisfies Doc
