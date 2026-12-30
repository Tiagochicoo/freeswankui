import type { Doc } from "../doc-types"

export default {
  usage: `import { CommentPin } from "@/components/swank/comment-pin"

<CommentPin x={x} y={y} comments={comments} />`,
  api: [
    {
      component: "CommentPin",
      props: [
        { name: "x", type: "number", description: "Required." },
        { name: "y", type: "number", description: "Required." },
        { name: "comments", type: "ThreadComment[]", description: "The first one starts the thread." },
        { name: "open", type: "boolean", default: "false", description: "" },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "" },
        { name: "onReply", type: "(text: string) => void", description: "" },
        { name: "onResolve", type: "() => void", description: "Adds a button that marks the thread as done." },
        { name: "onMove", type: "(x: number, y: number) => void", description: "" },
        { name: "resolved", type: "boolean", description: "" },
        { name: "side", type: '"left" | "right"', default: '"right"', description: "Which way the thread opens. It moves over when the board would cut it off." },
        { name: "zoom", type: "number", default: "1", description: "The zoom of the canvas around it. Keeps the pin at one size." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Open or close the thread" },
    { keys: "Escape", action: "Close the thread" },
    { keys: "Arrow keys", action: "Move the pin" },
  ],
} satisfies Doc
