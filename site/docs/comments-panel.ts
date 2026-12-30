import type { Doc } from "../doc-types"

export default {
  usage: `import { CommentsPanel } from "@/components/swank/comments-panel"

<CommentsPanel
  comments={comments}
  onResolve={(id, resolved) => resolve(id, resolved)}
  onSend={(text) => add(text)}
  commands={[{ name: "/edit", hint: "Ask for a change" }]}
/>`,
  api: [
    {
      component: "CommentsPanel",
      props: [
        { name: "comments", type: "PanelComment[]", description: "The comments. on is the quote a comment is about." },
        { name: "onResolve", type: "(id: string, resolved: boolean) => void", description: "Called when a comment is resolved or opened again." },
        { name: "onSend", type: "(text: string) => void", description: "Called with a new comment." },
        { name: "commands", type: "{ name: string; hint: string }[]", description: "Commands offered after a slash." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Send the comment" },
    { keys: "Shift+Enter", action: "Start a new line" },
  ],
} satisfies Doc
