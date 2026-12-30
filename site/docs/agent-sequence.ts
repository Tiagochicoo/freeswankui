import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentSequence } from "@/components/swank/agent-sequence"

<AgentSequence
  actors={[{ name: "Mina", kind: "person" }, { name: "Wick" }, { name: "Orders", kind: "tool" }]}
  messages={[
    { from: "Mina", to: "Wick", text: "Where is order 4817?" },
    { from: "Wick", to: "Orders", text: "Look up" },
    { from: "Orders", to: "Wick", text: "In Porto", reply: true },
  ]}
/>`,
  api: [
    {
      component: "AgentSequence",
      props: [
        { name: "actors", type: "{ name: string; kind?: \"agent\" | \"person\" | \"tool\" }[]", description: "The columns, from left to right." },
        { name: "messages", type: "SequenceMessage[]", description: "The arrows, from top to bottom." },
      ],
    },
    {
      component: "SequenceMessage",
      props: [
        { name: "from, to", type: "string", description: "Names of two actors." },
        { name: "text", type: "string", description: "Shown above the arrow." },
        { name: "reply", type: "boolean", description: "Draws a dashed line." },
        { name: "failed", type: "boolean", description: "Draws it in red." },
        { name: "frame", type: "{ label: string; count: number }", description: "Puts a frame around this message and the ones after it, such as a retry." },
      ],
    },
  ],
} satisfies Doc
